import { ObjectType, Field, ID, Int } from "@nestjs/graphql";

@ObjectType('Comic')
export class ComicType {
    @Field(() => ID)
    id: string;

    @Field()
    title: string;

    @Field()
    author: string;

    @Field(() => Int)
    year: number;

    @Field({ nullable: true })
    description?: string;

    @Field()
    isbn: string;

    @Field({ nullable: true })
    arc?: string;
}