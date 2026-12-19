import { Schema } from 'mongoose';
export const CounterSchema = new Schema({
    key: {
        type: String,
        required: true,
        unique: true,
    },
    value: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
});
//# sourceMappingURL=counter_schema.js.map