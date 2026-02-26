import { Types } from 'mongoose'
import { Role } from 'src/enum/roles.enum'
import { MESSAGES } from 'src/shared/messages'
import { CreateUserDto } from './dto/create-user.dto'
import {
  UpdateEmailDto,
  UpdateInfoDto,
  UpdatePasswordDto,
  UpdateUsernameDto,
} from './dto/update-user.dto'
import { UserDocument } from './user.schema'
import { ReqUser } from './user.type'

const createUserDto: CreateUserDto = {
  email: 'testtesttest@test.test',
  username: 'test',
  password: 'test',
}

const updateInfoDto: UpdateInfoDto = {
  username: 'update',
  email: 'update@update.test',
  password: 'update password',
}

const updateUsernameDto: UpdateUsernameDto = {
  username: 'update username',
}

const updatePasswordDto: UpdatePasswordDto = {
  password: 'update password',
}

const updateEmailDto: UpdateEmailDto = {
  email: 'update email',
}

const token =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImRkZmRmZGZkQGdtYWlsLmNvbSIsImlhdCI6MTczODI1MjMyOH0.erpn5n2RHZAgyiO1lDXLbTx9ZFMTqSk9rKaTLzV3APU'

const userId = new Types.ObjectId()
const playlistId = new Types.ObjectId()
const roles = [Role.User]

class UserNotFound extends Error {
  constructor(message: string = MESSAGES.FAIL.USER_NOT_FOUND) {
    super(message)
  }
}

const mockUser = {
  _id: new Types.ObjectId(),
  ...createUserDto,
  playlist: [new Types.ObjectId(), new Types.ObjectId()],
} as UserDocument

const mockUserMorePlaylists = {
  _id: new Types.ObjectId(),
  ...createUserDto,
  playlist: [new Types.ObjectId(), new Types.ObjectId(), new Types.ObjectId()],
} as UserDocument

const mockUserLessPlaylists = {
  _id: new Types.ObjectId(),
  ...createUserDto,
  playlist: [new Types.ObjectId()],
} as UserDocument

const mockDefaultUser = {
  _id: new Types.ObjectId(),
  ...createUserDto,
  playlist: [new Types.ObjectId(), new Types.ObjectId()],
  roles: [Role.User],
} as UserDocument

const mockAdminUser = {
  _id: new Types.ObjectId(),
  ...createUserDto,
  playlist: [new Types.ObjectId()],
  roles: [Role.Admin],
} as UserDocument

const reqDefaultUser = {
  user: mockDefaultUser,
} as ReqUser

const reqAdminUser = {
  user: mockAdminUser,
} as ReqUser

const reqWithUser = {
  user: mockUser,
} as ReqUser

const reqWithoutUser = {
  user: undefined,
} as ReqUser

export {
  createUserDto,
  mockAdminUser,
  mockDefaultUser,
  mockUser,
  mockUserLessPlaylists,
  mockUserMorePlaylists,
  playlistId,
  reqAdminUser,
  reqDefaultUser,
  reqWithoutUser,
  reqWithUser,
  roles,
  token,
  updateEmailDto,
  updateInfoDto,
  updatePasswordDto,
  updateUsernameDto,
  userId,
  UserNotFound,
}
