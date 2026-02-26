import { ForbiddenException, UnauthorizedException } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { Types } from 'mongoose'
import { Permissions } from 'src/enum/permissions.enum'
import { MESSAGES } from 'src/shared/messages'
import { createUserDto, roles } from 'src/user/user.fixture'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { signinString, token, userTokenPayload } from './auth.fixture'
import { AuthService } from './auth.service'

describe('AuthService', () => {
  let authService: AuthService
  let userService: UserService
  let configService: ConfigService
  let userId: Types.ObjectId

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
      ],
      providers: [AuthService, UserService, ConfigService, JwtService],
    }).compile()

    authService = module.get<AuthService>(AuthService)
    userService = module.get<UserService>(UserService)
    configService = module.get<ConfigService>(ConfigService)
  })

  afterEach(async () => {
    if (userId) {
      await userService.remove(userId)
    }
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(authService).toBeDefined()
    expect(userService).toBeDefined()
  })

  describe('signin', () => {
    it('Should check exist user and return string', async () => {
      const user = await userService.create(createUserDto)
      userId = user._id
      const { email, password } = user

      const result = await authService.signin(`${email} ${password}`)
      expect(result).toBeDefined()
    })

    it('Should return error "Email or password is incorrect"', async () => {
      await expect(authService.signin(signinString)).rejects.toEqual(
        new UnauthorizedException(MESSAGES.FAIL.EMAIL_OR_PASSWORD_INCORRECT),
      )
    })
  })

  describe('generateToken', () => {
    it('Should generate and return token', () => {
      const { email } = createUserDto
      const token = authService.generateToken(userId, email, roles)
      expect(token).toBeDefined()
    })
  })

  describe('collectMessage', () => {
    it('Should collect message', () => {
      const link = `${configService.get<string>('CLIENT_URL')}/auth/${token}`
      const html = `<p><a href="${link}">Войти в аккаунт</a></p>`

      const message = authService.collectMessage(token)
      expect(message).toEqual(html)
    })
  })

  describe('can', () => {
    it('Should allow and return true', () => {
      const result = authService.can(
        userTokenPayload,
        Permissions.VIEW_DIRECTOR,
      )
      expect(result).toBeTruthy()
    })

    it('Should not allow and return error', () => {
      expect(() =>
        authService.can(userTokenPayload, Permissions.MANAGE_GENRE),
      ).toThrow(ForbiddenException)

      expect(() =>
        authService.can(userTokenPayload, Permissions.MANAGE_GENRE),
      ).toThrow(MESSAGES.FAIL.ACCESS_DENIED)
    })
  })
})
