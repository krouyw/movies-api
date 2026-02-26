import { ForbiddenException } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { Types } from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Permissions } from 'src/enum/permissions.enum'
import { Movie, MovieSchema } from 'src/movie/movie.schema'
import { MovieService } from 'src/movie/movie.service'
import { Playlist, PlaylistSchema } from 'src/playlist/playlist.schema'
import { PlaylistService } from 'src/playlist/playlist.service'
import { MESSAGES } from 'src/shared/messages'
import {
  mockAdminUser,
  reqAdminUser,
  reqDefaultUser,
} from 'src/user/user.fixture'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { ReportController } from './report.controller'
import { createReportDto, fromDate, toDate } from './report.fixture'
import { Report, ReportDocument, ReportSchema } from './report.schema'
import { ReportService } from './report.service'

describe('ReportController', () => {
  let reportController: ReportController
  let reportService: ReportService
  let authService: AuthService

  const mockReport = {
    _id: new Types.ObjectId(),
    ...createReportDto,
  } as ReportDocument

  const mockReportService = {
    getStatistics: jest.fn().mockResolvedValue([mockReport]),
    validDate: jest.fn().mockReturnValue(fromDate),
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
          { name: Report.name, schema: ReportSchema },
          { name: User.name, schema: UserSchema },
          { name: Movie.name, schema: MovieSchema },
          { name: Playlist.name, schema: PlaylistSchema },
        ]),
      ],
      controllers: [ReportController],
      providers: [
        { provide: ReportService, useValue: mockReportService },
        { provide: AuthService, useValue: mockAuthService },
        UserService,
        MovieService,
        PlaylistService,
      ],
    }).compile()

    reportController = module.get<ReportController>(ReportController)
    reportService = module.get<ReportService>(ReportService)
    authService = module.get<AuthService>(AuthService)
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(reportController).toBeDefined()
    expect(reportService).toBeDefined()
    expect(authService).toBeDefined()
  })

  describe('statistics', () => {
    it('Should return statistics with transmitted dates (from, to)', async () => {
      const statistics = await reportController.statistics(
        fromDate,
        toDate,
        reqAdminUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockAdminUser,
        Permissions.VIEW_STATISTICS,
      )
      expect(reportService.getStatistics).toHaveBeenCalledWith(
        fromDate,
        fromDate,
      )
      expect(reportService.validDate).toHaveBeenCalledWith(fromDate)
      expect(reportService.validDate).toHaveBeenLastCalledWith(toDate)

      expect(statistics).toEqual([mockReport])
    })

    it(`Should return an error: "${MESSAGES.FAIL.ACCESS_DENIED}"`, () => {
      jest.spyOn(authService, 'can').mockImplementationOnce(() => {
        throw new ForbiddenException(MESSAGES.FAIL.ACCESS_DENIED)
      })

      expect(() =>
        reportController.statistics(fromDate, toDate, reqDefaultUser),
      ).toThrow(ForbiddenException)
    })

    it('Should return statistics with transmitted date (from)', async () => {
      const statistics = await reportController.statistics(
        fromDate,
        undefined,
        reqAdminUser,
      )

      expect(reportService.getStatistics).toHaveBeenCalled()
      expect(reportService.validDate).toHaveBeenCalledWith(fromDate)
      expect(statistics).toEqual([mockReport])
    })

    it('Should return statistics with transmitted date (to)', async () => {
      const statistics = await reportController.statistics(
        undefined,
        toDate,
        reqAdminUser,
      )

      expect(reportService.getStatistics).toHaveBeenCalled()
      expect(reportService.validDate).toHaveBeenCalledWith(toDate)
      expect(statistics).toEqual([mockReport])
    })

    it('Should return statistics with no transmitted dates', async () => {
      const statistics = await reportController.statistics(
        undefined,
        undefined,
        reqAdminUser,
      )

      expect(reportService.getStatistics).toHaveBeenCalled()
      expect(statistics).toEqual([mockReport])
    })
  })
})
