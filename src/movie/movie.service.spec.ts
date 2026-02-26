import { ConfigModule } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { Test, TestingModule } from '@nestjs/testing'
import mongoose, { Types } from 'mongoose'
import { Director, DirectorSchema } from 'src/director/director.schema'
import { Genre, GenreSchema } from 'src/genre/genre.schema'
import { DATE_FIRST_MOVIE, YEARS_IS_NEW_MOVIE } from 'src/shared/data'
import { createMovieDto, MovieNotFound, updateMovieDto } from './movie.fixture'
import { Movie, MovieSchema } from './movie.schema'
import { MovieService } from './movie.service'

describe('MovieService', () => {
  let service: MovieService
  let movieId: Types.ObjectId

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
        MongooseModule.forFeature([
          { name: Movie.name, schema: MovieSchema },
          { name: Genre.name, schema: GenreSchema },
          { name: Director.name, schema: DirectorSchema },
        ]),
      ],
      providers: [MovieService],
    }).compile()

    service = module.get<MovieService>(MovieService)
  })

  afterEach(async () => {
    if (movieId) {
      await service.remove(movieId)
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
    it('Should create movie', async () => {
      const movie = await service.create(createMovieDto)
      movieId = movie._id

      const { title, year, duration, genre, director } = movie
      expect({ title, year, duration, genre, director }).toEqual(createMovieDto)
    })
  })

  describe('findAll', () => {
    it('Should return new movies', async () => {
      const movie = await service.create(createMovieDto)
      movieId = movie._id

      const movies = await service.findAll(YEARS_IS_NEW_MOVIE)
      expect(movies).toBeDefined()
    })

    it('Should return all movies', async () => {
      const movie = await service.create(createMovieDto)
      movieId = movie._id

      const movies = await service.findAll(DATE_FIRST_MOVIE)
      expect(movies).toBeDefined()
    })
  })

  describe('findAllTitles', () => {
    it('Should return all titles movies', async () => {
      const movie = await service.create(createMovieDto)
      movieId = movie._id

      const titles = await service.findAllTitles()
      expect(titles?.allTitles.includes(createMovieDto.title)).toBeTruthy()
    })
  })

  describe('findOne', () => {
    it('Should return one movie', async () => {
      const movie = await service.create(createMovieDto)
      movieId = movie._id

      const findMovie = await service.findOne(movieId)
      if (!findMovie) {
        throw new MovieNotFound()
      }

      const { title, year, duration, genre, director } = findMovie
      expect({ title, year, duration, genre, director }).toEqual(createMovieDto)
    })
  })

  describe('update', () => {
    it('Should update and return movie', async () => {
      const movie = await service.create(createMovieDto)
      movieId = movie._id

      const updateMovie = await service.update(movieId, updateMovieDto)
      if (!updateMovie) {
        throw new MovieNotFound()
      }

      expect(updateMovie.title).toEqual(updateMovieDto.title)
    })
  })

  describe('remove', () => {
    it('Should remove movie', async () => {
      const movie = await service.create(createMovieDto)

      const removeMovie = await service.remove(movie._id)
      if (!removeMovie) {
        throw new MovieNotFound()
      }

      const { title, year, duration, genre, director } = removeMovie
      expect({ title, year, duration, genre, director }).toEqual(createMovieDto)

      const findMovie = await service.findOne(movie._id)
      expect(findMovie).toBeNull()
    })
  })

  describe('count', () => {
    it('Should return count all document in database', async () => {
      const movie = await service.create(createMovieDto)
      movieId = movie._id

      const count = await service.count()
      expect(count >= 1).toBeTruthy()
      expect(typeof count === 'number').toBeTruthy()
    })
  })

  describe('clearCache', () => {
    it('Should clear cache', () => {
      const result = service.clearCache()
      expect(result).toBeUndefined()
    })
  })

  describe('export', () => {
    it('Should return all movies for export', async () => {
      const movie = await service.create(createMovieDto)
      movieId = movie._id

      const movies = await service.export()
      expect(movies).toBeDefined()
    })
  })
})
