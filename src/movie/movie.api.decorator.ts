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
import { CreateMovieDto } from './dto/create-movie.dto'
import { UpdateMovieDto } from './dto/update-movie.dto'

const ApiCreateMovie = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Create movie' }),
    ApiBearerAuth(),
    ApiBody({
      description: 'The body of create movie',
      type: CreateMovieDto,
    }),
    ApiCreatedResponse({
      description: 'The movie was successfully created',
      type: CreateMovieDto,
    }),
    ApiBadRequestResponse({
      description: 'The transmitted data was entered incorrectly',
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

const ApiFindAllMovies = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find all movies' }),
    ApiOkResponse({
      description: 'Movies successfully found',
      type: [CreateMovieDto],
    }),
  )
}

const ApiFindMovie = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find movie by id' }),
    ApiParam({
      name: 'id',
      description: 'Id for find the movie',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Movie successfully found',
      type: CreateMovieDto,
    }),
  )
}

const ApiUpdateMovie = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Update movie' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the movie',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiBody({
      description: 'The body of update movie',
      type: UpdateMovieDto,
    }),
    ApiOkResponse({
      description: 'Movie successfully updated',
      type: CreateMovieDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

const ApiRemoveMovie = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Remove movie' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the movie',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Movie successfully removed',
      type: CreateMovieDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiForbiddenResponse({ description: 'Access is denied' }),
  )
}

export {
  ApiCreateMovie,
  ApiFindAllMovies,
  ApiFindMovie,
  ApiRemoveMovie,
  ApiUpdateMovie,
}
