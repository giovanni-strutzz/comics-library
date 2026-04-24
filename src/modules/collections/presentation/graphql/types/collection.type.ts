import { ObjectType, Field, ID } from "@nestjs/graphql";
import { ComicType } from "src/modules/comics/presentation/graphql/types/comic.type";


@ObjectType('Collection')
export class CollectionType {
    @Field(() => ID)
    id: string;

    @Field()
    name: string

    @Field(() => [ComicType])
    comics: ComicType[];
}