import {
  BadRequestException,
  Controller,
  Get,
  Query,
  Req,
  StreamableFile,
} from '@nestjs/common'
import { createReadStream } from 'fs'
import { AuthService } from 'src/auth/auth.service'
import { Format } from 'src/enum/format.enum'
import { Permissions } from 'src/enum/permissions.enum'
import { Resource } from 'src/enum/resource.enum'
import { MovieService } from 'src/movie/movie.service'
import { MESSAGES } from 'src/shared/messages'
import { UserService } from 'src/user/user.service'
import { ReqUser } from 'src/user/user.type'
import { ApiExportData } from './export.api.decorator'
import { ExportService } from './export.service'

@Controller('export')
export class ExportController {
  constructor(
    private readonly exportService: ExportService,
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private readonly movieService: MovieService,
  ) {}

  @Get()
  @ApiExportData()
  async export(
    @Query('resource') resource: Resource,
    @Query('format') format: Format,
    @Req() req: ReqUser,
  ) {
    this.authService.can(req.user, Permissions.EXPORT_DATA)

    let resourceData = []
    let pathToFile: string

    switch (resource) {
      case Resource.User: {
        resourceData = await this.userService.export()
        break
      }
      case Resource.Movie: {
        resourceData = await this.movieService.export()
        break
      }
      default: {
        throw new BadRequestException(MESSAGES.FAIL.PARAMS_INCORRECTLY)
      }
    }

    switch (format) {
      case Format.JSON: {
        const jsonData = this.exportService.toJSON(resourceData)
        pathToFile = await this.exportService.writeFile(Format.JSON, jsonData)
        break
      }
      case Format.CSV: {
        const csvData = this.exportService.toCSV(resourceData)
        pathToFile = await this.exportService.writeCsvFile(csvData)
        break
      }
      default: {
        throw new BadRequestException(MESSAGES.FAIL.PARAMS_INCORRECTLY)
      }
    }

    const file = createReadStream(pathToFile)
    const result = new StreamableFile(file, {
      type: `application/${format}`,
      disposition: `attachment; filename="data.${format}"`,
    })

    await this.exportService.removeFile(pathToFile)
    return result
  }
}
