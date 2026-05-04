import { Injectable } from "@nestjs/common";
import { GoogleGenerativeAI } from "@google/generative-ai";


@Injectable()
export class GeminiService {
    private genAI: GoogleGenerativeAI;
    private model: any;

    constructor() {
        const apiKey = process.env.GOOGLE_API_KEY;

        if (!apiKey) {
            throw new Error('GOOGLE_API_KEY not found on .env file');
        }

        this.genAI = new GoogleGenerativeAI(apiKey);
        this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
    }

    async generateCollectionMeta(collectionName: string, comicTitles: string[]): Promise<any> {
        const prompt = `
            Você é um especialista em quadrinhos. Com base na coleção chamada "${collectionName}" 
            que contém os seguintes títulos: ${comicTitles.join(', ')}.
            
            Gere um JSON estritamente no seguinte formato (não adicione texto fora do JSON):
            {
                "arc": "Nome do arco principal",
                "context": "Breve contexto histórico do arco",
                "referencedEdition": {
                "title": "Edição principal de referência",
                "isbn": "ISBN fictício ou real se souber",
                "yearBrazil": "Ano de lançamento no Brasil",
                "publisher": "Editora no Brasil"
                },
                "comics_arc_list": ["Lista de edições que compõem o arco"]
            }
        `;

        const result = await this.model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        const cleanedResponse = text.replace(/```json|```/g, '');

        return JSON.parse(cleanedResponse);
    }
}