import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CollectionResolver } from './presentation/graphql/resolvers/collection.resolver';
import { ComicsModule } from '../comics/comics.module';
import { GetCollectionsHandler } from './application/queries/handlers/get-collections.handler';
import { CreateCollectionHandler } from './application/commands/handlers/create-collection.handler';

@Module({
    imports: [
        CqrsModule,
        ComicsModule,
    ],
    providers: [
        CollectionResolver,
        GetCollectionsHandler,
        CreateCollectionHandler,
    ]
})
export class CollectionsModule {}
