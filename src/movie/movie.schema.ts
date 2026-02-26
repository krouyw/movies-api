import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import mongoose, { HydratedDocument, Types } from 'mongoose'

export type MovieDocument = HydratedDocument<Movie>

@Schema()
export class Movie {
  @Prop({ unique: true })
  title: string

  @Prop()
  year: number

  @Prop()
  duration: number

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Genre' }] })
  genre: Types.ObjectId[]

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Director' }] })
  director: Types.ObjectId[]
}

export const MovieSchema = SchemaFactory.createForClass(Movie)
