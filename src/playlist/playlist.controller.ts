import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
} from '@nestjs/common'
import { InjectConnection } from '@nestjs/mongoose'
import { ApiTags } from '@nestjs/swagger'
import { Connection, Types } from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Public } from 'src/decorators/public.decorator'
import { Permissions } from 'src/enum/permissions.enum'
import { MESSAGES } from 'src/shared/messages'
import { UserService } from 'src/user/user.service'
import { ReqUser } from 'src/user/user.type'
import { CreatePlaylistControllerDto } from './dto/create-playlist.dto'
import { UpdatePlaylistDto } from './dto/update-playlist.dto'
import {
  ApiCreatePlaylist,
  ApiExcludePlaylist,
  ApiFindAllPlaylists,
  ApiFindPlaylist,
  ApiFindPopularPlaylists,
  ApiRemovePlaylist,
  ApiSavePlaylist,
  ApiUpdatePlaylist,
} from './playlist.api.decorator'
import { PlaylistDocument } from './playlist.schema'
import { PlaylistService } from './playlist.service'

@ApiTags('Playlist')
@Controller('playlist')
export class PlaylistController {
  constructor(
    @InjectConnection() private connection: Connection,
    private readonly playlistService: PlaylistService,
    private readonly userService: UserService,
    private readonly authService: AuthService,
  ) {}

  @Post()
  @ApiCreatePlaylist()
  async create(
    @Body() createPlaylistDto: CreatePlaylistControllerDto,
    @Req() req: ReqUser,
  ): Promise<PlaylistDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_PLAYLIST)
    const userId = req.user._id

    const session = await this.connection.startSession()
    session.startTransaction()
    try {
      const userNotChanged = await this.userService.findOne(userId)

      const playlist = await this.playlistService.create(
        {
          ...createPlaylistDto,
          creator: userId,
        },
        session,
      )

      const playlistId = playlist._id
      const user = await this.userService.addPlaylist(
        userId,
        playlistId,
        session,
      )

      const isAddedPlaylist =
        userNotChanged!.playlist.length < user!.playlist.length
      if (!isAddedPlaylist) {
        return playlist
      }

      const result = this.playlistService.plusEntriesCount(playlistId, session)
      await session.commitTransaction()
      return result
    } catch (error) {
      await session.abortTransaction()
      throw error
    }
  }

  @Get('popular')
  @Public()
  @ApiFindPopularPlaylists()
  findPopular(
    @Query('quantity') quantity: number,
    @Req() req: ReqUser,
  ): Promise<PlaylistDocument[] | null> {
    const userId = req.user?._id
    return this.playlistService.findPopular(userId, quantity)
  }

  @Get()
  @Public()
  @ApiFindAllPlaylists()
  findAll(@Req() req: ReqUser): Promise<PlaylistDocument[] | null> {
    const userId = req.user?._id
    return this.playlistService.findAll(userId)
  }

  @Get(':id')
  @Public()
  @ApiFindPlaylist()
  findOne(
    @Param('id') id: Types.ObjectId,
    @Req() req: ReqUser,
  ): Promise<PlaylistDocument | null> {
    const userId = req.user?._id
    return this.playlistService.findOne(id, userId)
  }

  @Patch(':id')
  @ApiUpdatePlaylist()
  update(
    @Param('id') id: Types.ObjectId,
    @Body() updatePlaylistDto: UpdatePlaylistDto,
    @Req() req: ReqUser,
  ): Promise<PlaylistDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_PLAYLIST)
    const userId = req.user._id
    return this.playlistService.update(id, updatePlaylistDto, userId)
  }

  @Delete(':id')
  @ApiRemovePlaylist()
  async remove(
    @Param('id') id: Types.ObjectId,
    @Req() req: ReqUser,
  ): Promise<PlaylistDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_PLAYLIST)
    const userId = req.user._id

    const session = await this.connection.startSession()
    session.startTransaction()
    try {
      const userNotChanged = await this.userService.findOne(userId)

      const playlist = await this.playlistService.remove(id, userId, session)
      if (!playlist) {
        throw new BadRequestException(MESSAGES.FAIL.PLAYLIST_NOT_FOUND)
      }

      const playlistId = playlist._id
      const user = await this.userService.removePlaylist(
        userId,
        playlistId,
        session,
      )
      const isRemovedPlaylist =
        userNotChanged!.playlist.length > user!.playlist.length
      if (!isRemovedPlaylist) {
        return playlist
      }

      const result = await this.playlistService.minusEntriesCount(
        playlistId,
        session,
      )

      await session.commitTransaction()
      return result
    } catch (error) {
      await session.abortTransaction()
      throw error
    }
  }

  @Post(':id/save')
  @ApiSavePlaylist()
  async savePlaylist(
    @Param('id') playlistId: Types.ObjectId,
    @Req() req: ReqUser,
  ): Promise<PlaylistDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_PLAYLIST)
    const userId = req.user._id

    const session = await this.connection.startSession()
    session.startTransaction()
    try {
      const userNotChanged = await this.userService.findOne(userId)

      const playlist = await this.playlistService.findOne(
        playlistId,
        userId,
        session,
      )
      if (!playlist) {
        throw new BadRequestException(
          MESSAGES.FAIL.PLAYLIST_PRIVATE_OR_NO_FOUND,
        )
      }

      const findPlaylistId = playlist._id
      const user = await this.userService.addPlaylist(
        userId,
        findPlaylistId,
        session,
      )
      const isAddedPlaylist =
        userNotChanged!.playlist.length < user!.playlist.length
      if (!isAddedPlaylist) {
        return playlist
      }

      const result = await this.playlistService.plusEntriesCount(
        findPlaylistId,
        session,
      )

      await session.commitTransaction()
      return result
    } catch (error) {
      await session.abortTransaction()
      throw error
    }
  }

  @Delete(':id/exclude')
  @ApiExcludePlaylist()
  async excludePlaylist(
    @Param('id') playlistId: Types.ObjectId,
    @Req() req: ReqUser,
  ): Promise<PlaylistDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_PLAYLIST)
    const userId = req.user._id

    const session = await this.connection.startSession()
    session.startTransaction()
    try {
      const userNotChanged = await this.userService.findOne(userId)

      const playlist = await this.playlistService.findOne(
        playlistId,
        userId,
        session,
      )
      if (!playlist) {
        throw new BadRequestException(
          MESSAGES.FAIL.PLAYLIST_PRIVATE_OR_NO_FOUND,
        )
      }

      const findPlaylistId = playlist._id
      const user = await this.userService.removePlaylist(
        userId,
        findPlaylistId,
        session,
      )
      const isRemovedPlaylist =
        userNotChanged!.playlist.length > user!.playlist.length
      if (!isRemovedPlaylist) {
        return playlist
      }

      const result = this.playlistService.minusEntriesCount(
        findPlaylistId,
        session,
      )

      await session.commitTransaction()
      return result
    } catch (error) {
      await session.abortTransaction()
      throw error
    }
  }
}
