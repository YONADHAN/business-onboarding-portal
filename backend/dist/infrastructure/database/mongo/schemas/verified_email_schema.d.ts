import { Schema } from 'mongoose';
import type { IVerifiedEmailModel } from '../models/verified_email_model.js';
export declare const VerifiedEmailSchema: Schema<IVerifiedEmailModel, import("mongoose").Model<IVerifiedEmailModel, any, any, any, any, any, IVerifiedEmailModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IVerifiedEmailModel, import("mongoose").Document<unknown, {}, IVerifiedEmailModel, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IVerifiedEmailModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    email?: import("mongoose").SchemaDefinitionProperty<string, IVerifiedEmailModel, import("mongoose").Document<unknown, {}, IVerifiedEmailModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IVerifiedEmailModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    expiresAt?: import("mongoose").SchemaDefinitionProperty<Date, IVerifiedEmailModel, import("mongoose").Document<unknown, {}, IVerifiedEmailModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IVerifiedEmailModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, IVerifiedEmailModel, import("mongoose").Document<unknown, {}, IVerifiedEmailModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IVerifiedEmailModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    updatedAt?: import("mongoose").SchemaDefinitionProperty<Date, IVerifiedEmailModel, import("mongoose").Document<unknown, {}, IVerifiedEmailModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IVerifiedEmailModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, IVerifiedEmailModel, import("mongoose").Document<unknown, {}, IVerifiedEmailModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IVerifiedEmailModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IVerifiedEmailModel>;
//# sourceMappingURL=verified_email_schema.d.ts.map