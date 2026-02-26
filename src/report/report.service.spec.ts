import { BadRequestException } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { Types } from 'mongoose'
import { Movie, MovieSchema } from 'src/movie/movie.schema'
import { MovieService } from 'src/movie/movie.service'
import { Playlist, PlaylistSchema } from 'src/playlist/playlist.schema'
import { PlaylistService } from 'src/playlist/playlist.service'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import {
  countDocuments,
  countReportObject,
  fromDate,
  invalidDate,
  ReportNotFound,
} from './report.fixture'
import { Report, ReportSchema } from './report.schema'
import { ReportService } from './report.service'

describe('ReportService', () => {
  let reportService: ReportService
  let userService: UserService
  let movieService: MovieService
  let playlistService: PlaylistService
  let reportId: Types.ObjectId

  const mockUserService = {
    count: jest.fn().mockResolvedValue(countDocuments),
  }

  const mockMovieService = {
    count: jest.fn().mockResolvedValue(countDocuments),
  }

  const mockPlaylistService = {
    count: jest.fn().mockResolvedValue(countDocuments),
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
      providers: [
        ReportService,
        { provide: UserService, useValue: mockUserService },
        { provide: MovieService, useValue: mockMovieService },
        { provide: PlaylistService, useValue: mockPlaylistService },
      ],
    }).compile()

    reportService = module.get<ReportService>(ReportService)
    userService = module.get<UserService>(UserService)
    movieService = module.get<MovieService>(MovieService)
    playlistService = module.get<PlaylistService>(PlaylistService)
  })

  afterEach(async () => {
    if (reportId) {
      await reportService.remove(reportId)
    }
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(reportService).toBeDefined()
    expect(userService).toBeDefined()
    expect(movieService).toBeDefined()
    expect(playlistService).toBeDefined()
  })

  describe('create', () => {
    it('Should get count all document in user, movie and playlist db and create report', async () => {
      const report = await reportService.create()
      reportId = report._id

      expect(userService.count).toHaveBeenCalled()
      expect(movieService.count).toHaveBeenCalled()
      expect(playlistService.count).toHaveBeenCalled()

      const { countUsers, countMovies, countPlaylists } = report
      expect({ countUsers, countMovies, countPlaylists }).toEqual(
        countReportObject,
      )
    })
  })

  describe('remove', () => {
    it('Should remove report', async () => {
      const report = await reportService.create()

      const removeReport = await reportService.remove(report._id)
      if (!removeReport) {
        throw new ReportNotFound()
      }

      const { countUsers, countMovies, countPlaylists } = report
      expect({ countUsers, countMovies, countPlaylists }).toEqual(
        countReportObject,
      )
    })
  })

  describe('validDate', () => {
    it('Should check valid date and return correct date', () => {
      const date = reportService.validDate(fromDate)
      expect(date).toEqual(new Date(fromDate))
    })

    it('Should return error "The entered date is incorrect" with transmitted incorrect date', () => {
      expect(() => reportService.validDate(invalidDate)).toThrow(
        BadRequestException,
      )
    })
  })
})
