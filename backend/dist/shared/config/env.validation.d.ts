import type { SignOptions } from 'jsonwebtoken';
import { AiMode } from '../constants/enum.js';
declare const env: {
    PORT: number;
    TRUST_PROXY_HOPS: number;
    LOG_TO_CONSOLE: boolean;
    ENV: "development" | "production" | "test";
    CORS_FRONTEND_URL_PROD: string;
    CORS_FRONTEND_URL_DEV: string;
    MONGO_URI: string;
    ACCESS_TOKEN_SECRET: string;
    ACCESS_TOKEN_EXPIRES_IN: string;
    REFRESH_TOKEN_SECRET: string;
    REFRESH_TOKEN_EXPIRES_IN: string;
    COOKIE_SECRET: string;
    COOKIE_EXPIRES_IN: string;
    COOKIE_SECURE: boolean;
    COOKIE_SAME_SITE: "lax" | "none" | "strict";
    COOKIE_HTTP_ONLY: boolean;
    COOKIE_PATH_ACCESS_TOKEN: string;
    COOKIE_PATH_REFRESH_TOKEN: string;
    LOG_LEVEL: string;
    LOG_DIR: string;
    ACCESS_LOG_DIR: string;
    ACCESS_LOG_RETENTION_DAYS: number;
    ACCESS_LOG_MAX_SIZE: string;
    ERROR_LOG_DIR: string;
    ERROR_LOG_RETENTION_DAYS: number;
    ERROR_LOG_MAX_SIZE: string;
    NODEMAILER_EMAIL: string;
    NODEMAILER_PASSWORD: string;
    CLOUD_NAME: string;
    CLOUD_API_KEY: string;
    CLOUD_API_SECRET: string;
    REVIEWER_SEED_NAME: string;
    REVIEWER_SEED_EMAIL: string;
    REVIEWER_SEED_PASSWORD: string;
    AI_MODE: AiMode;
    GROQ_API_KEY: string;
    GROQ_TEXT_MODEL: string;
    GROQ_VISION_MODEL: string;
    AI_REVIEW_TIMEOUT_MS: number;
    AI_REVIEW_POLL_INTERVAL_MS: number;
    AI_REVIEW_WORKER_ENABLED: boolean;
};
export declare const config: {
    server: {
        port: number;
        env: "development" | "production" | "test";
        trustProxyHops: number;
    };
    database: {
        mongoUri: string;
    };
    jwt: {
        accessTokenSecret: string;
        accessTokenExpiresIn: SignOptions['expiresIn'];
        refreshTokenSecret: string;
        refreshTokenExpiresIn: SignOptions['expiresIn'];
    };
    cookie: {
        secret: string;
        expiresIn: string;
        secure: boolean;
        sameSite: "lax" | "none" | "strict";
        httpOnly: boolean;
        pathAccessToken: string;
        pathRefreshToken: string;
    };
    logging: {
        level: string;
        dir: string;
        accessLogDir: string;
        accessLogRetentionDays: number;
        accessLogMaxSize: string;
        errorLogDir: string;
        errorLogRetentionDays: number;
        errorLogMaxSize: string;
    };
    cors: {
        corsFrontendUrlProd: string;
        corsFrontendUrlDev: string;
    };
    nodemailer: {
        email: string;
        password: string;
    };
    cloudinary: {
        cloud_name: string;
        cloud_api_key: string;
        cloud_api_secret: string;
    };
    aiReview: {
        mode: AiMode;
        groqApiKey: string;
        groqTextModel: string;
        groqVisionModel: string;
        timeoutMs: number;
        pollIntervalMs: number;
        workerEnabled: boolean;
    };
    reviewerSeed: {
        name: string;
        email: string;
        password: string;
    };
};
export { env };
//# sourceMappingURL=env.validation.d.ts.map