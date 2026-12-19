import mongoose, { model, Document, Types } from 'mongoose';
import { OtpSchema } from '../schemas/otp_schema.js';
export const OtpModel = mongoose.models.Otp ||
    model('Otp', OtpSchema);
//# sourceMappingURL=otp_model.js.map