import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ComicDocument, ComicSchema } from './schemas/comic.schema';
import { ComicRepository } from './repositories/comic.repository';

@Global()
@Module({
    imports: [
        MongooseModule.forFeature([{ name: ComicDocument.name, schema: ComicSchema }]),
    ],
    providers: [
        {
            provide: 'IComicRepository',
            useClass: ComicRepository
        },
    ],
    exports: ['IComicRepository', MongooseModule],
})
export class DatabaseModule {}