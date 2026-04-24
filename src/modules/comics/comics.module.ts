import { Module } from '@nestjs/common';
import { CommandHandler, CqrsModule, QueryHandler } from '@nestjs/cqrs';
import { CreateComicHandler } from './application/commands/handlers/create-comic.handler';
import { ComicResolver } from './presentation/graphql/resolvers/comic.resolver';
import { GetComicsHandler } from './application/queries/handlers/get-comics.handler';
import { ComicsLoader } from './infrastructure/loaders/comics.loader';

export const CommandHandlers = [CreateComicHandler]
export const QueryHandlers = [GetComicsHandler]

@Module({
    imports: [CqrsModule],
    providers: [
        ComicResolver,
        ComicsLoader,
        ...CommandHandlers,
        ...QueryHandlers
    ],
    exports: [ComicsLoader],
})
export class ComicsModule {}
