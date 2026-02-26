import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

export type ReportDocument = HydratedDocument<Report>

@Schema()
export class Report {
  @Prop({ default: 0 })
  countMovies: number

  @Prop({ default: 0 })
  countUsers: number

  @Prop({ default: 0 })
  countPlaylists: number

  @Prop()
  createdAt: Date
}

export const ReportSchema = SchemaFactory.createForClass(Report)
