import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { Inject } from '@nestjs/common';
import { GetComicsQuery } from "../get-comics.query";
import type { IComicRepository } from "src/modules/comics/domain/repositories/comic.repository.interface";


@QueryHandler(GetComicsQuery)
export class GetComicsHandler implements IQueryHandler<GetComicsQuery> {
    constructor(
        @Inject('IComicRepository')
        private readonly repository: IComicRepository,
    ) {}

    async execute(query: GetComicsQuery) {
        return this.repository.findAll();
    }
}