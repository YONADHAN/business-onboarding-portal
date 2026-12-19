import { Model } from 'mongoose';
export class BaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    toEntityList(models) {
        return models.map((model) => this.toEntity(model));
    }
    async create(entity) {
        const modelData = this.toModel(entity);
        const createdModel = await this.model.create(modelData);
        return this.toEntity(createdModel);
    }
    async findOne(filter) {
        const foundModel = await this.model.findOne(filter).exec();
        return foundModel ? this.toEntity(foundModel) : null;
    }
    async findDocumentsWithPagination(filter, page, limit) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.model.find(filter).skip(skip).limit(limit).exec(),
            this.model.countDocuments(filter).exec(),
        ]);
        return {
            data: this.toEntityList(data),
            total,
            page,
            limit,
        };
    }
    async update(filter, updateData) {
        const modelData = this.toModel(updateData);
        const updatedModel = await this.model
            .findOneAndUpdate(filter, modelData, { returnDocument: 'after' })
            .exec();
        return updatedModel ? this.toEntity(updatedModel) : null;
    }
    async delete(filter) {
        const result = await this.model.deleteOne(filter).exec();
        return result.deletedCount === 1;
    }
}
//# sourceMappingURL=base_repository.js.map