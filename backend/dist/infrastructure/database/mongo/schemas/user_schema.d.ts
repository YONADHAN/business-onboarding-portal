import { Schema } from 'mongoose';
import type { IUserModel } from '../models/user_model.js';
import { Role } from '../../../../shared/constants/enum.js';
export declare const UserSchema: Schema<IUserModel, import("mongoose").Model<IUserModel, any, any, any, any, any, IUserModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IUserModel, import("mongoose").Document<unknown, {}, IUserModel, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IUserModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    userUUID?: import("mongoose").SchemaDefinitionProperty<string, IUserModel, import("mongoose").Document<unknown, {}, IUserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IUserModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    name?: import("mongoose").SchemaDefinitionProperty<string, IUserModel, import("mongoose").Document<unknown, {}, IUserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IUserModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    email?: import("mongoose").SchemaDefinitionProperty<string, IUserModel, import("mongoose").Document<unknown, {}, IUserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IUserModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    passwordHash?: import("mongoose").SchemaDefinitionProperty<string, IUserModel, import("mongoose").Document<unknown, {}, IUserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IUserModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    role?: import("mongoose").SchemaDefinitionProperty<Role, IUserModel, import("mongoose").Document<unknown, {}, IUserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IUserModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, IUserModel, import("mongoose").Document<unknown, {}, IUserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IUserModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    updatedAt?: import("mongoose").SchemaDefinitionProperty<Date, IUserModel, import("mongoose").Document<unknown, {}, IUserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IUserModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, IUserModel, import("mongoose").Document<unknown, {}, IUserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IUserModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IUserModel>;
//# sourceMappingURL=user_schema.d.ts.map