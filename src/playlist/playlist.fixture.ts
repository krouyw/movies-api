import { Types } from 'mongoose'
import { MESSAGES } from 'src/shared/messages'
import {
  CreatePlaylistControllerDto,
  CreatePlaylistServiceDto,
} from './dto/create-playlist.dto'
import { UpdatePlaylistDto } from './dto/update-playlist.dto'
import { Visibility } from './playlist.type'

const createPlaylistDto: CreatePlaylistServiceDto = {
  title: 'Test',
  movies: [new Types.ObjectId()],
  creator: new Types.ObjectId(),
  visibility: Visibility.Public,
}

const createPlaylistControllerDto: CreatePlaylistControllerDto = {
  title: 'Test',
  movies: [new Types.ObjectId()],
  visibility: Visibility.Public,
}

const createAnotherPlaylistDto: CreatePlaylistServiceDto = {
  title: 'Test',
  movies: [new Types.ObjectId()],
  creator: new Types.ObjectId(),
  visibility: Visibility.Public,
}

const createAnotherPrivatePlaylistDto: CreatePlaylistServiceDto = {
  title: 'Test',
  movies: [new Types.ObjectId()],
  creator: new Types.ObjectId(),
  visibility: Visibility.Private,
}

const updatePlaylistDto: UpdatePlaylistDto = {
  title: 'Update',
}

const playlistId = new Types.ObjectId()
const userId = new Types.ObjectId()

class PlaylistNotFound extends Error {
  constructor(message: string = MESSAGES.FAIL.PLAYLIST_NOT_FOUND) {
    super(message)
  }
}

export {
  createAnotherPlaylistDto,
  createAnotherPrivatePlaylistDto,
  createPlaylistControllerDto,
  createPlaylistDto,
  playlistId,
  PlaylistNotFound,
  updatePlaylistDto,
  userId,
}
