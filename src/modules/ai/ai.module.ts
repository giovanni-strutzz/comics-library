import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";
import { GeminiService } from "./services/gemini.service";
import { EnrichCollectionListener } from "./application/listeners/enrich-collection.listener";
import { CollectionSchema } from "src/shared/database/schemas/collection.schema";
import { MongooseModule } from "@nestjs/mongoose";
import { PromptService } from "./infrastructure/services/prompt.service";
import { ComicSchema } from "src/shared/database/schemas/comic.schema";

@Module({
    imports: [
        CqrsModule,
        MongooseModule.forFeature([
            { name: 'Collection', schema: CollectionSchema },
            { name: 'Comic', schema: ComicSchema }
        ])
    ],
    providers: [
        GeminiService,
        EnrichCollectionListener,
        PromptService
    ],
    exports: [GeminiService],
})
export class AiModule {}