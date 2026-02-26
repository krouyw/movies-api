import { BadRequestException } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Permissions } from 'src/enum/permissions.enum'
import { MESSAGES } from 'src/shared/messages'
import { UserController } from './user.controller'
import {
  createUserDto,
  mockDefaultUser,
  mockUser,
  reqDefaultUser,
  token,
  updateEmailDto,
  updateInfoDto,
  updatePasswordDto,
  updateUsernameDto,
  userId,
} from './user.fixture'
import { User, UserSchema } from './user.schema'
import { UserService } from './user.service'

describe('UserController', () => {
  let userController: UserController
  let userService: UserService
  let authService: AuthService

  const mockUserService = {
    create: jest.fn().mockResolvedValue(mockUser),
    findAll: jest.fn().mockResolvedValue([mockUser]),
    findOne: jest.fn().mockResolvedValue(mockUser),
    findByEmail: jest.fn().mockResolvedValue(mockUser),
    updateUsername: jest.fn().mockResolvedValue(mockUser),
    updatePassword: jest.fn().mockResolvedValue(mockUser),
    updateEmail: jest.fn().mockResolvedValue(mockUser),
    updateInfo: jest.fn().mockResolvedValue(mockUser),
    addPlaylist: jest.fn().mockResolvedValue(mockUser),
    removePlaylist: jest.fn().mockResolvedValue(mockUser),
    remove: jest.fn().mockResolvedValue(mockUser),
  }

  const mockAuthService = {
    can: jest.fn().mockReturnValue(true),
    generateToken: jest.fn().mockReturnValue(token),
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
      ],
      controllers: [UserController],
      providers: [
        { provide: UserService, useValue: mockUserService },
        { provide: AuthService, useValue: mockAuthService },
        ConfigService,
        JwtService,
      ],
    }).compile()

    userController = module.get<UserController>(UserController)
    userService = module.get<UserService>(UserService)
    authService = module.get<AuthService>(AuthService)
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(userController).toBeDefined()
    expect(userService).toBeDefined()
    expect(authService).toBeDefined()
  })

  describe('create', () => {
    it('Should create user', async () => {
      const user = await userController.create(createUserDto)

      expect(userService.create).toHaveBeenCalledWith(createUserDto)
      expect(user).toEqual(mockUser)
    })

    it('Should return error "This user is already registered"', async () => {
      jest.spyOn(userService, 'create').mockImplementation(() => {
        throw new Error()
      })

      await expect(userController.create(createUserDto)).rejects.toEqual(
        new BadRequestException(MESSAGES.FAIL.USER_ALREADY_REGISTERED),
      )
    })
  })

  describe('me', () => {
    it('Should return data user by user token', async () => {
      const user = await userController.me(reqDefaultUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_USER,
      )
      expect(userService.findByEmail).toHaveBeenCalledWith(
        mockDefaultUser.email,
      )
      expect(user).toEqual(mockUser)
    })
  })

  describe('findAll', () => {
    it('Should return all users', async () => {
      const users = await userController.findAll(reqDefaultUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_USER,
      )
      expect(userService.findAll).toHaveBeenCalled()
      expect(users).toEqual([mockUser])
    })
  })

  describe('findOne', () => {
    it('Should find user by id', async () => {
      const user = await userController.findOne(userId, reqDefaultUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_USER,
      )
      expect(userService.findOne).toHaveBeenCalledWith(userId)
      expect(user).toEqual(mockUser)
    })
  })

  describe('update me info', () => {
    it('Should update user', async () => {
      const user = await userController.updateInfo(
        updateInfoDto,
        reqDefaultUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_USER,
      )
      expect(userService.updateInfo).toHaveBeenCalledWith(
        mockDefaultUser._id,
        updateInfoDto,
      )
      expect(user).toEqual(mockUser)
    })
  })

  describe('update me username', () => {
    it('Should update username of user', async () => {
      const user = await userController.updateUsername(
        updateUsernameDto,
        reqDefaultUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_USER,
      )
      expect(userService.updateUsername).toHaveBeenCalledWith(
        mockDefaultUser._id,
        updateUsernameDto,
      )
      expect(user).toEqual(mockUser)
    })
  })

  describe('update me password', () => {
    it('Should update password of user', async () => {
      const user = await userController.updatePassword(
        updatePasswordDto,
        reqDefaultUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_USER,
      )
      expect(userService.updatePassword).toHaveBeenCalledWith(
        mockDefaultUser._id,
        updatePasswordDto,
      )
      expect(user).toEqual(mockUser)
    })
  })

  describe('update me email', () => {
    it('Should update email of user', async () => {
      const user = await userController.updateEmail(
        updateEmailDto,
        reqDefaultUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_USER,
      )
      expect(userService.updateEmail).toHaveBeenCalledWith(
        mockDefaultUser._id,
        updateEmailDto,
      )
      expect(user).toEqual(mockUser)
    })
  })

  describe('remove me', () => {
    it('Should remove user', async () => {
      const user = await userController.remove(reqDefaultUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_USER,
      )
      expect(userService.remove).toHaveBeenCalledWith(mockDefaultUser._id)
      expect(user).toEqual(mockUser)
    })
  })
})
