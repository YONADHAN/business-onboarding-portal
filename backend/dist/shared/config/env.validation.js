import { z } from 'zod';
import { AiMode } from '../constants/enum.js';
const envSchema = z.object({
    PORT: z.coerce.number().default(3000),
    TRUST_PROXY_HOPS: z.coerce.number().int().min(0).default(0),
    LOG_TO_CONSOLE: z
        .enum(['true', 'false'])
        .default('false')
        .transform((value) => value === 'true'),
    ENV: z.enum(['development', 'production', 'test']).default('development'),
    CORS_FRONTEND_URL_PROD: z.string().min(1),
    CORS_FRONTEND_URL_DEV: z.string().min(1),
    MONGO_URI: z.string().min(1),
    ACCESS_TOKEN_SECRET: z.string().min(1),
    ACCESS_TOKEN_EXPIRES_IN: z.string().default('15m'),
    REFRESH_TOKEN_SECRET: z.string().min(1),
    REFRESH_TOKEN_EXPIRES_IN: z.string().default('7d'),
    COOKIE_SECRET: z.string().min(1),
    COOKIE_EXPIRES_IN: z.string().default('7d'),
    COOKIE_SECURE: z.coerce.boolean().default(false),
    COOKIE_SAME_SITE: z.enum(["lax", "strict", "none"]).default('none'),
    COOKIE_HTTP_ONLY: z.coerce.boolean().default(true),
    COOKIE_PATH_ACCESS_TOKEN: z.string().default('/api/auth/login'),
    COOKIE_PATH_REFRESH_TOKEN: z.string().default('/api/auth/refresh-token'),
    LOG_LEVEL: z.string().default('info'),
    LOG_DIR: z.string().default('logs'),
    ACCESS_LOG_DIR: z.string().default('logs/access'),
    ACCESS_LOG_RETENTION_DAYS: z.coerce.number().default(14),
    ACCESS_LOG_MAX_SIZE: z.string().default('10m'),
    ERROR_LOG_DIR: z.string().default('logs/error'),
    ERROR_LOG_RETENTION_DAYS: z.coerce.number().default(30),
    ERROR_LOG_MAX_SIZE: z.string().default('10m'),
    NODEMAILER_EMAIL: z.string(),
    NODEMAILER_PASSWORD: z.string(),
    CLOUD_NAME: z.string(),
    CLOUD_API_KEY: z.string(),
    CLOUD_API_SECRET: z.string(),
    REVIEWER_SEED_NAME: z.string().min(2).default('Reviewer'),
    REVIEWER_SEED_EMAIL: z.email(),
    REVIEWER_SEED_PASSWORD: z.string().min(8),
    AI_MODE: z.enum(AiMode).default(AiMode.MOCK),
    GROQ_API_KEY: z.string().trim().default(''),
    GROQ_TEXT_MODEL: z.string().trim().default(''),
    GROQ_VISION_MODEL: z.string().trim().default(''),
    AI_REVIEW_TIMEOUT_MS: z.coerce.number().int().positive().default(30000),
    AI_REVIEW_POLL_INTERVAL_MS: z.coerce.number().int().positive().default(30000),
    AI_REVIEW_WORKER_ENABLED: z
        .enum(['true', 'false'])
        .default('true')
        .transform((value) => value === 'true'),
});
const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
    console.error(' Invalid environment variables:');
    parsed.error.issues.forEach((err) => {
        console.error(`- ${err.path.join('.')}: ${err.message}`);
    });
    process.exit(1);
}
const env = parsed.data;
export const config = {
    server: {
        port: env.PORT,
        env: env.ENV,
        trustProxyHops: env.TRUST_PROXY_HOPS,
    },
    database: {
        mongoUri: env.MONGO_URI,
    },
    jwt: {
        accessTokenSecret: env.ACCESS_TOKEN_SECRET,
        accessTokenExpiresIn: env.ACCESS_TOKEN_EXPIRES_IN,
        refreshTokenSecret: env.REFRESH_TOKEN_SECRET,
        refreshTokenExpiresIn: env.REFRESH_TOKEN_EXPIRES_IN,
    },
    cookie: {
        secret: env.COOKIE_SECRET,
        expiresIn: env.COOKIE_EXPIRES_IN,
        secure: env.COOKIE_SECURE,
        sameSite: env.COOKIE_SAME_SITE,
        httpOnly: env.COOKIE_HTTP_ONLY,
        pathAccessToken: env.COOKIE_PATH_ACCESS_TOKEN,
        pathRefreshToken: env.COOKIE_PATH_REFRESH_TOKEN,
    },
    logging: {
        level: env.LOG_LEVEL,
        dir: env.LOG_DIR,
        accessLogDir: env.ACCESS_LOG_DIR,
        accessLogRetentionDays: env.ACCESS_LOG_RETENTION_DAYS,
        accessLogMaxSize: env.ACCESS_LOG_MAX_SIZE,
        errorLogDir: env.ERROR_LOG_DIR,
        errorLogRetentionDays: env.ERROR_LOG_RETENTION_DAYS,
        errorLogMaxSize: env.ERROR_LOG_MAX_SIZE,
    },
    cors: {
        corsFrontendUrlProd: env.CORS_FRONTEND_URL_PROD,
        corsFrontendUrlDev: env.CORS_FRONTEND_URL_DEV,
    },
    nodemailer: {
        email: env.NODEMAILER_EMAIL,
        password: env.NODEMAILER_PASSWORD,
    },
    cloudinary: {
        cloud_name: env.CLOUD_NAME,
        cloud_api_key: env.CLOUD_API_KEY,
        cloud_api_secret: env.CLOUD_API_SECRET,
    },
    aiReview: {
        mode: env.AI_MODE,
        groqApiKey: env.GROQ_API_KEY,
        groqTextModel: env.GROQ_TEXT_MODEL,
        groqVisionModel: env.GROQ_VISION_MODEL,
        timeoutMs: env.AI_REVIEW_TIMEOUT_MS,
        pollIntervalMs: env.AI_REVIEW_POLL_INTERVAL_MS,
        workerEnabled: env.AI_REVIEW_WORKER_ENABLED,
    },
    reviewerSeed: {
        name: env.REVIEWER_SEED_NAME,
        email: env.REVIEWER_SEED_EMAIL,
        password: env.REVIEWER_SEED_PASSWORD,
    },
};
export { env };
//# sourceMappingURL=env.validation.js.map