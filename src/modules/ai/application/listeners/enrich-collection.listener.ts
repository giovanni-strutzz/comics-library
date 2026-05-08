import { EventsHandler, IEventHandler } from "@nestjs/cqrs";
import { CollectionCreatedEvent } from "src/modules/collections/domain/events/collection-created.event";
import { GeminiService, ComicInput } from "../../services/gemini.service";
import { Model } from 'mongoose';
import { InjectModel } from "@nestjs/mongoose";

@EventsHandler(CollectionCreatedEvent)
export class EnrichCollectionListener implements IEventHandler<CollectionCreatedEvent> {
    constructor(
        private readonly geminiService: GeminiService,
        @InjectModel('Collection') private readonly collectionModel: Model<any>,
        @InjectModel('Comic') private readonly comicModel: Model<any>,
    ) {}

    async handle(event: CollectionCreatedEvent) {
        const { collectionId, collectionName, comicIds } = event;

        console.log(`🤖 [AI-Agent] Iniciando enriquecimento para: "${collectionName}"`);

        try {

            const comicsFromDb = await this.comicModel.find({
                _id: { $in: comicIds }
            }).lean();

            const comicsInput: ComicInput[] = comicsFromDb.map(hq => ({
                title: hq.title,
                author: hq.author || hq.writer || 'Desconhecido',
                year: hq.releaseYear || hq.year || 'N/A'
            }));

            if (comicsInput.length === 0) {
                comicsInput.push({ title: collectionName });
            }

            const generatedMeta = await this.geminiService.generateCollectionMeta(
                comicsInput
            );

            await this.collectionModel.findByIdAndUpdate(
                collectionId,
                { 
                    $set: { 
                        meta: generatedMeta,
                        updatedAt: new Date() 
                    } 
                },
                { new: true }
            );

            console.log(`✅ [AI-Agent] Sucesso: Coleção "${collectionName}" enriquecida com o arco "${generatedMeta.arc}".`);
            
        } catch (error) {
            console.error(`❌ [AI-Agent] Erro ao enriquecer coleção ${collectionId}:`);
            console.error(`> Motivo: ${error.message}`);
            
            if (error.message.includes('500') || error.message.includes('limit')) {
                console.warn('> Dica: Você pode ter atingido o limite de requisições do Free Tier.');
            }
        }
    }
}