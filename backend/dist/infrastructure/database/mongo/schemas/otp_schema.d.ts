import { Schema } from 'mongoose';
import type { IOtpModel } from '../models/otp_model.js';
export declare const OtpSchema: Schema<IOtpModel, import("mongoose").Model<IOtpModel, any, any, any, any, any, IOtpModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IOtpModel, import("mongoose").Document<unknown, {}, IOtpModel, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IOtpModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    email?: import("mongoose").SchemaDefinitionProperty<string, IOtpModel, import("mongoose").Document<unknown, {}, IOtpModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IOtpModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    otp?: import("mongoose").SchemaDefinitionProperty<string, IOtpModel, import("mongoose").Document<unknown, {}, IOtpModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IOtpModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    expiresAt?: import("mongoose").SchemaDefinitionProperty<Date, IOtpModel, import("mongoose").Document<unknown, {}, IOtpModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IOtpModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, IOtpModel, import("mongoose").Document<unknown, {}, IOtpModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IOtpModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    updatedAt?: import("mongoose").SchemaDefinitionProperty<Date, IOtpModel, import("mongoose").Document<unknown, {}, IOtpModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IOtpModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, IOtpModel, import("mongoose").Document<unknown, {}, IOtpModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IOtpModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IOtpModel>;
//# sourceMappingURL=otp_schema.d.ts.map