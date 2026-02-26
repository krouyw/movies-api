import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import { existsSync, readFileSync } from 'fs'
import mongoose from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Format } from 'src/enum/format.enum'
import { Movie, MovieSchema } from 'src/movie/movie.schema'
import { MovieService } from 'src/movie/movie.service'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { ExportController } from './export.controller'
import {
  contentCsvToWriteFile,
  contentToCSV,
  contentToJSON,
  contentToWriteFile,
  resultCSV,
  resultJSON,
} from './export.fixture'
import { ExportService } from './export.service'

describe('ExportService', () => {
  let exportService: ExportService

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
        ExportService,
        AuthService,
        UserService,
        MovieService,
        JwtService,
        ConfigService,
      ],
    }).compile()

    exportService = module.get<ExportService>(ExportService)
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(exportService).toBeDefined()
  })

  describe('getPathToFile', () => {
    it('Should return path to file', () => {
      const result = exportService.getPathToFile(Format.JSON)
      expect(result).toBeDefined()
      expect(result.slice(-4)).toEqual(Format.JSON)
    })
  })

  describe('writeFile', () => {
    it('Should write to file content and return path to file', async () => {
      const pathToFile = await exportService.writeFile(
        Format.JSON,
        contentToWriteFile,
      )

      expect(pathToFile).toBeDefined()
      expect(pathToFile.slice(-4)).toEqual(Format.JSON)

      const content = readFileSync(pathToFile, { encoding: 'utf-8' })
      expect(content).toEqual(contentToWriteFile)

      await exportService.removeFile(pathToFile)
    })
  })

  describe('writeCsvFile', () => {
    it('Should write csv content to file and return path to file', async () => {
      const pathToFile = await exportService.writeCsvFile(contentCsvToWriteFile)

      expect(pathToFile).toBeDefined()
      expect(pathToFile.slice(-3)).toEqual(Format.CSV)

      const content = readFileSync(pathToFile, { encoding: 'utf-8' })
      expect(content).toEqual(contentToWriteFile)

      await exportService.removeFile(pathToFile)
    })
  })

  describe('removeFile', () => {
    it('Should remove file', async () => {
      await exportService.writeFile(Format.JSON, contentToWriteFile)

      const pathToFile = exportService.getPathToFile(Format.JSON)
      await exportService.removeFile(pathToFile)

      expect(existsSync(pathToFile)).toBeFalsy()
    })
  })

  describe('toJSON', () => {
    it('Should convert data to JSON format', () => {
      const result = exportService.toJSON(contentToJSON)
      expect(result).toEqual(resultJSON)
    })
  })

  describe('toCSV', () => {
    it('Should return data csv', () => {
      const result = exportService.toCSV(contentToCSV)
      expect(result).toEqual(resultCSV)
    })
  })
})
