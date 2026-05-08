import { Test, TestingModule } from '@nestjs/testing';
import { GeminiService } from './gemini.service';
import { ConfigService } from '@nestjs/config';
import { PromptService } from '../infrastructure/services/prompt.service';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Mock do SDK do Google Generative AI
jest.mock('@google/generative-ai');

describe('GeminiService', () => {
  let service: GeminiService;
  let configService: ConfigService;
  let promptService: PromptService;

  const mockGenerateContent = jest.fn();
  const mockGetGenerativeModel = jest.fn().mockReturnValue({
    generateContent: mockGenerateContent,
  });

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GeminiService,
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn((key: string) => {
              if (key === 'GEMINI_API_KEY') return 'fake-api-key';
              return null;
            }),
          },
        },
        {
          provide: PromptService,
          useValue: {
            getTemplate: jest.fn().mockReturnValue('Prompt de teste formatado'),
          },
        },
      ],
    }).compile();

    (GoogleGenerativeAI as jest.Mock).mockImplementation(() => ({
      getGenerativeModel: mockGetGenerativeModel,
    }));

    service = module.get<GeminiService>(GeminiService);
    configService = module.get<ConfigService>(ConfigService);
    promptService = module.get<PromptService>(PromptService);
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('generateCollectionMeta', () => {
    const mockComicsInput = [
      { title: 'Batman 47', author: 'James Tynion IV', year: '2020' }
    ];

    const mockApiResponse = {
      arc: 'A Guerra do Coringa',
      context: 'O Coringa assume o controle da fortuna Wayne.',
      referencedEdition: {
        title: 'Batman (Panini - 2020)',
        yearBrazil: '2020',
        publisher: 'Panini'
      },
      comics_arc_list: ['Batman #47', 'Batman #48']
    };

    it('deve retornar metadados enriquecidos com sucesso', async () => {
      mockGenerateContent.mockResolvedValue({
        response: {
          text: () => JSON.stringify(mockApiResponse),
        },
      });

      const result = await service.generateCollectionMeta(mockComicsInput);

      expect(result).toEqual(mockApiResponse);
      expect(mockGetGenerativeModel).toHaveBeenCalledWith(expect.objectContaining({
        model: "gemini-3-flash-preview"
      }));
      expect(promptService.getTemplate).toHaveBeenCalled();
    });

    it('deve lançar erro se a lista de HQs estiver vazia', async () => {
      await expect(service.generateCollectionMeta([]))
        .rejects
        .toThrow('[GeminiService] Nenhuma HQ fornecida para análise.');
    });

    it('deve lançar erro se o modelo retornar uma resposta vazia', async () => {
      mockGenerateContent.mockResolvedValue({
        response: {
          text: () => '',
        },
      });

      await expect(service.generateCollectionMeta(mockComicsInput))
        .rejects
        .toThrow('O modelo retornou uma resposta vazia.');
    });

    it('deve lançar erro se a chave de API estiver ausente no constructor', () => {
      jest.spyOn(configService, 'get').mockReturnValue(null);
      
      expect(() => new GeminiService(promptService, configService))
        .toThrow('GEMINI_API_KEY not found on .env file');
    });

    it('deve propagar erros de rede ou da API do Google', async () => {
      mockGenerateContent.mockRejectedValue(new Error('API Error'));

      await expect(service.generateCollectionMeta(mockComicsInput))
        .rejects
        .toThrow('API Error');
    });
  });
});