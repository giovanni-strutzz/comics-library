import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";
import { GeminiService } from "./services/gemini.service";
import { EnrichCollectionListener } from "./application/listeners/enrich-collection.listener";

@Module({
    imports: [CqrsModule],
    providers: [
        GeminiService,
        EnrichCollectionListener,
    ],
    exports: [GeminiService],
})
export class AiModule {}