import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'
import { CreateGenreDto } from './dto/create-genre.dto'
import { UpdateGenreDto } from './dto/update-genre.dto'
import { Genre, GenreDocument } from './genre.schema'

@Injectable()
export class GenreService {
  constructor(
    @InjectModel(Genre.name) private genreModel: Model<GenreDocument>,
  ) {}

  create(createGenreDto: CreateGenreDto): Promise<GenreDocument> {
    return this.genreModel.create(createGenreDto)
  }

  findAll(): Promise<GenreDocument[] | null> {
    return this.genreModel.find()
  }

  findOne(id: Types.ObjectId): Promise<GenreDocument | null> {
    return this.genreModel.findById(id)
  }

  update(
    id: Types.ObjectId,
    updateGenreDto: UpdateGenreDto,
  ): Promise<GenreDocument | null> {
    return this.genreModel.findByIdAndUpdate(id, updateGenreDto, { new: true })
  }

  remove(id: Types.ObjectId): Promise<GenreDocument | null> {
    return this.genreModel.findByIdAndDelete(id)
  }
}
