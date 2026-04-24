import { InputType, Field, Int } from "@nestjs/graphql";
import { IsString, IsNotEmpty, IsNumber, IsOptional, IsISBN } from 'class-validator';

@InputType()
export class CreateComicInput {
    @Field()
    @IsString()
    @IsNotEmpty()
    title: string;

    @Field()
    @IsString()
    @IsNotEmpty()
    author: string;

    @Field(() => Int)
    @IsNumber()
    releaseDate: number;

    @Field()
    @IsISBN() // Validação sênior: garante que o ISBN é real
    isbn: string;

    @Field({ nullable: true })
    @IsOptional()
    description?: string;

    @Field({ nullable: true })
    @IsOptional()
    arc?: string;
}