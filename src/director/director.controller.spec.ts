import { ForbiddenException } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { Types } from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Permissions } from 'src/enum/permissions.enum'
import { MESSAGES } from 'src/shared/messages'
import {
  mockAdminUser,
  reqAdminUser,
  reqDefaultUser,
} from 'src/user/user.fixture'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { DirectorController } from './director.controller'
import {
  createDirectorDto,
  directorId,
  updateDirectorDto,
} from './director.fixture'
import { Director, DirectorDocument, DirectorSchema } from './director.schema'
import { DirectorService } from './director.service'

describe('DirectorController', () => {
  let directorController: DirectorController
  let directorService: DirectorService
  let authService: AuthService

  const mockDirector = {
    _id: new Types.ObjectId(),
    ...createDirectorDto,
  } as DirectorDocument

  const mockDirectorService = {
    create: jest.fn().mockResolvedValue(mockDirector),
    findAll: jest.fn().mockResolvedValue([mockDirector]),
    findOne: jest.fn().mockResolvedValue(mockDirector),
    update: jest.fn().mockResolvedValue(mockDirector),
    remove: jest.fn().mockResolvedValue(mockDirector),
  }

  const mockAuthService = {
    can: jest.fn().mockReturnValue(true),
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([
          { name: Director.name, schema: DirectorSchema },
          { name: User.name, schema: UserSchema },
        ]),
      ],
      controllers: [DirectorController],
      providers: [
        { provide: DirectorService, useValue: mockDirectorService },
        { provide: AuthService, useValue: mockAuthService },
        UserService,
        JwtService,
      ],
    }).compile()

    directorController = module.get<DirectorController>(DirectorController)
    directorService = module.get<DirectorService>(DirectorService)
    authService = module.get<AuthService>(AuthService)
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(directorController).toBeDefined()
    expect(directorService).toBeDefined()
    expect(authService).toBeDefined()
  })

  describe('create', () => {
    it('Should create director', async () => {
      const director = await directorController.create(
        createDirectorDto,
        reqAdminUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.MANAGE_DIRECTOR,
      )
      expect(directorService.create).toHaveBeenCalledWith(createDirectorDto)
      expect(director).toEqual(mockDirector)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() =>
        directorController.create(createDirectorDto, reqDefaultUser),
      ).toThrow(ForbiddenException)
    })
  })

  describe('findAll', () => {
    it('Should return all directors', async () => {
      const directors = await directorController.findAll(reqAdminUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.VIEW_DIRECTOR,
      )
      expect(directorService.findAll).toHaveBeenCalled()
      expect(directors).toEqual([mockDirector])
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() => directorController.findAll(reqDefaultUser)).toThrow(
        ForbiddenException,
      )
    })
  })

  describe('findOne', () => {
    it('Should find director by id', async () => {
      const director = await directorController.findOne(
        directorId,
        reqAdminUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.VIEW_DIRECTOR,
      )
      expect(directorService.findOne).toHaveBeenCalledWith(directorId)
      expect(director).toEqual(mockDirector)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() =>
        directorController.findOne(directorId, reqDefaultUser),
      ).toThrow(ForbiddenException)
    })
  })

  describe('update', () => {
    it('Should update director', async () => {
      const director = await directorController.update(
        directorId,
        updateDirectorDto,
        reqAdminUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.MANAGE_DIRECTOR,
      )
      expect(directorService.update).toHaveBeenCalledWith(
        directorId,
        updateDirectorDto,
      )
      expect(director).toEqual(mockDirector)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() =>
        directorController.update(
          directorId,
          updateDirectorDto,
          reqDefaultUser,
        ),
      ).toThrow(ForbiddenException)
    })
  })

  describe('remove', () => {
    it('Should remove director', async () => {
      const director = await directorController.remove(directorId, reqAdminUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.MANAGE_DIRECTOR,
      )
      expect(directorService.remove).toHaveBeenCalledWith(directorId)
      expect(director).toEqual(mockDirector)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() =>
        directorController.remove(directorId, reqDefaultUser),
      ).toThrow(ForbiddenException)
    })
  })
})
