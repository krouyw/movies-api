import { applyDecorators } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { Format } from 'src/enum/format.enum'
import { Resource } from 'src/enum/resource.enum'
import { MESSAGES } from 'src/shared/messages'
import { CreateUserDto } from 'src/user/dto/create-user.dto'

const ApiExportData = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Export data' }),
    ApiBearerAuth(),
    ApiQuery({
      name: 'resource',
      description: 'Which resource to export',
      example: Resource.User,
    }),
    ApiQuery({
      name: 'format',
      description: 'Which format to export',
      example: Format.JSON,
    }),
    ApiOkResponse({
      description: 'Data successfully exported',
      type: [CreateUserDto],
    }),
    ApiBadRequestResponse({ description: MESSAGES.FAIL.PARAMS_INCORRECTLY }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

export { ApiExportData }
