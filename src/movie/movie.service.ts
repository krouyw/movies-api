import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'
import NodeCache from 'node-cache'
import { YEARS_IS_NEW_MOVIE } from 'src/shared/data'
import { CreateMovieDto } from './dto/create-movie.dto'
import { UpdateMovieDto } from './dto/update-movie.dto'
import { Movie, MovieDocument } from './movie.schema'

export type MovieTitles = { allTitles: string[] }

@Injectable()
export class MovieService {
  private myCache = new NodeCache({ checkperiod: 600 })

  constructor(
    @InjectModel(Movie.name) private movieModel: Model<MovieDocument>,
  ) {}

  create(createMovieDto: CreateMovieDto): Promise<MovieDocument> {
    this.clearCache()
    return this.movieModel.create(createMovieDto)
  }

  async findAll(years: number): Promise<MovieDocument[] | null> {
    const isOnlyNewMovies = years === YEARS_IS_NEW_MOVIE
    const cache = this.myCache.get<MovieDocument[]>(
      isOnlyNewMovies ? 'newMovies' : 'movies',
    )
    if (cache) {
      return cache
    }

    const movies = await this.movieModel
      .find({ year: { $gte: years } })
      .populate(['genre', 'director'])

    this.myCache.set(isOnlyNewMovies ? 'newMovies' : 'movies', movies)
    return movies
  }

  async findAllTitles(): Promise<MovieTitles | null> {
    const cache = this.myCache.get<MovieTitles>('movieTitles')
    if (cache) {
      return cache
    }

    const movieTitles = await this.movieModel.aggregate<MovieTitles>([
      { $group: { _id: null, allTitles: { $addToSet: '$title' } } },
      { $project: { allTitles: 1, _id: 0 } },
    ])
    this.myCache.set('movieTitles', movieTitles[0])

    return movieTitles[0]
  }

  findOne(id: Types.ObjectId): Promise<MovieDocument | null> {
    return this.movieModel.findById(id)
  }

  update(
    id: Types.ObjectId,
    updateMovieDto: UpdateMovieDto,
  ): Promise<MovieDocument | null> {
    this.clearCache()
    return this.movieModel.findByIdAndUpdate(id, updateMovieDto, { new: true })
  }

  remove(id: Types.ObjectId): Promise<MovieDocument | null> {
    this.clearCache()
    return this.movieModel.findByIdAndDelete(id)
  }

  count(): Promise<number> {
    return this.movieModel.countDocuments()
  }

  clearCache() {
    this.myCache.take('movies')
    this.myCache.take('movieTitles')
    this.myCache.take('newMovies')
  }

  export(): Promise<MovieDocument[]> {
    return this.movieModel.aggregate([
      {
        $project: {
          director: 0,
          genre: 0,
          __v: 0,
        },
      },
    ])
  }
}
