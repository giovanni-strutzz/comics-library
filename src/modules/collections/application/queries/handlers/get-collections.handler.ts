import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { Inject } from "@nestjs/common";
import { GetCollectionsQuery } from "../get-collections.query";
import type { ICollectionRepository } from "src/modules/collections/domain/repositories/collection.repository.interface";


@QueryHandler(GetCollectionsQuery)
export class GetCollectionsHandler implements IQueryHandler<GetCollectionsQuery> {
    constructor(
        @Inject('ICollectionRepository')
        private readonly repository: ICollectionRepository,
    ) {}

    async execute(query: GetCollectionsQuery) {
        return this.repository.findAll();
    }
}