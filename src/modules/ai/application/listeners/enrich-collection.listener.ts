import { EventsHandler, IEventHandler } from "@nestjs/cqrs";
import { CollectionCreatedEvent } from "src/modules/collections/domain/events/collection-created.event";
import { GeminiService } from "../../services/gemini.service";
import { Inject } from "@nestjs/common";
import type { ICollectionRepository } from "src/modules/collections/domain/repositories/collection.repository.interface";

@EventsHandler(CollectionCreatedEvent)
export class EnrichCollectionListener implements IEventHandler<CollectionCreatedEvent> {
    constructor(
        private readonly geminiService: GeminiService,
        @Inject('ICollectionRepository')
        private readonly repository: ICollectionRepository,
    ) {}

    async handle(event: CollectionCreatedEvent) {
        console.log(`🤖 Starting Enriching Process for: ${event.collectionName}`);

        try {

        } catch (error) {
            console.error('❌ Enriching Process Failed', error);
        }
    }
}