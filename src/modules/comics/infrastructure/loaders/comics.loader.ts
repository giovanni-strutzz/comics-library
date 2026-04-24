import DataLoader = require('dataloader')
import { Injectable, Scope } from '@nestjs/common';
import type { IComicRepository } from '../../domain/repositories/comic.repository.interface';
import { Inject } from '@nestjs/common';


@Injectable({ scope: Scope.REQUEST })
export class ComicsLoader {
  constructor(
    @Inject('IComicRepository')
    private readonly repository: IComicRepository,
  ) {}

  public readonly batchComics = new DataLoader<string, any>(
    async (ids: readonly string[]) => {
      const comics = await this.repository.findByIds([...ids]);
      const comicMap = new Map(
        comics.map(( c ) => [c._id ? c._id.toString() : c.id.toString(), c])
      );

      return ids.map(( id ) => comicMap.get(id) || null);
    }
  )
}