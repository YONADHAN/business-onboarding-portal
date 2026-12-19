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
import { CounterModel, } from '../../../infrastructure/database/mongo/models/counter_model.js';
import { BaseRepository } from '../base_repository.js';
let CounterRepository = class CounterRepository extends BaseRepository {
    constructor() {
        super(CounterModel);
    }
    toEntity(model) {
        return {
            _id: model._id.toString(),
            key: model.key,
            value: model.value,
            createdAt: model.createdAt,
            updatedAt: model.updatedAt,
        };
    }
    toModel(entity) {
        return {
            ...(entity.key !== undefined && {
                key: entity.key,
            }),
            ...(entity.value !== undefined && {
                value: entity.value,
            }),
        };
    }
    async createNextUniqueId(key) {
        const counter = await this.model.findOneAndUpdate({ key }, {
            $inc: {
                value: 1,
            },
        }, {
            new: true,
            upsert: true,
        });
        return `${key}_${counter.value}`;
    }
};
CounterRepository = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], CounterRepository);
export { CounterRepository };
//# sourceMappingURL=counter.repository.js.map