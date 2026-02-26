import { Types } from 'mongoose'
import { MESSAGES } from 'src/shared/messages'
import { CreateDirectorDto } from './dto/create-director.dto'
import { UpdateDirectorDto } from './dto/update-director.dto'

const createDirectorDto: CreateDirectorDto = {
  name: 'test',
  birthdate: new Date(),
}

const updateDirectorDto: UpdateDirectorDto = {
  name: 'update',
}

const directorId = new Types.ObjectId()

class DirectorNotFound extends Error {
  constructor(message: string = MESSAGES.FAIL.DIRECTOR_NOT_FOUND) {
    super(message)
  }
}

export { createDirectorDto, directorId, DirectorNotFound, updateDirectorDto }
