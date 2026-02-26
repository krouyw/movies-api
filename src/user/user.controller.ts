import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Req,
} from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { Types } from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Public } from 'src/decorators/public.decorator'
import { Permissions } from 'src/enum/permissions.enum'
import { MESSAGES } from 'src/shared/messages'
import {
  ApiCreateUser,
  ApiFindAllUsers,
  ApiFindMe,
  ApiFindUser,
  ApiRemoveMe,
  ApiUpdateMeEmail,
  ApiUpdateMeInfo,
  ApiUpdateMePassword,
  ApiUpdateMeUsername,
} from 'src/user/user.api.decorator'
import { CreateUserDto } from './dto/create-user.dto'
import {
  UpdateEmailDto,
  UpdateInfoDto,
  UpdatePasswordDto,
  UpdateUsernameDto,
} from './dto/update-user.dto'
import { UserDocument } from './user.schema'
import { UserService } from './user.service'
import { ReqUser } from './user.type'

@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
  ) {}

  @Post()
  @Public()
  @ApiCreateUser()
  async create(
    @Body() createUserDto: CreateUserDto,
  ): Promise<UserDocument & { token: string }> {
    try {
      const user = await this.userService.create(createUserDto)

      const { _id: id, email, roles } = user
      const token = this.authService.generateToken(id, email, roles)

      Object.assign(user, { token })
      return user as UserDocument & { token: string }
    } catch (error) {
      throw new BadRequestException(MESSAGES.FAIL.USER_ALREADY_REGISTERED)
    }
  }

  @Get('me')
  @ApiFindMe()
  me(@Req() req: ReqUser): Promise<UserDocument | null> {
    const { user } = req
    this.authService.can(user, Permissions.MANAGE_USER)
    return this.userService.findByEmail(user.email)
  }

  @Get()
  @ApiFindAllUsers()
  findAll(@Req() req: ReqUser): Promise<UserDocument[] | null> {
    this.authService.can(req.user, Permissions.MANAGE_USER)
    return this.userService.findAll()
  }

  @Get(':id')
  @ApiFindUser()
  findOne(
    @Param('id') id: Types.ObjectId,
    @Req() req: ReqUser,
  ): Promise<UserDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_USER)
    return this.userService.findOne(id)
  }

  @Put('me/info')
  @ApiUpdateMeInfo()
  updateInfo(
    @Body() updateInfoDto: UpdateInfoDto,
    @Req() req: ReqUser,
  ): Promise<UserDocument | null> {
    const { user } = req
    this.authService.can(user, Permissions.MANAGE_USER)

    const userId = user._id
    return this.userService.updateInfo(userId, updateInfoDto)
  }

  @Patch('me/username')
  @ApiUpdateMeUsername()
  updateUsername(
    @Body() updateUsernameDto: UpdateUsernameDto,
    @Req() req: ReqUser,
  ): Promise<UserDocument | null> {
    const { user } = req
    this.authService.can(user, Permissions.MANAGE_USER)

    const userId = user._id
    return this.userService.updateUsername(userId, updateUsernameDto)
  }

  @Patch('me/password')
  @ApiUpdateMePassword()
  updatePassword(
    @Body() updatePasswordDto: UpdatePasswordDto,
    @Req() req: ReqUser,
  ): Promise<UserDocument | null> {
    const { user } = req
    this.authService.can(user, Permissions.MANAGE_USER)

    const userId = user._id
    return this.userService.updatePassword(userId, updatePasswordDto)
  }

  @Patch('me/email')
  @ApiUpdateMeEmail()
  updateEmail(
    @Body() updateEmailDto: UpdateEmailDto,
    @Req() req: ReqUser,
  ): Promise<UserDocument | null> {
    const { user } = req
    this.authService.can(user, Permissions.MANAGE_USER)

    const userId = user._id
    return this.userService.updateEmail(userId, updateEmailDto)
  }

  @Delete('me')
  @ApiRemoveMe()
  remove(@Req() req: ReqUser): Promise<UserDocument | null> {
    const { user } = req
    this.authService.can(user, Permissions.MANAGE_USER)

    const userId = user._id
    return this.userService.remove(userId)
  }
}
