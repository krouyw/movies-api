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
import { MESSAGES } from 'src/shared/messages'
import { CreateGenreDto } from './dto/create-genre.dto'
import { UpdateGenreDto } from './dto/update-genre.dto'

const ApiCreateGenre = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Create genre' }),
    ApiBearerAuth(),
    ApiBody({
      description: 'The body of create genre',
      type: CreateGenreDto,
    }),
    ApiCreatedResponse({
      description: 'The genre was successfully created',
      type: CreateGenreDto,
    }),
    ApiBadRequestResponse({
      description: MESSAGES.FAIL.GENRE_ALREADY_EXIST,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

const ApiFindAllGenres = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find all genres' }),
    ApiOkResponse({
      description: 'Genres successfully found',
      type: [CreateGenreDto],
    }),
  )
}

const ApiFindGenre = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find genre by id' }),
    ApiParam({
      name: 'id',
      description: 'Id for find the genre',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Genre successfully found',
      type: CreateGenreDto,
    }),
  )
}

const ApiUpdateGenre = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Update genre' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the genre',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiBody({
      description: 'The body of update genre',
      type: UpdateGenreDto,
    }),
    ApiOkResponse({
      description: 'Genre successfully updated',
      type: CreateGenreDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

const ApiRemoveGenre = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Remove genre' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the genre',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Genre successfully removed',
      type: CreateGenreDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

export {
  ApiCreateGenre,
  ApiFindAllGenres,
  ApiFindGenre,
  ApiRemoveGenre,
  ApiUpdateGenre,
}
