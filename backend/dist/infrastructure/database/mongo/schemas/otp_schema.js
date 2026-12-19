import { Schema } from 'mongoose';
export const OtpSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
    otp: {
        type: String,
        required: true,
    },
    expiresAt: {
        type: Date,
        required: true,
    },
}, {
    timestamps: true,
});
//# sourceMappingURL=otp_schema.js.map