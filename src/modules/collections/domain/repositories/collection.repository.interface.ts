import { CollectionDocument } from "src/shared/database/schemas/collection.schema";

export interface ICollectionRepository {

    create(data: Partial<CollectionDocument>): Promise<CollectionDocument>;
    findAll(): Promise<CollectionDocument[]>;
    findById(id: string): Promise<CollectionDocument | null>
}