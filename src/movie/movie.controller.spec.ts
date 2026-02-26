import { ForbiddenException } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Permissions } from 'src/enum/permissions.enum'
import { DATE_FIRST_MOVIE, YEARS_IS_NEW_MOVIE } from 'src/shared/data'
import { MESSAGES } from 'src/shared/messages'
import {
  mockAdminUser,
  reqAdminUser,
  reqDefaultUser,
  reqWithoutUser,
} from 'src/user/user.fixture'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { MovieController } from './movie.controller'
import {
  createMovieDto,
  mockMovie,
  movieId,
  moviesTitles,
  successfulQueryOnlyNewMovies,
  unsuccessfulQueryOnlyNewMovies,
  updateMovieDto,
} from './movie.fixture'
import { Movie, MovieSchema } from './movie.schema'
import { MovieService } from './movie.service'

describe('MovieController', () => {
  let movieController: MovieController
  let movieService: MovieService
  let authService: AuthService

  const mockMovieService = {
    create: jest.fn().mockResolvedValue(mockMovie),
    findAll: jest.fn().mockResolvedValue([mockMovie]),
    findAllTitles: jest.fn().mockResolvedValue(moviesTitles),
    findOne: jest.fn().mockResolvedValue(mockMovie),
    update: jest.fn().mockResolvedValue(mockMovie),
    remove: jest.fn().mockResolvedValue(mockMovie),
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
          { name: Movie.name, schema: MovieSchema },
          { name: User.name, schema: UserSchema },
        ]),
      ],
      controllers: [MovieController],
      providers: [
        { provide: MovieService, useValue: mockMovieService },
        { provide: AuthService, useValue: mockAuthService },
        UserService,
        JwtService,
      ],
    }).compile()

    movieController = module.get<MovieController>(MovieController)
    movieService = module.get<MovieService>(MovieService)
    authService = module.get<AuthService>(AuthService)
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(movieController).toBeDefined()
    expect(movieService).toBeDefined()
    expect(authService).toBeDefined()
  })

  describe('create', () => {
    it('Should create movie', async () => {
      const movie = await movieController.create(createMovieDto, reqAdminUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.MANAGE_MOVIE,
      )
      expect(movieService.create).toHaveBeenCalledWith(createMovieDto)
      expect(movie).toEqual(mockMovie)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() =>
        movieController.create(createMovieDto, reqDefaultUser),
      ).toThrow(ForbiddenException)
    })
  })

  describe('findAll', () => {
    it('Should return new movies', async () => {
      const movies = await movieController.findAll(
        successfulQueryOnlyNewMovies,
        reqDefaultUser,
      )

      expect(movieService.findAll).toHaveBeenCalledWith(YEARS_IS_NEW_MOVIE)
      expect(movies).toEqual([mockMovie])
    })

    it('Should return all movies', async () => {
      const movies = await movieController.findAll(
        unsuccessfulQueryOnlyNewMovies,
        reqDefaultUser,
      )

      expect(movieService.findAll).toHaveBeenCalledWith(DATE_FIRST_MOVIE)
      expect(movies).toEqual([mockMovie])
    })

    it('Should return all titles movies', async () => {
      const movies = await movieController.findAll(
        unsuccessfulQueryOnlyNewMovies,
        reqWithoutUser,
      )

      expect(movieService.findAllTitles).toHaveBeenCalled()
      expect(movies).toEqual(moviesTitles)
    })
  })

  describe('findOne', () => {
    it('Should find movie by id', async () => {
      const movie = await movieController.findOne(movieId)

      expect(movieService.findOne).toHaveBeenCalledWith(movieId)
      expect(movie).toEqual(mockMovie)
    })
  })

  describe('update', () => {
    it('Should update movie', async () => {
      const movie = await movieController.update(
        movieId,
        updateMovieDto,
        reqAdminUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.MANAGE_MOVIE,
      )
      expect(movieService.update).toHaveBeenCalledWith(movieId, updateMovieDto)
      expect(movie).toEqual(mockMovie)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() =>
        movieController.update(movieId, updateMovieDto, reqDefaultUser),
      ).toThrow(ForbiddenException)
    })
  })

  describe('remove', () => {
    it('Should remove movie', async () => {
      const movie = await movieController.remove(movieId, reqAdminUser)

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.MANAGE_MOVIE,
      )
      expect(movieService.remove).toHaveBeenCalledWith(movieId)
      expect(movie).toEqual(mockMovie)
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() => movieController.remove(movieId, reqDefaultUser)).toThrow(
        ForbiddenException,
      )
    })
  })
})
