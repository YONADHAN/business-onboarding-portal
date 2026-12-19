import mongoose, { model, Document, Types } from 'mongoose';
import { CounterSchema } from '../schemas/counter_schema.js';
export const CounterModel = mongoose.models.Counter || model('Counter', CounterSchema);
//# sourceMappingURL=counter_model.js.map