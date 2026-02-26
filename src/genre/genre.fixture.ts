import { Types } from 'mongoose'
import { MESSAGES } from 'src/shared/messages'
import { CreateGenreDto } from './dto/create-genre.dto'
import { UpdateGenreDto } from './dto/update-genre.dto'

const createGenreDto: CreateGenreDto = {
  title: 'Test',
}

const updateGenreDto: UpdateGenreDto = {
  title: 'Update',
}

const genreId = new Types.ObjectId()

class GenreNotFound extends Error {
  constructor(message: string = MESSAGES.FAIL.GENRE_NOT_FOUND) {
    super(message)
  }
}

export { createGenreDto, genreId, GenreNotFound, updateGenreDto }
