import mongoose, { model, Document, Types } from 'mongoose';
import { BusinessApplicationSchema } from '../schemas/business_application_schema.js';
export const BusinessApplicationModel = mongoose.models.BusinessApplication ||
    model('BusinessApplication', BusinessApplicationSchema);
//# sourceMappingURL=business_application_model.js.map