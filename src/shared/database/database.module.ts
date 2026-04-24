import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ComicDocument, ComicSchema } from './schemas/comic.schema';
import { ComicRepository } from './repositories/comic.repository';
import { CollectionRepository } from './repositories/collection.repository';
import { CollectionDocument, CollectionSchema } from './schemas/collection.schema';

@Global()
@Module({
    imports: [
        MongooseModule.forFeature([
            { name: ComicDocument.name, schema: ComicSchema },
            { name: CollectionDocument.name, schema: CollectionSchema },
        ]),
    ],
    providers: [
        {
            provide: 'IComicRepository',
            useClass: ComicRepository
        },
        {
            provide: 'ICollectionRepository',
            useClass: CollectionRepository,
        }
    ],
    exports: ['IComicRepository', 'ICollectionRepository'],
})
export class DatabaseModule {}