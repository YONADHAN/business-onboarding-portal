import mongoose, { model, Document, Types } from 'mongoose';
import { UserSchema } from '../schemas/user_schema.js';
export const UserModel = mongoose.models.User || model('User', UserSchema);
//# sourceMappingURL=user_model.js.map