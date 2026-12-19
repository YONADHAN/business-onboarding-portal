import { Schema } from 'mongoose';
import { Role } from '../../../../shared/constants/enum.js';
export const UserSchema = new Schema({
    userUUID: {
        type: String,
        required: true,
        unique: true,
    },
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    passwordHash: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: Object.values(Role),
        default: Role.BUSINESS,
    },
}, {
    timestamps: true,
});
//# sourceMappingURL=user_schema.js.map