import { Injectable } from "@nestjs/common";
import { 
  GoogleGenerativeAI, 
  Schema, 
  SchemaType, 
  GenerativeModel 
} from "@google/generative-ai";
import { ConfigService } from '@nestjs/config';
import { PromptService } from "../infrastructure/services/prompt.service";


export interface ComicInput {
  title: string;
  author?: string;
  year?: string | number;
}

export interface ComicArcMeta {
  arc: string;
  context: string;
  referencedEdition: {
    title: string;
    yearBrazil: string;
    publisher: string;
  };
  comics_arc_list: string[];
}

@Injectable()
export class GeminiService {
  private genAI: GoogleGenerativeAI;

  constructor(
    private readonly promptService: PromptService,
    private readonly configService: ConfigService,
  ) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY not found on .env file');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async generateCollectionMeta(comics: ComicInput[]): Promise<ComicArcMeta> {
    if (!comics || comics.length === 0) {
      throw new Error('[GeminiService] Nenhuma HQ fornecida para análise.');
    }

    const responseSchema: Schema = {
      type: SchemaType.OBJECT,
      properties: {
        arc: { 
          type: SchemaType.STRING, 
          description: 'Nome oficial da saga ou arco de história no Brasil.' 
        },
        context: { 
          type: SchemaType.STRING, 
          description: 'Resumo técnico e conciso do enredo (máx 2 frases).' 
        },
        referencedEdition: {
          type: SchemaType.OBJECT,
          properties: {
            title: { type: SchemaType.STRING, description: 'Título do encadernado ou coleção Panini.' },
            yearBrazil: { type: SchemaType.STRING, description: 'Ano de lançamento no Brasil.' },
            publisher: { type: SchemaType.STRING, description: 'Editora (ex: Panini).' },
          },
          required: ['title', 'yearBrazil', 'publisher'],
        },
        comics_arc_list: {
          type: SchemaType.ARRAY,
          items: { type: SchemaType.STRING },
          description: 'Lista de edições originais inclusas neste arco.'
        },
      },
      required: ['arc', 'context', 'referencedEdition', 'comics_arc_list'],
    };

    const formattedInput = comics
      .map(c => `- HQ: ${c.title} | Autor: ${c.author ?? 'Desconhecido'} | Ano: ${c.year ?? 'N/A'}`)
      .join('\n');

    const promptText = this.promptService.getTemplate('enrichment', { 
      input: formattedInput 
    });

    const model: GenerativeModel = this.genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
      systemInstruction: 'Você é um arquivista especialista em DC Comics e Panini Brasil. Sua missão é identificar arcos históricos cruzando títulos, autores e anos. Retorne exclusivamente JSON.',
    });

    try {
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: promptText }] }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 3000,
          responseMimeType: "application/json",
          responseSchema: responseSchema,
        },
      });

      const textResponse = result.response.text();

      if (!textResponse) {
        throw new Error('O modelo retornou uma resposta vazia.');
      }

      return JSON.parse(textResponse) as ComicArcMeta;

    } catch (error) {
      console.error("[GeminiService] Erro durante o enriquecimento:", error.message);
      
      if (error.message.includes('JSON')) {
        console.error("[GeminiService] Resposta bruta problemática:", error);
      }
      
      throw error;
    }
  }
}