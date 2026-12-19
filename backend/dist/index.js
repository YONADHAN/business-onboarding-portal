import 'dotenv/config';
import 'reflect-metadata';
import { config } from './shared/config/env.validation.js';
import { aiReviewProvider, aiReviewWorker, seedReviewerUseCase } from './di/container/resolver.js';
import { MongoConnect } from './infrastructure/database/mongo/mongoConnect.js';
import { startServer } from './presentation/http/http_server.js';
async function startApp() {
    try {
        console.log('🔄 Starting application...');
        const mongoConnect = new MongoConnect();
        await mongoConnect.connectDB();
        const isReviewerCreated = await seedReviewerUseCase.execute(config.reviewerSeed);
        console.log(isReviewerCreated
            ? ' Reviewer account created'
            : ' Reviewer account already exists');
        startServer();
        console.log(` AI review provider: ${aiReviewProvider.name} (AI_MODE=${config.aiReview.mode})`);
        if (config.aiReview.workerEnabled) {
            aiReviewWorker.start(config.aiReview.pollIntervalMs);
            const stopWorker = () => aiReviewWorker.stop();
            process.on('SIGINT', stopWorker);
            process.on('SIGTERM', stopWorker);
            console.log(' AI review worker started');
        }
        console.log(' Application started successfully');
    }
    catch (error) {
        console.error(' Failed to start app', error);
        process.exit(1);
    }
}
startApp();
//# sourceMappingURL=index.js.map