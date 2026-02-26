import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { Types } from 'mongoose'
import { Permissions } from 'src/enum/permissions.enum'
import { RolePermissions } from 'src/enum/rolePermissions.enum'
import { Role } from 'src/enum/roles.enum'
import { MESSAGES } from 'src/shared/messages'
import { UserService } from 'src/user/user.service'

export type UserTokenPayload = {
  _id: Types.ObjectId
  email: string
  roles: Role[]
}

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private configService: ConfigService,
    private jwtService: JwtService,
  ) {}

  async signin(data: string) {
    const [email, password] = data.split(' ')
    const user = await this.userService.findByEmailPassword(email, password)
    if (!user) {
      throw new UnauthorizedException(MESSAGES.FAIL.EMAIL_OR_PASSWORD_INCORRECT)
    }

    return this.generateToken(user._id, user.email, user.roles)
  }

  generateToken(id: Types.ObjectId, email: string, roles: Role[]) {
    const secret = this.configService.get<string>('JWT_SECRET')
    return this.jwtService.sign({ _id: id, email, roles }, { secret })
  }

  collectMessage(token: string) {
    const clientUrl = this.configService.get<string>('CLIENT_URL')
    const link = `${clientUrl}/auth/${token}`
    const html = `<p><a href="${link}">Войти в аккаунт</a></p>`
    return html
  }

  can(user: UserTokenPayload, permission: Permissions) {
    if (!user) {
      throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
    }

    const isAccess = !!user.roles.find((role) => {
      return RolePermissions[role].includes(permission)
    })

    if (!isAccess) {
      throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
    }

    return isAccess
  }
}
