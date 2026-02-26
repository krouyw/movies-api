import {
  BadRequestException,
  Body,
  Controller,
  Headers,
  Post,
} from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { Public } from 'src/decorators/public.decorator'
import { MailService } from 'src/mail/mail.service'
import { MESSAGES } from 'src/shared/messages'
import { UserService } from 'src/user/user.service'
import { ApiLink, ApiSignin } from './auth.api.decorator'
import { AuthService } from './auth.service'
import { LinkAuthDto } from './dto/link-auth.dto'

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private readonly mailService: MailService,
  ) {}

  @Post('signin')
  @Public()
  @ApiSignin()
  signin(@Headers('Authorization') data: string) {
    return this.authService.signin(data)
  }

  @Post('link')
  @Public()
  @ApiLink()
  async link(@Body() linkAuthDto: LinkAuthDto) {
    const { email } = linkAuthDto

    const user = await this.userService.findByEmail(email)
    if (!user) {
      throw new BadRequestException(MESSAGES.FAIL.USER_NOT_FOUND)
    }

    const { _id: id, email: userEmail, roles } = user
    const token = this.authService.generateToken(id, userEmail, roles)
    const message = this.authService.collectMessage(token)

    await this.mailService.sendMessage({
      email,
      subject: MESSAGES.SUCCESSFUL.MAGIC_LINK,
      html: message,
    })

    return { message: MESSAGES.SUCCESSFUL.SUCCESSFUL_SENT_LINK }
  }
}
