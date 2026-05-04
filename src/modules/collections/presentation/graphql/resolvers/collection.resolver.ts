import { Resolver, ResolveField, Parent, Query, Args, Mutation } from "@nestjs/graphql";
import { QueryBus, CommandBus } from "@nestjs/cqrs";
import { CollectionType } from "../types/collection.type";
import { ComicsLoader } from "src/modules/comics/infrastructure/loaders/comics.loader";
import { GetCollectionsQuery } from "src/modules/collections/application/queries/get-collections.query";
import { CreateCollectionCommand } from "src/modules/collections/application/commands/create-collection.command";
import GraphQLJSON from "graphql-type-json";
import { CollectionMetaInput } from "../dto/create-collection.input";


@Resolver(() => CollectionType)
export class CollectionResolver {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
    private readonly comicsLoader: ComicsLoader,
  ) {}

  @Mutation(() => CollectionType)
  async createCollection(
    @Args('name') name: string,
    @Args({ name: 'comicIds', type: () => [String] }) comicIds: string[],
    @Args('meta', { type: () => CollectionMetaInput, nullable: true }) meta?: CollectionMetaInput,
  ) {
    return this.commandBus.execute(new CreateCollectionCommand(name, comicIds, meta));
  }

  @Query(() => [CollectionType], { name: 'collections' })
  async getCollections() {
    return this.queryBus.execute(new GetCollectionsQuery());
  }

  @ResolveField()
  async comics(@Parent() collection: any) {
    const ids = collection.comicIds || [];

    return this.comicsLoader.batchComics.loadMany(
      ids.map(id => id.toString())
    );
  }
}
