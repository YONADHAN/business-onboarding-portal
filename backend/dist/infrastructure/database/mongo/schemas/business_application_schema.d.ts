import { Schema } from 'mongoose';
import { ApplicationDecision, ApplicationStatus } from '../../../../shared/constants/enum.js';
import type { IBusinessApplicationModel } from '../models/business_application_model.js';
import type { BusinessApplicationDocumentMongoBase } from '../types/business_application_mongo_base.js';
export declare const BusinessApplicationSchema: Schema<IBusinessApplicationModel, import("mongoose").Model<IBusinessApplicationModel, any, any, any, any, any, IBusinessApplicationModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    applicationUUID?: import("mongoose").SchemaDefinitionProperty<string, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    userUUID?: import("mongoose").SchemaDefinitionProperty<string, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    businessName?: import("mongoose").SchemaDefinitionProperty<string, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    registrationNumber?: import("mongoose").SchemaDefinitionProperty<string, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    registrationExpiryDate?: import("mongoose").SchemaDefinitionProperty<Date, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    ownerName?: import("mongoose").SchemaDefinitionProperty<string, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    contactEmail?: import("mongoose").SchemaDefinitionProperty<string, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    document?: import("mongoose").SchemaDefinitionProperty<BusinessApplicationDocumentMongoBase | null, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    status?: import("mongoose").SchemaDefinitionProperty<ApplicationStatus, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    decision?: import("mongoose").SchemaDefinitionProperty<ApplicationDecision | null, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    decisionNote?: import("mongoose").SchemaDefinitionProperty<string | null, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    decidedBy?: import("mongoose").SchemaDefinitionProperty<string | null, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    decidedByName?: import("mongoose").SchemaDefinitionProperty<string | null, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    decidedAt?: import("mongoose").SchemaDefinitionProperty<Date | null, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    submittedAt?: import("mongoose").SchemaDefinitionProperty<Date | null, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    updatedAt?: import("mongoose").SchemaDefinitionProperty<Date, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, IBusinessApplicationModel, import("mongoose").Document<unknown, {}, IBusinessApplicationModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IBusinessApplicationModel & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IBusinessApplicationModel>;
//# sourceMappingURL=business_application_schema.d.ts.map