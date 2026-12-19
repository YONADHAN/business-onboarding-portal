var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { injectable } from "tsyringe";
import { VerifiedEmailModel } from "../../database/mongo/models/verified_email_model.js";
import { BaseRepository } from "../base_repository.js";
let VerifiedEmailRepository = class VerifiedEmailRepository extends BaseRepository {
    constructor() {
        super(VerifiedEmailModel);
    }
    toEntity(model) {
        return {
            _id: model._id.toString(),
            email: model.email,
            expiresAt: model.expiresAt,
            createdAt: model.createdAt,
            updatedAt: model.updatedAt,
        };
    }
    toModel(entity) {
        return {
            ...(entity.email !== undefined && {
                email: entity.email,
            }),
            ...(entity.expiresAt !== undefined && {
                expiresAt: entity.expiresAt,
            })
        };
    }
};
VerifiedEmailRepository = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], VerifiedEmailRepository);
export { VerifiedEmailRepository };
//# sourceMappingURL=verified_email.repository.js.map