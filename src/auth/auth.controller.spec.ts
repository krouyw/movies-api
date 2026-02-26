import { BadRequestException } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose from 'mongoose'
import { MailService } from 'src/mail/mail.service'
import { MESSAGES } from 'src/shared/messages'
import { mockUser } from 'src/user/user.fixture'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { AuthController } from './auth.controller'
import {
  linkAuthDto,
  messageOk,
  resultLinkMessage,
  signinString,
  token,
} from './auth.fixture'
import { AuthService } from './auth.service'
import { JwtStrategy } from './jwt.strategy'

describe('AuthController', () => {
  let authController: AuthController
  let authService: AuthService
  let userService: UserService
  let mailService: MailService

  const mockAuthService = {
    signin: jest.fn().mockResolvedValue(token),
    collectMessage: jest.fn().mockReturnValue(resultLinkMessage),
    generateToken: jest.fn().mockReturnValue(token),
  }

  const mockUserService = {
    findByEmail: jest.fn().mockResolvedValue(mockUser),
  }

  const mockMailService = {
    sendMessage: jest.fn().mockResolvedValue(messageOk),
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
      ],
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: UserService, useValue: mockUserService },
        { provide: MailService, useValue: mockMailService },
        JwtService,
        JwtStrategy,
        ConfigService,
      ],
    }).compile()

    authController = module.get<AuthController>(AuthController)
    authService = module.get<AuthService>(AuthService)
    userService = module.get<UserService>(UserService)
    mailService = module.get<MailService>(MailService)
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(authController).toBeDefined()
    expect(authService).toBeDefined()
    expect(userService).toBeDefined()
    expect(mailService).toBeDefined()
  })

  describe('signin', () => {
    it('Should return string', async () => {
      const result = await authController.signin(signinString)

      expect(result).toEqual(token)
      expect(authService.signin).toHaveBeenCalledWith(signinString)
    })
  })

  describe('link', () => {
    it('Should sent link auth to email', async () => {
      const result = await authController.link(linkAuthDto)

      expect(result).toEqual({
        message: MESSAGES.SUCCESSFUL.SUCCESSFUL_SENT_LINK,
      })
      expect(userService.findByEmail).toHaveBeenCalledWith(linkAuthDto.email)
      expect(authService.generateToken).toHaveBeenCalledWith(
        mockUser._id,
        mockUser.email,
        mockUser.roles,
      )
      expect(authService.collectMessage).toHaveBeenCalledWith(token)
      expect(mailService.sendMessage).toHaveBeenCalledWith({
        email: linkAuthDto.email,
        subject: MESSAGES.SUCCESSFUL.MAGIC_LINK,
        html: resultLinkMessage,
      })
    })

    it(`Should return error "${MESSAGES.FAIL.USER_NOT_FOUND}"`, async () => {
      jest
        .spyOn(userService, 'findByEmail')
        .mockResolvedValueOnce(null as never)

      await expect(authController.link(linkAuthDto)).rejects.toEqual(
        new BadRequestException(MESSAGES.FAIL.USER_NOT_FOUND),
      )
    })
  })
})
