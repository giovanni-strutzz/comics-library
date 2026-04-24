import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CollectionDocument } from "../schemas/collection.schema";
import { ICollectionRepository } from "src/modules/collections/domain/repositories/collection.repository.interface";


@Injectable()
export class CollectionRepository implements ICollectionRepository {
    constructor(
        @InjectModel(CollectionDocument.name)
        private readonly model: Model<CollectionDocument>,
    ) {}

    async create(data: Partial<CollectionDocument>): Promise<CollectionDocument> {
        const createdCollection = new this.model(data);
        const document = await createdCollection.save();

        return document.toObject({ getters: true, virtuals: true });
    }

    async findAll(): Promise<CollectionDocument[]> {
        const documents = await this.model.find().exec();

        return documents.map(doc => doc.toObject({ getters: true, virtuals: true }));
    }

    async findById(id: string): Promise<CollectionDocument | null> {
        const document = await this.model.findById(id).exec();

        if (!document) return null;

        return document.toObject({ getters: true, virtuals: true });
    }

    
}