import { Types } from 'mongoose'
import { Role } from 'src/enum/roles.enum'
import { UserTokenPayload } from './auth.service'
import { LinkAuthDto } from './dto/link-auth.dto'

const signinString = 'usesdfsdfsdfsdfr@gmail.com 1ssdfsdf234'
const CLIENT_URL = 'client_url'
const token =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InRlc3RAdGVzdC5jb20iLCJpYXQiOjE3MjI0MzgyMDV9.3DwT9M453Lo4dLSDJ8iNLJv-st5Y2OwIl3jGgDZLKsU'
const resultLinkMessage = `<p><a href="${CLIENT_URL}/auth/${token}">Волшебная ссылка</a></p/`

const messageOk = 'Ok'

const linkAuthDto: LinkAuthDto = {
  email: 'some@email.com',
}

const userTokenPayload: UserTokenPayload = {
  _id: new Types.ObjectId(),
  email: linkAuthDto.email,
  roles: [Role.User],
}

export {
  CLIENT_URL,
  linkAuthDto,
  messageOk,
  resultLinkMessage,
  signinString,
  token,
  userTokenPayload,
}
