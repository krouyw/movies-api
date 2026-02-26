import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import mongoose, { HydratedDocument, Types } from 'mongoose'
import { Role } from 'src/enum/roles.enum'

export type UserDocument = HydratedDocument<User>

@Schema()
export class User {
  @Prop({ unique: true })
  email: string

  @Prop()
  username: string

  @Prop()
  password: string

  @Prop({ type: [String], enum: Role, default: [Role.User] })
  roles: Role[]

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Playlist' }] })
  playlist: Types.ObjectId[]

  @Prop()
  token: string
}

export const UserSchema = SchemaFactory.createForClass(User)
