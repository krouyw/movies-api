import { BadRequestException, ForbiddenException } from '@nestjs/common'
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
import { GenreController } from './genre.controller'
import { createGenreDto, genreId, updateGenreDto } from './genre.fixture'
import { Genre, GenreDocument, GenreSchema } from './genre.schema'
import { GenreService } from './genre.service'

describe('GenreController', () => {
  let genreController: GenreController
  let genreService: GenreService
  let authService: AuthService

  const mockGenre = {
    _id: new Types.ObjectId(),
    ...createGenreDto,
  } as unknown as GenreDocument

  const mockGenreService = {
    create: jest.fn().mockResolvedValue(mockGenre),
    findAll: jest.fn().mockResolvedValue([mockGenre]),
    findOne: jest.fn().mockResolvedValue(mockGenre),
    update: jest.fn().mockResolvedValue(mockGenre),
    remove: jest.fn().mockResolvedValue(mockGenre),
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
          { name: Genre.name, schema: GenreSchema },
          { name: User.name, schema: UserSchema },
        ]),
      ],
      controllers: [GenreController],
      providers: [
        { provide: GenreService, useValue: mockGenreService },
        { provide: AuthService, useValue: mockAuthService },
        UserService,
        JwtService,
      ],
    }).compile()

    genreController = module.get<GenreController>(GenreController)
    genreService = module.get<GenreService>(GenreService)
    authService = module.get<AuthService>(AuthService)
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(genreController).toBeDefined()
    expect(genreService).toBeDefined()
    expect(authService).toBeDefined()
  })

  describe('create', () => {
    it('Should create genre', async () => {
      const genre = await genreController.create(createGenreDto, reqAdminUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.MANAGE_GENRE,
      )
      expect(genreService.create).toHaveBeenCalledWith(createGenreDto)
      expect(genre).toEqual(mockGenre)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() =>
        genreController.create(createGenreDto, reqDefaultUser),
      ).toThrow(ForbiddenException)
    })

    it(`Should return error: "${MESSAGES.FAIL.GENRE_ALREADY_EXIST}"`, () => {
      jest.spyOn(genreService, 'create').mockImplementationOnce(() => {
        throw new Error()
      })

      expect(() =>
        genreController.create(createGenreDto, reqAdminUser),
      ).toThrow(BadRequestException)
    })
  })

  describe('findAll', () => {
    it('Should return all genres', async () => {
      const genres = await genreController.findAll()

      expect(genreService.findAll).toHaveBeenCalled()
      expect(genres).toEqual([mockGenre])
    })
  })

  describe('findOne', () => {
    it('Should find genre by id', async () => {
      const genre = await genreController.findOne(genreId)

      expect(genreService.findOne).toHaveBeenCalledWith(genreId)
      expect(genre).toEqual(mockGenre)
    })
  })

  describe('update', () => {
    it('Should update genre', async () => {
      const genre = await genreController.update(
        genreId,
        updateGenreDto,
        reqAdminUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.MANAGE_GENRE,
      )
      expect(genreService.update).toHaveBeenCalledWith(genreId, updateGenreDto)
      expect(genre).toEqual(mockGenre)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() =>
        genreController.update(genreId, updateGenreDto, reqDefaultUser),
      ).toThrow(ForbiddenException)
    })
  })

  describe('remove', () => {
    it('Should remove genre', async () => {
      const genre = await genreController.remove(genreId, reqAdminUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.MANAGE_GENRE,
      )
      expect(genreService.remove).toHaveBeenCalledWith(genreId)
      expect(genre).toEqual(mockGenre)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() => genreController.remove(genreId, reqDefaultUser)).toThrow(
        ForbiddenException,
      )
    })
  })
})
