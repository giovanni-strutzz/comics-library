import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { EnrichCollectionListener } from './enrich-collection.listener';
import { GeminiService } from '../../services/gemini.service';
import { CollectionCreatedEvent } from '../../../collections/domain/events/collection-created.event';

describe('EnrichCollectionListener', () => {
  let listener: EnrichCollectionListener;
  let geminiService: GeminiService;

  const mockComicModel = {
    find: jest.fn().mockReturnThis(),
    lean: jest.fn(),
  };

  const mockCollectionModel = {
    findByIdAndUpdate: jest.fn(),
  };

  const mockGeminiService = {
    generateCollectionMeta: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EnrichCollectionListener,
        {
          provide: GeminiService,
          useValue: mockGeminiService,
        },
        {
          provide: getModelToken('Collection'),
          useValue: mockCollectionModel,
        },
        {
          provide: getModelToken('Comic'),
          useValue: mockComicModel,
        },
      ],
    }).compile();

    listener = module.get<EnrichCollectionListener>(EnrichCollectionListener);
    geminiService = module.get<GeminiService>(GeminiService);
  });

  it('deve estar definido', () => {
    expect(listener).toBeDefined();
  });

  describe('handle', () => {
    const mockEvent = new CollectionCreatedEvent(
      'coll-123',
      'Batman: Joker War',
      ['hq-1', 'hq-2']
    );

    const mockComicsDb = [
      { _id: 'hq-1', title: 'Batman 47', author: 'James Tynion IV', releaseYear: 2020 },
    ];

    const mockAiMeta = {
      arc: 'A Guerra do Coringa',
      context: 'Contexto de teste',
      referencedEdition: { title: 'Batman', yearBrazil: '2020', publisher: 'Panini' },
      comics_arc_list: ['Batman #47']
    };

    it('deve enriquecer a coleção com sucesso', async () => {
      mockComicModel.lean.mockResolvedValue(mockComicsDb);
      mockGeminiService.generateCollectionMeta.mockResolvedValue(mockAiMeta);

      await listener.handle(mockEvent);

      expect(mockCollectionModel.findByIdAndUpdate).toHaveBeenCalled();
    });

    it('deve exibir aviso específico de quota quando o erro sugerir limites do Free Tier', async () => {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation();
      
      mockComicModel.lean.mockResolvedValue(mockComicsDb);
      mockGeminiService.generateCollectionMeta.mockRejectedValue(new Error('Rate limit 429'));

      await listener.handle(mockEvent);

      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining('atingido o limite de requisições')
      );
      
      warnSpy.mockRestore();
    });

    it('deve usar o nome da coleção se nenhuma HQ for encontrada', async () => {
      mockComicModel.lean.mockResolvedValue([]); 
      mockGeminiService.generateCollectionMeta.mockResolvedValue(mockAiMeta);

      await listener.handle(mockEvent);

      expect(geminiService.generateCollectionMeta).toHaveBeenCalledWith([
        { title: mockEvent.collectionName }
      ]);
    });
  });
});