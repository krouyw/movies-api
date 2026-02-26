import { Controller, Get, Query, Req } from '@nestjs/common'
import { AuthService } from 'src/auth/auth.service'
import { Permissions } from 'src/enum/permissions.enum'
import { UNIX_ERA_TIME } from 'src/shared/data'
import { ReqUser } from 'src/user/user.type'
import { ApiStatisticsReports } from './report.api.decorator'
import { ReportDocument } from './report.schema'
import { ReportService } from './report.service'

@Controller('report')
export class ReportController {
  constructor(
    private readonly reportService: ReportService,
    private readonly authService: AuthService,
  ) {}

  @Get('statistics')
  @ApiStatisticsReports()
  statistics(
    @Query('from') from: string | undefined,
    @Query('to') to: string | undefined,
    @Req() req: ReqUser,
  ): Promise<ReportDocument[] | null> {
    this.authService.can(req.user, Permissions.VIEW_STATISTICS)

    let validFromDate = new Date(UNIX_ERA_TIME)
    let validToDate = new Date()

    if (from) {
      validFromDate = this.reportService.validDate(from)
    }

    if (to) {
      validToDate = this.reportService.validDate(to)
    }

    return this.reportService.getStatistics(validFromDate, validToDate)
  }
}
