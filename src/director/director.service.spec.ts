import { ConfigModule } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { Types } from 'mongoose'
import {
  createDirectorDto,
  DirectorNotFound,
  updateDirectorDto,
} from './director.fixture'
import { Director, DirectorSchema } from './director.schema'
import { DirectorService } from './director.service'

describe('DirectorService', () => {
  let service: DirectorService
  let directorId: Types.ObjectId

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([
          { name: Director.name, schema: DirectorSchema },
        ]),
      ],
      providers: [DirectorService],
    }).compile()

    service = module.get<DirectorService>(DirectorService)
  })

  afterEach(async () => {
    if (directorId) {
      await service.remove(directorId)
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
    it('Should create director', async () => {
      const director = await service.create(createDirectorDto)
      directorId = director._id

      const { name, birthdate } = director
      expect({ name, birthdate }).toEqual(createDirectorDto)
    })
  })

  describe('findAll', () => {
    it('Should return all directors', async () => {
      const director = await service.create(createDirectorDto)
      directorId = director._id

      const directors = await service.findAll()
      expect(directors).toBeDefined()
    })
  })

  describe('findOne', () => {
    it('Should return one director', async () => {
      const director = await service.create(createDirectorDto)
      directorId = director._id

      const findDirector = await service.findOne(directorId)
      if (!findDirector) {
        throw new DirectorNotFound()
      }

      const { name, birthdate } = findDirector
      expect({ name, birthdate }).toEqual(createDirectorDto)
    })
  })

  describe('update', () => {
    it('Should update and return director', async () => {
      const director = await service.create(createDirectorDto)
      directorId = director._id

      const updateDirector = await service.update(directorId, updateDirectorDto)
      if (!updateDirector) {
        throw new DirectorNotFound()
      }

      expect(updateDirector.name).toEqual(updateDirectorDto.name)
    })
  })

  describe('remove', () => {
    it('Should remove director', async () => {
      const director = await service.create(createDirectorDto)

      const removeDirector = await service.remove(director._id)
      if (!removeDirector) {
        throw new DirectorNotFound()
      }

      const { name, birthdate } = removeDirector
      expect({ name, birthdate }).toEqual(createDirectorDto)

      const findDirector = await service.findOne(director._id)
      expect(findDirector).toBeNull()
    })
  })
})
