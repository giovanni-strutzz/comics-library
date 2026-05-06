import { EventsHandler, IEventHandler } from "@nestjs/cqrs";
import { CollectionCreatedEvent } from "src/modules/collections/domain/events/collection-created.event";
import { GeminiService } from "../../services/gemini.service";
import { Model } from 'mongoose';
import { Inject } from "@nestjs/common";
import type { ICollectionRepository } from "src/modules/collections/domain/repositories/collection.repository.interface";
import { InjectModel } from "@nestjs/mongoose";

@EventsHandler(CollectionCreatedEvent)
export class EnrichCollectionListener implements IEventHandler<CollectionCreatedEvent> {
    constructor(
        private readonly geminiService: GeminiService,
        @InjectModel('Collection') private readonly collectionModel: Model<any>,
    ) {}

    async handle(event: CollectionCreatedEvent) {
        const { collectionId, collectionName, comicIds } = event;

        console.log(`🤖 [AI-Agent] Starting enriching for: ${collectionName}`);

        try {
            const generatedCollection = await this.geminiService.generateCollectionMeta(
                collectionName,
                []
            );

            await this.collectionModel.findByIdAndUpdate(
                collectionId,
                { $set: { meta: generatedCollection } },
                { new: true }
            );

            console.log(`✅ [AI-Agent] Sucesso: Coleção "${collectionName}" enriquecida.`);
            
        } catch (error) {
            console.error(`❌ [AI-Agent] Erro ao enriquecer coleção ${collectionId}:`, error.message);

        }
    }

}