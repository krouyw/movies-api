import { ConfigModule } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { Types } from 'mongoose'
import { Movie, MovieSchema } from 'src/movie/movie.schema'
import { User, UserSchema } from 'src/user/user.schema'
import {
  createAnotherPlaylistDto,
  createAnotherPrivatePlaylistDto,
  createPlaylistDto,
  PlaylistNotFound,
  updatePlaylistDto,
  userId,
} from './playlist.fixture'
import { Playlist, PlaylistSchema } from './playlist.schema'
import { PlaylistService } from './playlist.service'

describe('PlaylistService', () => {
  let service: PlaylistService
  let playlistId: Types.ObjectId
  let creatorId: Types.ObjectId

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([
          { name: Playlist.name, schema: PlaylistSchema },
          { name: Movie.name, schema: MovieSchema },
          { name: User.name, schema: UserSchema },
        ]),
      ],
      providers: [PlaylistService],
    }).compile()

    service = module.get<PlaylistService>(PlaylistService)
  })

  afterEach(async () => {
    const isExistIds = !!playlistId && !!creatorId
    if (isExistIds) {
      await service.remove(playlistId, creatorId)
    }
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(service).toBeDefined()
  })

  describe('create', () => {
    it('Should create playlist', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const { title, movies, creator, visibility } = playlist
      expect({ title, movies, creator, visibility }).toEqual(createPlaylistDto)
    })
  })

  describe('findAll', () => {
    it('Should return all public playlists and those created by the user himself', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const anotherPlaylist = await service.create(createAnotherPlaylistDto)
      const anotherPrivatePlaylist = await service.create(
        createAnotherPrivatePlaylistDto,
      )

      const playlists = await service.findAll(creatorId)
      if (!playlists) {
        throw new PlaylistNotFound()
      }
      expect(playlists.length >= 2).toBeTruthy()
      expect(
        playlists.find((item) => item._id === anotherPrivatePlaylist._id),
      ).toBeFalsy()

      await service.remove(anotherPlaylist._id, anotherPlaylist.creator)
      await service.remove(
        anotherPrivatePlaylist._id,
        anotherPrivatePlaylist.creator,
      )
    })
  })

  describe('findPopular', () => {
    it('Should return the most popular', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const anotherPlaylist = await service.create(createAnotherPlaylistDto)
      await service.plusEntriesCount(anotherPlaylist._id)
      const anotherPrivatePlaylist = await service.create(
        createAnotherPrivatePlaylistDto,
      )

      const playlists = await service.findPopular(creatorId, 2)
      if (!playlists) {
        throw new PlaylistNotFound()
      }
      expect(playlists.length === 2).toBeTruthy()
      expect(
        playlists.find((item) => item._id === anotherPrivatePlaylist._id),
      ).toBeFalsy()
      expect(
        playlists.findIndex((item) => item.entriesCount >= 1) === 0,
      ).toBeTruthy()

      await service.remove(anotherPlaylist._id, anotherPlaylist.creator)
      await service.remove(
        anotherPrivatePlaylist._id,
        anotherPrivatePlaylist.creator,
      )
    })
  })

  describe('findOne', () => {
    it('Should return one playlist created by the user himself', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const findPlaylist = await service.findOne(playlistId, creatorId)
      if (!findPlaylist) {
        throw new PlaylistNotFound()
      }

      const { title, movies, creator, visibility } = findPlaylist
      expect({ title, movies, creator, visibility }).toEqual(createPlaylistDto)
    })

    it('Should return one public playlist', async () => {
      const playlist = await service.create(createAnotherPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const findPlaylist = await service.findOne(playlistId, userId)
      if (!findPlaylist) {
        throw new PlaylistNotFound()
      }

      const { title, movies, creator, visibility } = findPlaylist
      expect({ title, movies, creator, visibility }).toEqual(
        createAnotherPlaylistDto,
      )
    })

    it('Should return null', async () => {
      const playlist = await service.create(createAnotherPrivatePlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const findPlaylist = await service.findOne(playlistId, userId)
      expect(findPlaylist).toBeNull()
    })
  })

  describe('update', () => {
    it('Should update and return playlist', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const updatePlaylist = await service.update(
        playlistId,
        updatePlaylistDto,
        creatorId,
      )
      if (!updatePlaylist) {
        throw new PlaylistNotFound()
      }

      expect(updatePlaylist.title).toEqual(updatePlaylistDto.title)
    })

    it('Should return null', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const updatePlaylist = await service.update(
        playlistId,
        updatePlaylistDto,
        userId,
      )
      expect(updatePlaylist).toBeNull()
    })
  })

  describe('remove', () => {
    it('Should remove playlist', async () => {
      const playlist = await service.create(createPlaylistDto)

      const removePlaylist = await service.remove(
        playlist._id,
        playlist.creator,
      )
      if (!removePlaylist) {
        throw new PlaylistNotFound()
      }

      const { title, movies, creator, visibility } = removePlaylist
      expect({ title, movies, creator, visibility }).toEqual(createPlaylistDto)

      const findPlaylist = await service.findOne(playlist._id, creator)
      expect(findPlaylist).toBeNull()
    })

    it('Should return null', async () => {
      const removePlaylist = await service.remove(playlistId, userId)
      expect(removePlaylist).toBeNull()
    })
  })

  describe('count', () => {
    it('Should return count all document in database', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id

      const count = await service.count()
      expect(count >= 1).toBeTruthy()
      expect(typeof count === 'number').toBeTruthy()
    })
  })

  describe('updateEntriesCount', () => {
    it('Should +1 to entriesCount on playlist', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const updatePlaylist = await service.updateEntriesCount(playlistId, 1)
      if (!updatePlaylist) {
        throw new PlaylistNotFound()
      }

      expect(updatePlaylist.entriesCount).toEqual(1)
    })

    it('Should -1 to entriesCount on playlist', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      await service.updateEntriesCount(playlistId, +2)
      const updatePlaylist = await service.updateEntriesCount(playlistId, -1)
      if (!updatePlaylist) {
        throw new PlaylistNotFound()
      }

      expect(updatePlaylist.entriesCount).toEqual(1)
    })
  })

  describe('plusEntriesCount', () => {
    it('Should +1 to entriesCount on playlist', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      const updatePlaylist = await service.plusEntriesCount(playlistId)
      if (!updatePlaylist) {
        throw new PlaylistNotFound()
      }

      expect(updatePlaylist.entriesCount).toEqual(1)
    })
  })

  describe('minusEntriesCount', () => {
    it('Should -1 to entriesCount on playlist', async () => {
      const playlist = await service.create(createPlaylistDto)
      playlistId = playlist._id
      creatorId = playlist.creator

      await service.updateEntriesCount(playlistId, 2)
      const updatePlaylist = await service.minusEntriesCount(playlistId)
      if (!updatePlaylist) {
        throw new PlaylistNotFound()
      }

      expect(updatePlaylist.entriesCount).toEqual(1)
    })
  })
})
