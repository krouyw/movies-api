import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { Role } from 'src/enum/roles.enum'
import { ReqUser } from 'src/user/user.type'

export const ROLES_KEY = 'ROLES'

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const roles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ])
    if (!roles) {
      return true
    }

    const request: ReqUser = context.switchToHttp().getRequest()
    return roles.some((role) => request.user.roles?.includes(role))
  }
}
