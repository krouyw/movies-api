import { applyDecorators } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { CreateReportDto } from './dto/create-report.dto'

const ApiStatisticsReports = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Get statistics' }),
    ApiBearerAuth(),
    ApiQuery({
      name: 'from',
      description: 'The date from which to get statistics',
      example: new Date('2025-02-05T10:02:00'),
    }),
    ApiQuery({
      name: 'to',
      description: 'The date before which to get statistics',
      example: new Date('2025-02-05T20:02:00'),
    }),
    ApiOkResponse({
      description: 'Statistics were received successfully',
      type: [CreateReportDto],
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiBadRequestResponse({
      description: 'The transmitted data was entered incorrectly',
    }),
  )
}

export { ApiStatisticsReports }
