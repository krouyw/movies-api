import { Permissions } from './permissions.enum'
import { Role } from './roles.enum'

export const RolePermissions = {
  [Role.User]: [
    Permissions.VIEW_DIRECTOR,
    Permissions.MANAGE_PLAYLIST,
    Permissions.MANAGE_USER,
    Permissions.EXPORT_DATA,
  ],
  [Role.Admin]: [
    Permissions.MANAGE_DIRECTOR,
    Permissions.MANAGE_GENRE,
    Permissions.MANAGE_MOVIE,
    Permissions.MANAGE_PLAYLIST,
    Permissions.VIEW_STATISTICS,
    Permissions.MANAGE_USER,
    Permissions.EXPORT_DATA,
  ],
}
