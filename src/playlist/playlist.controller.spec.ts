import { BadRequestException } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { ClientSession, Types } from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Permissions } from 'src/enum/permissions.enum'
import { MESSAGES } from 'src/shared/messages'
import {
  mockDefaultUser,
  mockUser,
  mockUserLessPlaylists,
  mockUserMorePlaylists,
  reqDefaultUser,
  reqWithoutUser,
} from 'src/user/user.fixture'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { PlaylistController } from './playlist.controller'
import {
  createPlaylistControllerDto,
  createPlaylistDto,
  playlistId,
  PlaylistNotFound,
  updatePlaylistDto,
} from './playlist.fixture'
import { Playlist, PlaylistDocument, PlaylistSchema } from './playlist.schema'
import { PlaylistService } from './playlist.service'

describe('PlaylistController', () => {
  let playlistController: PlaylistController
  let playlistService: PlaylistService
  let userService: UserService
  let authService: AuthService

  const mockPlaylist = {
    _id: new Types.ObjectId(),
    ...createPlaylistDto,
  } as unknown as PlaylistDocument

  const mockPlaylistService = {
    create: jest.fn().mockResolvedValue(mockPlaylist),
    findPopular: jest.fn().mockResolvedValue([mockPlaylist]),
    findAll: jest.fn().mockResolvedValue([mockPlaylist]),
    findOne: jest.fn().mockResolvedValue(mockPlaylist),
    update: jest.fn().mockResolvedValue(mockPlaylist),
    remove: jest.fn().mockResolvedValue(mockPlaylist),
    plusEntriesCount: jest.fn().mockResolvedValue(mockPlaylist),
    minusEntriesCount: jest.fn().mockResolvedValue(mockPlaylist),
  }

  const mockUserService = {
    addPlaylist: jest.fn().mockResolvedValue(mockUserMorePlaylists),
    removePlaylist: jest.fn().mockResolvedValue(mockUserLessPlaylists),
    findOne: jest.fn().mockResolvedValue(mockUser),
  }

  const mockSession = {
    startTransaction: jest.fn(),
    commitTransaction: jest.fn(),
    abortTransaction: jest.fn(),
    endSession: jest.fn(),
  } as unknown as ClientSession

  const mockAuthService = {
    can: jest.fn().mockReturnValue(true),
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([
          { name: Playlist.name, schema: PlaylistSchema },
          { name: User.name, schema: UserSchema },
        ]),
      ],
      controllers: [PlaylistController],
      providers: [
        { provide: PlaylistService, useValue: mockPlaylistService },
        { provide: UserService, useValue: mockUserService },
        {
          provide: getConnectionToken(),
          useValue: {
            startSession: jest
              .fn()
              .mockImplementation(
                async () =>
                  await new Promise((resolve) => resolve(mockSession)),
              ),
          },
        },
        { provide: AuthService, useValue: mockAuthService },
        JwtService,
      ],
    }).compile()

    playlistController = module.get<PlaylistController>(PlaylistController)
    playlistService = module.get<PlaylistService>(PlaylistService)
    userService = module.get<UserService>(UserService)
    authService = module.get<AuthService>(AuthService)
  })

  afterAll(async () => {
    await mongoose.connection.close()
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(playlistController).toBeDefined()
    expect(playlistService).toBeDefined()
    expect(userService).toBeDefined()
    expect(authService).toBeDefined()
  })

  describe('create', () => {
    it('Should create playlist', async () => {
      const playlist = await playlistController.create(
        createPlaylistControllerDto,
        reqDefaultUser,
      )

      if (!playlist) {
        throw new PlaylistNotFound()
      }

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_PLAYLIST,
      )
      expect(userService.findOne).toHaveBeenCalledWith(mockDefaultUser._id)
      expect(playlistService.create).toHaveBeenCalledWith(
        {
          ...createPlaylistControllerDto,
          creator: mockDefaultUser._id,
        },
        mockSession,
      )
      expect(userService.addPlaylist).toHaveBeenCalledWith(
        mockDefaultUser._id,
        playlist._id,
        mockSession,
      )
      expect(playlistService.plusEntriesCount).toHaveBeenCalledWith(
        playlist._id,
        mockSession,
      )
      expect(playlist).toEqual(mockPlaylist)
    })
  })

  describe('findPopular', () => {
    it('Should return the most popular playlists with submitted user', async () => {
      const playlists = await playlistController.findPopular(10, reqDefaultUser)

      expect(playlistService.findPopular).toHaveBeenCalledWith(
        mockDefaultUser._id,
        10,
      )
      expect(playlists).toEqual([mockPlaylist])
    })

    it('Should return the most popular playlists without submitted user', async () => {
      const playlists = await playlistController.findPopular(10, reqWithoutUser)

      expect(playlistService.findPopular).toHaveBeenCalledWith(undefined, 10)
      expect(playlists).toEqual([mockPlaylist])
    })
  })

  describe('findAll', () => {
    it('Should return all playlists with submitted user', async () => {
      const playlists = await playlistController.findAll(reqDefaultUser)

      expect(playlistService.findAll).toHaveBeenCalledWith(mockDefaultUser._id)
      expect(playlists).toEqual([mockPlaylist])
    })

    it('Should return all playlists without submitted user', async () => {
      const playlists = await playlistController.findAll(reqWithoutUser)

      expect(playlistService.findAll).toHaveBeenCalledWith(undefined)
      expect(playlists).toEqual([mockPlaylist])
    })
  })

  describe('findOne', () => {
    it('Should find playlist by playlistId with submitted user', async () => {
      const playlist = await playlistController.findOne(
        playlistId,
        reqDefaultUser,
      )

      expect(playlistService.findOne).toHaveBeenCalledWith(
        playlistId,
        mockDefaultUser._id,
      )
      expect(playlist).toEqual(mockPlaylist)
    })

    it('Should find playlist by playlistId without submitted user', async () => {
      const playlist = await playlistController.findOne(
        playlistId,
        reqWithoutUser,
      )

      expect(playlistService.findOne).toHaveBeenCalledWith(
        playlistId,
        undefined,
      )
      expect(playlist).toEqual(mockPlaylist)
    })
  })

  describe('update', () => {
    it('Should update playlist with submitted user', async () => {
      const playlist = await playlistController.update(
        playlistId,
        updatePlaylistDto,
        reqDefaultUser,
      )

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_PLAYLIST,
      )
      expect(playlistService.update).toHaveBeenCalledWith(
        playlistId,
        updatePlaylistDto,
        mockDefaultUser._id,
      )
      expect(playlist).toEqual(mockPlaylist)
    })
  })

  describe('remove', () => {
    it('Should remove playlist with submitted user', async () => {
      const playlist = await playlistController.remove(
        playlistId,
        reqDefaultUser,
      )
      if (!playlist) {
        throw new PlaylistNotFound()
      }

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_PLAYLIST,
      )
      expect(userService.findOne).toHaveBeenCalledWith(mockDefaultUser._id)
      expect(playlistService.remove).toHaveBeenCalledWith(
        playlistId,
        mockDefaultUser._id,
        mockSession,
      )
      expect(userService.removePlaylist).toHaveBeenCalledWith(
        mockDefaultUser._id,
        playlist._id,
        mockSession,
      )
      expect(playlistService.minusEntriesCount).toHaveBeenCalledWith(
        playlist._id,
        mockSession,
      )
      expect(playlist).toEqual(mockPlaylist)
    })

    it('Should return error "This playlist is private or no found"', async () => {
      jest.spyOn(playlistService, 'remove').mockImplementationOnce(() => {
        return new Promise((resolve) => resolve(null))
      })

      await expect(
        playlistController.remove(playlistId, reqDefaultUser),
      ).rejects.toEqual(
        new BadRequestException(MESSAGES.FAIL.PLAYLIST_NOT_FOUND),
      )
    })
  })

  describe('save playlist', () => {
    it('Should add playlist to user', async () => {
      const playlist = await playlistController.savePlaylist(
        playlistId,
        reqDefaultUser,
      )

      if (!playlist) {
        throw new PlaylistNotFound()
      }

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_PLAYLIST,
      )
      expect(userService.findOne).toHaveBeenCalledWith(mockDefaultUser._id)
      expect(playlistService.findOne).toHaveBeenCalledWith(
        playlistId,
        mockDefaultUser._id,
        mockSession,
      )
      expect(userService.addPlaylist).toHaveBeenCalledWith(
        mockDefaultUser._id,
        playlist._id,
        mockSession,
      )
      expect(playlistService.plusEntriesCount).toHaveBeenCalledWith(
        playlist._id,
        mockSession,
      )
      expect(playlist).toEqual(mockPlaylist)
    })

    it('Should return error "This playlist is private or no found"', async () => {
      jest.spyOn(playlistService, 'findOne').mockImplementationOnce(() => {
        return new Promise((resolve) => resolve(null))
      })

      await expect(
        playlistController.savePlaylist(playlistId, reqDefaultUser),
      ).rejects.toEqual(
        new BadRequestException(MESSAGES.FAIL.PLAYLIST_PRIVATE_OR_NO_FOUND),
      )
    })
  })

  describe('exclude playlist', () => {
    it('Should remove playlist to user', async () => {
      const playlist = await playlistController.excludePlaylist(
        playlistId,
        reqDefaultUser,
      )

      if (!playlist) {
        throw new PlaylistNotFound()
      }

      expect(authService.can).toHaveBeenCalledWith(
        mockDefaultUser,
        Permissions.MANAGE_PLAYLIST,
      )
      expect(userService.findOne).toHaveBeenCalledWith(mockDefaultUser._id)
      expect(playlistService.findOne).toHaveBeenCalledWith(
        playlistId,
        mockDefaultUser._id,
        mockSession,
      )
      expect(userService.removePlaylist).toHaveBeenCalledWith(
        mockDefaultUser._id,
        playlist._id,
        mockSession,
      )
      expect(playlistService.minusEntriesCount).toHaveBeenCalledWith(
        playlist._id,
        mockSession,
      )
      expect(playlist).toEqual(mockPlaylist)
    })

    it('Should return error "This playlist is private or no found"', async () => {
      jest.spyOn(playlistService, 'findOne').mockImplementationOnce(() => {
        return new Promise((resolve) => resolve(null))
      })

      await expect(
        playlistController.excludePlaylist(playlistId, reqDefaultUser),
      ).rejects.toEqual(
        new BadRequestException(MESSAGES.FAIL.PLAYLIST_PRIVATE_OR_NO_FOUND),
      )
    })
  })
})
