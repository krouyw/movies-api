import { ExecutionContext, Injectable } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { AuthGuard } from '@nestjs/passport'
import { ReqUser } from 'src/user/user.type'

export const IS_PUBLIC_KEY = 'isPublic'

@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super()
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.get<boolean>(
      IS_PUBLIC_KEY,
      context.getHandler(),
    )
    if (isPublic) {
      const request = context.switchToHttp().getRequest<ReqUser | undefined>()
      const token = request?.get('Authorization')
      if (!token) {
        return true
      }
    }

    return super.canActivate(context)
  }
}
