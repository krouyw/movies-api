import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import mongoose, { HydratedDocument, Types } from 'mongoose'
import { Visibility } from './playlist.type'

export type PlaylistDocument = HydratedDocument<Playlist>

@Schema()
export class Playlist {
  @Prop()
  title: string

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Movie' }] })
  movies: Types.ObjectId[]

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
  creator: Types.ObjectId

  @Prop({ default: 0 })
  entriesCount: number

  @Prop({ type: String, enum: Visibility, default: Visibility.Private })
  visibility: Visibility
}

export const PlaylistSchema = SchemaFactory.createForClass(Playlist)
