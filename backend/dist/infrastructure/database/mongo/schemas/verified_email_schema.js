import { Schema } from 'mongoose';
export const VerifiedEmailSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    expiresAt: {
        type: Date,
        required: true,
    },
}, {
    timestamps: true,
});
//# sourceMappingURL=verified_email_schema.js.map