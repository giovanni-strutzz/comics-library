import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';


@Schema({ 
    timestamps: true,
    collection: 'comics'
})
export class ComicDocument extends Document {
    @Prop({ required: true }) title: string;
    @Prop({ required: true }) author: string;
    @Prop({ required: true }) releaseDate: string;
    @Prop() description: string;
    @Prop({ required: true, unique: true }) isbn: string;
    @Prop() arc: string;
}

export const ComicSchema = SchemaFactory.createForClass(ComicDocument);