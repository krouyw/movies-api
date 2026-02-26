import { SetMetadata } from '@nestjs/common'
import { ROLES_KEY } from 'src/auth/guards/roles.guard'
import { Role } from 'src/enum/roles.enum'

export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles)
