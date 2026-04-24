import { Injectable } from "@nestjs/common";
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IComicRepository } from "src/modules/comics/domain/repositories/comic.repository.interface";
import { ComicDocument } from "../schemas/comic.schema";


@Injectable()
export class ComicRepository implements IComicRepository {
    constructor(
        @InjectModel(ComicDocument.name) private readonly model: Model<ComicDocument>
    ) {}

    async save(data: any): Promise<any> {
        const created = new this.model(data);

        return created.save()
    }

    async findAll(): Promise<any[]> {
        return this.model.find().exec();
    }

    async findById(id: string): Promise<any | null> {
        return this.model.findById(id).exec();
    };

    async findByIds(ids: string[]) {
        return this.model.find({ _id: { $in: ids }})
    }
}