import { applyDecorators } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { MESSAGES } from 'src/shared/messages'
import {
  CreatePlaylistControllerDto,
  CreatePlaylistServiceDto,
} from './dto/create-playlist.dto'
import { UpdatePlaylistDto } from './dto/update-playlist.dto'

const ApiCreatePlaylist = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Create playlist' }),
    ApiBearerAuth(),
    ApiBody({
      description: 'The body of create playlist',
      type: CreatePlaylistControllerDto,
    }),
    ApiCreatedResponse({
      description: 'The playlist was successfully created',
      type: CreatePlaylistServiceDto,
    }),
    ApiBadRequestResponse({
      description: 'The transmitted data was entered incorrectly',
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiFindAllPlaylists = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find all playlists' }),
    ApiOkResponse({
      description: 'Playlists successfully found',
      type: [CreatePlaylistServiceDto],
    }),
  )
}

const ApiFindPopularPlaylists = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find the most popular playlists' }),
    ApiQuery({
      name: 'quantity',
      description: 'Number of playlists shown',
      type: Number,
      example: 10,
    }),
    ApiOkResponse({
      description: 'Playlists successfully found',
      type: [CreatePlaylistServiceDto],
    }),
  )
}

const ApiFindPlaylist = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find playlist by id' }),
    ApiParam({
      name: 'id',
      description: 'Id for find the playlist',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Playlist successfully found',
      type: CreatePlaylistServiceDto,
    }),
  )
}

const ApiUpdatePlaylist = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Update playlist' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the playlist',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiBody({
      description: 'The body of update playlist',
      type: UpdatePlaylistDto,
    }),
    ApiOkResponse({
      description: 'Playlist successfully updated',
      type: CreatePlaylistServiceDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiRemovePlaylist = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Remove playlist' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the playlist',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Playlist successfully removed',
      type: CreatePlaylistServiceDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiSavePlaylist = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Save playlist' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the playlist',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Playlist successfully saved',
      type: CreatePlaylistServiceDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiBadRequestResponse({
      description: MESSAGES.FAIL.PLAYLIST_PRIVATE_OR_NO_FOUND,
    }),
  )
}

const ApiExcludePlaylist = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Exclude playlist' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the playlist',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'Playlist successfully excluded',
      type: CreatePlaylistServiceDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
    ApiBadRequestResponse({
      description: MESSAGES.FAIL.PLAYLIST_PRIVATE_OR_NO_FOUND,
    }),
  )
}

export {
  ApiCreatePlaylist,
  ApiExcludePlaylist,
  ApiFindAllPlaylists,
  ApiFindPlaylist,
  ApiFindPopularPlaylists,
  ApiRemovePlaylist,
  ApiSavePlaylist,
  ApiUpdatePlaylist,
}
