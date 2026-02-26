import { ConfigModule } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { Types } from 'mongoose'
import { createGenreDto, GenreNotFound, updateGenreDto } from './genre.fixture'
import { Genre, GenreSchema } from './genre.schema'
import { GenreService } from './genre.service'

describe('GenreService', () => {
  let service: GenreService
  let genreId: Types.ObjectId

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([{ name: Genre.name, schema: GenreSchema }]),
      ],
      providers: [GenreService],
    }).compile()

    service = module.get<GenreService>(GenreService)
  })

  afterEach(async () => {
    if (genreId) {
      await service.remove(genreId)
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
    it('Should create genre', async () => {
      const genre = await service.create(createGenreDto)
      genreId = genre._id

      const { title } = genre
      expect({ title }).toEqual(createGenreDto)
    })
  })

  describe('findAll', () => {
    it('Should return all genres', async () => {
      const genre = await service.create(createGenreDto)
      genreId = genre._id

      const genres = await service.findAll()
      expect(genres).toBeDefined()
    })
  })

  describe('findOne', () => {
    it('Should return one genre', async () => {
      const genre = await service.create(createGenreDto)
      genreId = genre._id

      const findGenre = await service.findOne(genreId)
      if (!findGenre) {
        throw new GenreNotFound()
      }

      const { title } = findGenre
      expect({ title }).toEqual(createGenreDto)
    })
  })

  describe('update', () => {
    it('Should update and return genre', async () => {
      const genre = await service.create(createGenreDto)
      genreId = genre._id

      const updateGenre = await service.update(genreId, updateGenreDto)
      if (!updateGenre) {
        throw new GenreNotFound()
      }

      expect(updateGenre.title).toEqual(updateGenreDto.title)
    })
  })

  describe('remove', () => {
    it('Should remove genre', async () => {
      const genre = await service.create(createGenreDto)

      const removeGenre = await service.remove(genre._id)
      if (!removeGenre) {
        throw new GenreNotFound()
      }

      const { title } = removeGenre
      expect({ title }).toEqual(createGenreDto)

      const findGenre = await service.findOne(genre._id)
      expect(findGenre).toBeNull()
    })
  })
})
