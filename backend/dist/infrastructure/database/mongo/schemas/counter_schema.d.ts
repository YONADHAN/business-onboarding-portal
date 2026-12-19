import { Schema } from 'mongoose';
import type { ICounterModel } from '../models/counter_model.js';
export declare const CounterSchema: Schema<ICounterModel, import("mongoose").Model<ICounterModel, any, any, any, any, any, ICounterModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ICounterModel, import("mongoose").Document<unknown, {}, ICounterModel, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<ICounterModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    key?: import("mongoose").SchemaDefinitionProperty<string, ICounterModel, import("mongoose").Document<unknown, {}, ICounterModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ICounterModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    value?: import("mongoose").SchemaDefinitionProperty<number, ICounterModel, import("mongoose").Document<unknown, {}, ICounterModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ICounterModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, ICounterModel, import("mongoose").Document<unknown, {}, ICounterModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ICounterModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    updatedAt?: import("mongoose").SchemaDefinitionProperty<Date, ICounterModel, import("mongoose").Document<unknown, {}, ICounterModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ICounterModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, ICounterModel, import("mongoose").Document<unknown, {}, ICounterModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ICounterModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
}, ICounterModel>;
//# sourceMappingURL=counter_schema.d.ts.map