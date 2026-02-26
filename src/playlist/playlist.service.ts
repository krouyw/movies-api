import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { ClientSession, Model, Types } from 'mongoose'
import { DEFAULT_QUANTITY_POPULAR_PLAYLISTS } from 'src/shared/data'
import { CreatePlaylistServiceDto } from './dto/create-playlist.dto'
import { UpdatePlaylistDto } from './dto/update-playlist.dto'
import { Playlist, PlaylistDocument } from './playlist.schema'
import { Visibility } from './playlist.type'

@Injectable()
export class PlaylistService {
  constructor(
    @InjectModel(Playlist.name) private playlistModel: Model<PlaylistDocument>,
  ) {}

  async create(
    createPlaylistDto: CreatePlaylistServiceDto,
    session?: ClientSession,
  ): Promise<PlaylistDocument> {
    const playlist = await this.playlistModel.create(
      [createPlaylistDto as PlaylistDocument],
      { session },
    )
    return playlist[0]
  }

  findAll(userId: Types.ObjectId): Promise<PlaylistDocument[] | null> {
    return this.playlistModel
      .find({
        $or: [{ creator: userId }, { visibility: Visibility.Public }],
      })
      .populate(['movies', 'creator'])
  }

  findPopular(
    userId: Types.ObjectId,
    quantity: number = DEFAULT_QUANTITY_POPULAR_PLAYLISTS,
  ): Promise<PlaylistDocument[] | null> {
    return this.playlistModel
      .find({
        $or: [{ creator: userId }, { visibility: Visibility.Public }],
      })
      .populate(['movies', 'creator'])
      .sort({ entriesCount: 'desc' })
      .limit(quantity)
  }

  findOne(
    id: Types.ObjectId,
    userId: Types.ObjectId,
    session?: ClientSession,
  ): Promise<PlaylistDocument | null> {
    return this.playlistModel.findOne(
      {
        _id: id,
        $or: [{ creator: userId }, { visibility: Visibility.Public }],
      },
      null,
      { session },
    )
  }

  update(
    id: Types.ObjectId,
    updatePlaylistDto: UpdatePlaylistDto,
    userId: Types.ObjectId,
  ): Promise<PlaylistDocument | null> {
    return this.playlistModel.findOneAndUpdate(
      { _id: id, creator: userId },
      updatePlaylistDto,
      { new: true },
    )
  }

  remove(
    id: Types.ObjectId,
    userId: Types.ObjectId,
    session?: ClientSession,
  ): Promise<PlaylistDocument | null> {
    return this.playlistModel.findOneAndDelete(
      { _id: id, creator: userId },
      { session },
    )
  }

  count(): Promise<number> {
    return this.playlistModel.countDocuments()
  }

  updateEntriesCount(
    id: Types.ObjectId,
    count: number,
    session?: ClientSession,
  ): Promise<PlaylistDocument | null> {
    return this.playlistModel.findByIdAndUpdate(
      id,
      { $inc: { entriesCount: count } },
      { new: true, session },
    )
  }

  plusEntriesCount(
    id: Types.ObjectId,
    session?: ClientSession,
  ): Promise<PlaylistDocument | null> {
    return this.updateEntriesCount(id, 1, session)
  }

  minusEntriesCount(
    id: Types.ObjectId,
    session?: ClientSession,
  ): Promise<PlaylistDocument | null> {
    return this.updateEntriesCount(id, -1, session)
  }
}
