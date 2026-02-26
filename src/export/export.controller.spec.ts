import { BadRequestException } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Format } from 'src/enum/format.enum'
import { Permissions } from 'src/enum/permissions.enum'
import { Resource } from 'src/enum/resource.enum'
import { mockMovie } from 'src/movie/movie.fixture'
import { Movie, MovieSchema } from 'src/movie/movie.schema'
import { MovieService } from 'src/movie/movie.service'
import { MESSAGES } from 'src/shared/messages'
import {
  mockDefaultUser,
  mockUser,
  reqDefaultUser,
} from 'src/user/user.fixture'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { ExportController } from './export.controller'
import { resultCSV, resultJSON, resultPath } from './export.fixture'
import { ExportService } from './export.service'

jest.mock('fs', () => ({
  ...jest.requireActual<typeof import('fs')>('fs'),
  createReadStream: jest.fn(),
}))

jest.mock('@nestjs/common', () => ({
  ...jest.requireActual<typeof import('@nestjs/common')>('@nestjs/common'),
  StreamableFile: jest.fn(),
}))

describe('ExportController', () => {
  let exportController: ExportController
  let exportService: ExportService
  let authService: AuthService
  let userService: UserService
  let movieService: MovieService

  const mockAuthService = {
    can: jest.fn().mockReturnValue(true),
  }

  const mockExportService = {
    writeFile: jest.fn().mockResolvedValue(resultPath),
    writeCsvFile: jest.fn().mockResolvedValue(resultPath),
    toJSON: jest.fn().mockReturnValue(resultJSON),
    toCSV: jest.fn().mockReturnValue(resultCSV),
    removeFile: jest.fn().mockResolvedValue(true),
  }

  const mockUserService = {
    export: jest.fn().mockResolvedValue([mockUser]),
  }

  const mockMovieService = {
    export: jest.fn().mockResolvedValue([mockMovie]),
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([
          { name: User.name, schema: UserSchema },
          { name: Movie.name, schema: MovieSchema },
        ]),
      ],
      controllers: [ExportController],
      providers: [
        { provide: ExportService, useValue: mockExportService },
        { provide: AuthService, useValue: mockAuthService },
        { provide: UserService, useValue: mockUserService },
        { provide: MovieService, useValue: mockMovieService },
        JwtService,
        ConfigService,
      ],
    }).compile()

    exportController = module.get<ExportController>(ExportController)
    exportService = module.get<ExportService>(ExportService)
    authService = module.get<AuthService>(AuthService)
    userService = module.get<UserService>(UserService)
    movieService = module.get<MovieService>(MovieService)
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(exportController).toBeDefined()
    expect(exportService).toBeDefined()
    expect(authService).toBeDefined()
    expect(userService).toBeDefined()
    expect(movieService).toBeDefined()
  })

  describe('export', () => {
    it('Should export all users to json format', async () => {
      const result = await exportController.export(
        Resource.User,
        Format.JSON,
        reqDefaultUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.EXPORT_DATA,
      )
      expect(userService.export).toHaveBeenCalled()
      expect(exportService.toJSON).toHaveBeenCalledWith([mockUser])
      expect(exportService.writeFile).toHaveBeenCalledWith(
        Format.JSON,
        resultJSON,
      )
      expect(result).toEqual({})
    })

    it('Should export all movies to csv format', async () => {
      const result = await exportController.export(
        Resource.Movie,
        Format.CSV,
        reqDefaultUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.EXPORT_DATA,
      )
      expect(mockMovieService.export).toHaveBeenCalled()
      expect(exportService.toCSV).toHaveBeenCalledWith([mockMovie])
      expect(exportService.writeCsvFile).toHaveBeenCalledWith(resultCSV)
      expect(result).toEqual({})
    })

    it(`Should return error: "${MESSAGES.FAIL.PARAMS_INCORRECTLY}" with an incorrectly transmitted resource`, async () => {
      await expect(() =>
        exportController.export('some' as Resource, Format.CSV, reqDefaultUser),
      ).rejects.toThrow(BadRequestException)

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.EXPORT_DATA,
      )
    })

    it(`Should return error: "${MESSAGES.FAIL.PARAMS_INCORRECTLY}" with an incorrectly transmitted format`, async () => {
      await expect(() =>
        exportController.export(
          Resource.Movie,
          'some' as Format,
          reqDefaultUser,
        ),
      ).rejects.toThrow(BadRequestException)

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.EXPORT_DATA,
      )
    })
  })
})
