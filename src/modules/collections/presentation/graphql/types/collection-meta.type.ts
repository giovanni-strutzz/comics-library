import { ObjectType, Field } from "@nestjs/graphql";

@ObjectType()
export class ReferencedEditionType {
    @Field() title: string;
    @Field() isbn: string;
    @Field() yearBrazil: string;
    @Field() publisher: string;
}

@ObjectType()
export class CollectionMetaType {
    @Field() arc: string;
    @Field() context: string;
    @Field({ nullable: true }) referenced_edition?: ReferencedEditionType;
    @Field(() => [String]) comics_arc_list: string[];
}