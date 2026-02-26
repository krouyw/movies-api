import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Cron } from '@nestjs/schedule'
import { isValid } from 'date-fns'
import { Model, Types } from 'mongoose'
import { MovieService } from 'src/movie/movie.service'
import { PlaylistService } from 'src/playlist/playlist.service'
import { MESSAGES } from 'src/shared/messages'
import { UserService } from 'src/user/user.service'
import { CreateReportDto } from './dto/create-report.dto'
import { Report, ReportDocument } from './report.schema'

@Injectable()
export class ReportService {
  constructor(
    @InjectModel(Report.name) private reportModel: Model<ReportDocument>,
    private userService: UserService,
    private playlistService: PlaylistService,
    private movieService: MovieService,
  ) {}

  @Cron('0 */2 * * * *')
  async create(): Promise<ReportDocument> {
    const countUsers = await this.userService.count()
    const countMovies = await this.movieService.count()
    const countPlaylists = await this.playlistService.count()
    const date = new Date()

    const createReportDto: CreateReportDto = {
      countUsers,
      countMovies,
      countPlaylists,
      createdAt: date,
    }

    return this.reportModel.create(createReportDto)
  }

  getStatistics(from: Date, to: Date): Promise<ReportDocument[] | null> {
    return this.reportModel.find({
      createdAt: { $gte: from.toISOString(), $lte: to.toISOString() },
    })
  }

  remove(id: Types.ObjectId): Promise<ReportDocument | null> {
    return this.reportModel.findByIdAndDelete(id)
  }

  validDate(date: string) {
    const fromDate = new Date(date)
    const isValidFromDate = isValid(fromDate)
    if (!isValidFromDate) {
      throw new BadRequestException(MESSAGES.FAIL.DATE_INCORRECT)
    }

    return fromDate
  }
}
