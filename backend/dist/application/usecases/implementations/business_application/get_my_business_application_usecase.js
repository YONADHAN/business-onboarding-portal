var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { inject, injectable } from 'tsyringe';
import { mapBusinessApplicationDetailResponse } from '../../mapper/business_application/business_application_response_mapper.js';
let GetMyBusinessApplicationUseCase = class GetMyBusinessApplicationUseCase {
    _businessApplicationRepository;
    constructor(_businessApplicationRepository) {
        this._businessApplicationRepository = _businessApplicationRepository;
    }
    async execute({ userUUID, }) {
        const application = await this._businessApplicationRepository.findLatestByUserUUID(userUUID);
        return application ? mapBusinessApplicationDetailResponse(application) : null;
    }
};
GetMyBusinessApplicationUseCase = __decorate([
    injectable(),
    __param(0, inject('IBusinessApplicationRepository')),
    __metadata("design:paramtypes", [Object])
], GetMyBusinessApplicationUseCase);
export { GetMyBusinessApplicationUseCase };
//# sourceMappingURL=get_my_business_application_usecase.js.map