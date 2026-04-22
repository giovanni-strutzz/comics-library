import { Module } from '@nestjs/common';
import { CommandHandler, CqrsModule, QueryHandler } from '@nestjs/cqrs';
import { CreateComicHandler } from './application/commands/handlers/create-comic.handler';
import { ComicResolver } from './presentation/graphql/resolvers/comic.resolver';
import { GetComicsHandler } from './application/queries/handlers/get-comics.handler';

export const CommandHandlers = [CreateComicHandler]
export const QueryHandlers = [GetComicsHandler]

@Module({
    imports: [CqrsModule],
    providers: [
        ComicResolver,
        ...CommandHandlers,
        ...QueryHandlers
    ],
})
export class ComicsModule {}
