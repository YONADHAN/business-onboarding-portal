var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { injectable } from 'tsyringe';
import { OtpModel, } from '../../database/mongo/models/otp_model.js';
import { BaseRepository } from '../base_repository.js';
let OtpRepository = class OtpRepository extends BaseRepository {
    constructor() {
        super(OtpModel);
    }
    toEntity(model) {
        return {
            _id: model._id.toString(),
            otp: model.otp,
            email: model.email,
            expiresAt: model.expiresAt,
            createdAt: model.createdAt,
            updatedAt: model.updatedAt,
        };
    }
    toModel(entity) {
        return {
            ...(entity.otp !== undefined && {
                otp: entity.otp,
            }),
            ...(entity.email !== undefined && {
                email: entity.email,
            }),
            ...(entity.expiresAt !== undefined && {
                expiresAt: entity.expiresAt,
            }),
        };
    }
    async findLatestOtp(email) {
        const result = await this.model
            .findOne({ email })
            .sort({ createdAt: -1 })
            .exec();
        return result ? this.toEntity(result) : null;
    }
};
OtpRepository = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], OtpRepository);
export { OtpRepository };
//# sourceMappingURL=otp.repository.js.map