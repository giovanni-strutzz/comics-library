import { InputType, Field } from "@nestjs/graphql";

@InputType()
class ReferencedEditionInput {
    @Field({ nullable: true }) title?: string;
    @Field({ nullable: true }) isbn?: string;
    @Field({ nullable: true }) yearBrazil?: string;
    @Field({ nullable: true }) publisher?: string;
}

@InputType()
export class CollectionMetaInput {
  @Field({ nullable: true }) arc?: string;
  @Field({ nullable: true }) context?: string;
  
  @Field(() => ReferencedEditionInput, { nullable: true }) 
  referencedEdition?: ReferencedEditionInput;
  
  @Field(() => [String], { nullable: true }) 
  comics_arc_list?: string[];
}