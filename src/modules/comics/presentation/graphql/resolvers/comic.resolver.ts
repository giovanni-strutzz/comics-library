import { Resolver, Mutation, Args, Query } from "@nestjs/graphql";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import { ComicType } from "../types/comic.type";
import { CreateComicInput } from "../inputs/create-comic.input";
import { CreateComicCommand } from "src/modules/comics/application/commands/create-comic.command";
import { GetComicsQuery } from "src/modules/comics/application/queries/get-comics.query";


@Resolver(() => ComicType)
export class ComicResolver {
    constructor(
        private readonly commandBus: CommandBus,
        private readonly queryBus: QueryBus,
    ) {}

    @Mutation(() => ComicType)
    async createComic(@Args('input') input: CreateComicInput) {
        return this.commandBus.execute(
            new CreateComicCommand(
                input.title,
                input.author,
                input.releaseDate,
                input.isbn,
                input.description,
                input.arc,
            ),
        );
    }

    @Query(() => [ComicType], { name: 'comics' })
    async getComics() {
        return this.queryBus.execute(new GetComicsQuery());
    }
}