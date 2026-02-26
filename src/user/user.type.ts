import { Request } from 'express'
import { UserDocument } from './user.schema'

export type ReqUser = Request & { user: UserDocument }
