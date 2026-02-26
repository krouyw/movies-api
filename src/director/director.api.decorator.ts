import { applyDecorators } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { CreateDirectorDto } from './dto/create-director.dto'
import { UpdateDirectorDto } from './dto/update-director.dto'

const ApiCreateDirector = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Create director' }),
    ApiBearerAuth(),
    ApiBody({
      description: 'The body of create director',
      type: CreateDirectorDto,
    }),
    ApiCreatedResponse({
      description: 'The director was successfully created',
      type: CreateDirectorDto,
    }),
    ApiBadRequestResponse({
      description: 'The transmitted data was entered incorrectly',
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

const ApiFindAllDirectors = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find all directors' }),
    ApiOkResponse({
      description: 'Directors successfully found',
      type: [CreateDirectorDto],
    }),
  )
}

const ApiFindDirector = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find director by id' }),
    ApiParam({
      name: 'id',
      description: 'Id for find the director',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Director successfully found',
      type: CreateDirectorDto,
    }),
  )
}

const ApiUpdateDirector = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Update director' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the director',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiBody({
      description: 'The body of update director',
      type: UpdateDirectorDto,
    }),
    ApiOkResponse({
      description: 'Director successfully updated',
      type: CreateDirectorDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

const ApiRemoveDirector = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Remove director' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the director',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Director successfully removed',
      type: CreateDirectorDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

export {
  ApiCreateDirector,
  ApiFindAllDirectors,
  ApiFindDirector,
  ApiRemoveDirector,
  ApiUpdateDirector,
}
