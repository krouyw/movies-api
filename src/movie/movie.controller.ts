import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
} from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { Types } from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Public } from 'src/decorators/public.decorator'
import { Permissions } from 'src/enum/permissions.enum'
import { DATE_FIRST_MOVIE, YEARS_IS_NEW_MOVIE } from 'src/shared/data'
import { MESSAGES } from 'src/shared/messages'
import { ReqUser } from 'src/user/user.type'
import { CreateMovieDto } from './dto/create-movie.dto'
import { UpdateMovieDto } from './dto/update-movie.dto'
import {
  ApiCreateMovie,
  ApiFindAllMovies,
  ApiFindMovie,
  ApiRemoveMovie,
  ApiUpdateMovie,
} from './movie.api.decorator'
import { MovieDocument } from './movie.schema'
import { MovieService, MovieTitles } from './movie.service'

@ApiTags('Movie')
@Controller('movie')
export class MovieController {
  constructor(
    private readonly movieService: MovieService,
    private readonly authService: AuthService,
  ) {}

  @Post()
  @ApiCreateMovie()
  create(
    @Body() createMovieDto: CreateMovieDto,
    @Req() req: ReqUser,
  ): Promise<MovieDocument> {
    try {
      this.authService.can(req.user, Permissions.MANAGE_MOVIE)
      return this.movieService.create(createMovieDto)
    } catch (error) {
      throw new BadRequestException(MESSAGES.FAIL.MOVIE_ALREADY_EXIST)
    }
  }

  @Get()
  @Public()
  @ApiFindAllMovies()
  findAll(
    @Query('only_new') onlyNew: string,
    @Req() req: ReqUser,
  ): Promise<MovieDocument[] | MovieTitles | null> {
    if (!req.user) {
      return this.movieService.findAllTitles()
    }

    const years = onlyNew === 'true' ? YEARS_IS_NEW_MOVIE : DATE_FIRST_MOVIE
    return this.movieService.findAll(years)
  }

  @Get(':id')
  @Public()
  @ApiFindMovie()
  findOne(@Param('id') id: Types.ObjectId): Promise<MovieDocument | null> {
    return this.movieService.findOne(id)
  }

  @Patch(':id')
  @ApiUpdateMovie()
  update(
    @Param('id') id: Types.ObjectId,
    @Body() updateMovieDto: UpdateMovieDto,
    @Req() req: ReqUser,
  ): Promise<MovieDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_MOVIE)
    return this.movieService.update(id, updateMovieDto)
  }

  @Delete(':id')
  @ApiRemoveMovie()
  remove(
    @Param('id') id: Types.ObjectId,
    @Req() req: ReqUser,
  ): Promise<MovieDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_MOVIE)
    return this.movieService.remove(id)
  }
}
