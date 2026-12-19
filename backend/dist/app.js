import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import { globalErrorHandler } from './presentation/middlewares/global_error_handler.js';
import { loggerMiddleware } from './presentation/middlewares/logger_middleware.js';
import { AuthRoute } from './presentation/routes/auth_route.js';
import { BusinessApplicationRoute } from './presentation/routes/business_application_route.js';
import { ReviewerRoute } from './presentation/routes/reviewer_route.js';
import { config } from './shared/config/env.validation.js';
const authRoute = new AuthRoute();
const businessApplicationRoute = new BusinessApplicationRoute();
const reviewerRoute = new ReviewerRoute();
const app = express();
const MONGO_CONNECTED_STATE = 1;
app.set('trust proxy', config.server.trustProxyHops);
app.use(helmet());
app.get('/health', (_req, res) => {
    const isDatabaseReady = mongoose.connection.readyState === MONGO_CONNECTED_STATE;
    res.status(isDatabaseReady ? 200 : 503).json({ success: isDatabaseReady });
});
app.use(cors({
    origin: [config.cors.corsFrontendUrlDev, config.cors.corsFrontendUrlProd],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
}));
app.use(express.json({
    limit: '10mb',
}));
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        message: 'Too many requests. Try again later.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);
app.use(loggerMiddleware);
app.use(cookieParser());
app.use('/api/auth', authRoute.getRouter());
app.use('/api/business-applications', businessApplicationRoute.getRouter());
app.use('/api/reviewer', reviewerRoute.getRouter());
app.use(globalErrorHandler);
export { app };
//# sourceMappingURL=app.js.map