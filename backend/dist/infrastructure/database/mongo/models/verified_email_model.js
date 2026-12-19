import mongoose, { model, Document, Types } from 'mongoose';
import { VerifiedEmailSchema } from '../schemas/verified_email_schema.js';
export const VerifiedEmailModel = mongoose.models.VerifiedEmail || model('VerifiedEmail', VerifiedEmailSchema);
//# sourceMappingURL=verified_email_model.js.map