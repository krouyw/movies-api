import { ConfigModule } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { Types } from 'mongoose'
import { Playlist, PlaylistSchema } from 'src/playlist/playlist.schema'
import {
  createUserDto,
  playlistId,
  updateEmailDto,
  updateInfoDto,
  updatePasswordDto,
  updateUsernameDto,
  UserNotFound,
} from './user.fixture'
import { User, UserSchema } from './user.schema'
import { UserService } from './user.service'

describe('UserService', () => {
  let service: UserService
  let userId: Types.ObjectId

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([
          { name: User.name, schema: UserSchema },
          { name: Playlist.name, schema: PlaylistSchema },
        ]),
      ],
      providers: [UserService],
    }).compile()

    service = module.get<UserService>(UserService)
  })

  afterEach(async () => {
    if (userId) {
      await service.remove(userId)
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
    it('Should create user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const { email, username, password } = user
      expect({ email, username, password }).toEqual(createUserDto)
    })
  })

  describe('findAll', () => {
    it('Should return all users', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const users = await service.findAll()
      expect(users).toBeDefined()
    })
  })

  describe('findOne', () => {
    it('Should return one user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const findUser = await service.findOne(userId)
      if (!findUser) {
        throw new UserNotFound()
      }

      const { email, username, password } = findUser
      expect({ email, username, password }).toEqual(createUserDto)
    })
  })

  describe('findByEmailPassword', () => {
    it('Should find by id user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const findUser = await service.findByEmailPassword(
        user.email,
        user.password,
      )
      if (!findUser) {
        throw new UserNotFound()
      }

      const { email, username, password } = findUser
      expect({ email, username, password }).toEqual(createUserDto)
    })
  })

  describe('findByEmail', () => {
    it('Should return one user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const findUser = await service.findByEmail(user.email)
      if (!findUser) {
        throw new UserNotFound()
      }

      const { email, username, password } = findUser
      expect({ email, username, password }).toEqual(createUserDto)
    })
  })

  describe('update info', () => {
    it('Should update info user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const updateUser = await service.updateInfo(userId, updateInfoDto)
      if (!updateUser) {
        throw new UserNotFound()
      }

      const { email, username, password } = updateUser
      expect({ email, username, password }).toEqual(updateInfoDto)
    })
  })

  describe('update username', () => {
    it('Should update username user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const updateUser = await service.updateUsername(userId, updateUsernameDto)
      if (!updateUser) {
        throw new UserNotFound()
      }

      expect(updateUser.username).toEqual(updateUsernameDto.username)
    })
  })

  describe('update password', () => {
    it('Should update password user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const updateUser = await service.updatePassword(userId, updatePasswordDto)
      if (!updateUser) {
        throw new UserNotFound()
      }

      expect(updateUser.password).toEqual(updatePasswordDto.password)
    })
  })

  describe('update email', () => {
    it('Should update email user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const updateUser = await service.updateEmail(userId, updateEmailDto)
      if (!updateUser) {
        throw new UserNotFound()
      }

      expect(updateUser.email).toEqual(updateEmailDto.email)
    })
  })

  describe('remove', () => {
    it('Should remove user', async () => {
      const user = await service.create(createUserDto)

      const removeUser = await service.remove(user._id)
      if (!removeUser) {
        throw new UserNotFound()
      }

      const { email, username, password } = removeUser
      expect({ email, username, password }).toEqual(createUserDto)

      const findUser = await service.findOne(user._id)
      expect(findUser).toBeNull()
    })
  })

  describe('addPlaylist', () => {
    it('Should add playlist to user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const updateUser = await service.addPlaylist(userId, playlistId)
      if (!updateUser) {
        throw new UserNotFound()
      }

      const { playlist } = updateUser
      expect(playlist).toEqual([playlistId])
    })
  })

  describe('removePlaylist', () => {
    it('Should remove playlist to user', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      await service.addPlaylist(userId, playlistId)

      const updateUser = await service.removePlaylist(userId, playlistId)
      if (!updateUser) {
        throw new UserNotFound()
      }

      const { playlist } = updateUser
      expect(playlist).toEqual([])
    })
  })

  describe('count', () => {
    it('Should return count all document in database', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const count = await service.count()
      expect(count >= 1).toBeTruthy()
      expect(typeof count === 'number').toBeTruthy()
    })
  })

  describe('export', () => {
    it('Should return all users for export', async () => {
      const user = await service.create(createUserDto)
      userId = user._id

      const users = await service.export()
      expect(users).toBeDefined()
    })
  })
})
