import { MESSAGES } from 'src/shared/messages'
import { CreateReportDto } from './dto/create-report.dto'

const countDocuments = 23
const countReportObject = {
  countUsers: countDocuments,
  countMovies: countDocuments,
  countPlaylists: countDocuments,
}

class ReportNotFound extends Error {
  constructor(message: string = MESSAGES.FAIL.REPORT_NOT_FOUND) {
    super(message)
  }
}

const createReportDto: CreateReportDto = {
  countUsers: 24,
  countMovies: 12,
  countPlaylists: 5,
  createdAt: new Date(),
}

const fromDate = new Date(
  new Date().setFullYear(new Date().getFullYear() - 3),
).toISOString()
const toDate = new Date().toISOString()

const invalidDate = 'sdfjlsfdj'

export {
  countDocuments,
  countReportObject,
  createReportDto,
  fromDate,
  invalidDate,
  ReportNotFound,
  toDate,
}
