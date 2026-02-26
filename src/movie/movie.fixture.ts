import { Types } from 'mongoose'
import { MESSAGES } from 'src/shared/messages'
import { CreateMovieDto } from './dto/create-movie.dto'
import { UpdateMovieDto } from './dto/update-movie.dto'
import { MovieDocument } from './movie.schema'
import { MovieTitles } from './movie.service'

const createMovieDto: CreateMovieDto = {
  title: 'Test',
  year: 2000,
  duration: 200,
  genre: [new Types.ObjectId()],
  director: [new Types.ObjectId()],
}

const updateMovieDto: UpdateMovieDto = {
  title: 'Update',
}

const movieId = new Types.ObjectId()

const moviesTitles: MovieTitles = { allTitles: ['Movie', 'Movie1'] }

class MovieNotFound extends Error {
  constructor(message: string = MESSAGES.FAIL.MOVIE_NOT_FOUND) {
    super(message)
  }
}

const successfulQueryOnlyNewMovies = 'true'
const unsuccessfulQueryOnlyNewMovies = 'false'

const mockMovie = {
  _id: new Types.ObjectId(),
  ...createMovieDto,
} as unknown as MovieDocument

export {
  createMovieDto,
  mockMovie,
  movieId,
  MovieNotFound,
  moviesTitles,
  successfulQueryOnlyNewMovies,
  unsuccessfulQueryOnlyNewMovies,
  updateMovieDto,
}
