import { Injectable, OnModuleInit } from "@nestjs/common";
import { GoogleGenerativeAI, GenerativeModel } from "@google/generative-ai";
import { PromptService } from "../infrastructure/services/prompt.service";
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GeminiService {
    private genAI: GoogleGenerativeAI;
    private model: GenerativeModel;

    constructor(
        private readonly promptService: PromptService,
        private readonly configService: ConfigService,
    ) {
        const apiKey = this.configService.get<string>('GOOGLE_API_KEY');

        if (!apiKey) {
            throw new Error('GOOGLE_API_KEY not found on .env file');
        }

        this.genAI = new GoogleGenerativeAI(apiKey);
        this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    }

    async generateCollectionMeta(collectionName: string, comicTitles: string[]): Promise<any> {
        const prompt = this.promptService.getTemplate('enrichment', {
            collectionName,
            comicTitles: comicTitles.length > 0 ? comicTitles.join(', ') : 'Nenhum título específico'
        });

        try {
            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            const cleanedResponse = text.replace(/```json|```/g, '').trim();

            return JSON.parse(cleanedResponse);
        } catch (error) {
            console.error('🤖 [GeminiService] Erro ao processar IA:', error.message);
            throw error;
        }
    }
}