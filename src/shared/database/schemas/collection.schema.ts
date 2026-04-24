import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";


@Schema({ timestamps: true, collection: 'collections' })
export class CollectionDocument extends Document {
    
    @Prop({ required: true })
    name: string;

    @Prop({ type: [{ type: Types.ObjectId, ref: 'Comic' }] })
    comicIds: Types.ObjectId[];
}

export const CollectionSchema = SchemaFactory.createForClass(CollectionDocument);