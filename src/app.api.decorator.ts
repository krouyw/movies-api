import { applyDecorators } from '@nestjs/common'
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger'

const ApiStart = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Start' }),
    ApiOkResponse({
      description: 'The health check of the project was successful',
      type: String,
      example: 'Hello World!',
    }),
  )
}

export { ApiStart }
