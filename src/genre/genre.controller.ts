import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
} from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { Types } from 'mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Public } from 'src/decorators/public.decorator'
import { Permissions } from 'src/enum/permissions.enum'
import { MESSAGES } from 'src/shared/messages'
import { ReqUser } from 'src/user/user.type'
import { CreateGenreDto } from './dto/create-genre.dto'
import { UpdateGenreDto } from './dto/update-genre.dto'
import {
  ApiCreateGenre,
  ApiFindAllGenres,
  ApiFindGenre,
  ApiRemoveGenre,
  ApiUpdateGenre,
} from './genre.api.decorator'
import { GenreDocument } from './genre.schema'
import { GenreService } from './genre.service'

@ApiTags('Genre')
@Controller('genre')
export class GenreController {
  constructor(
    private readonly genreService: GenreService,
    private readonly authService: AuthService,
  ) {}

  @Post()
  @ApiCreateGenre()
  create(
    @Body() createGenreDto: CreateGenreDto,
    @Req() req: ReqUser,
  ): Promise<GenreDocument> {
    this.authService.can(req.user, Permissions.MANAGE_GENRE)
    try {
      return this.genreService.create(createGenreDto)
    } catch (error) {
      throw new BadRequestException(MESSAGES.FAIL.GENRE_ALREADY_EXIST)
    }
  }

  @Get()
  @Public()
  @ApiFindAllGenres()
  findAll(): Promise<GenreDocument[] | null> {
    return this.genreService.findAll()
  }

  @Get(':id')
  @Public()
  @ApiFindGenre()
  findOne(@Param('id') id: Types.ObjectId): Promise<GenreDocument | null> {
    return this.genreService.findOne(id)
  }

  @Patch(':id')
  @ApiUpdateGenre()
  update(
    @Param('id') id: Types.ObjectId,
    @Body() updateGenreDto: UpdateGenreDto,
    @Req() req: ReqUser,
  ): Promise<GenreDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_GENRE)
    return this.genreService.update(id, updateGenreDto)
  }

  @Delete(':id')
  @ApiRemoveGenre()
  remove(
    @Param('id') id: Types.ObjectId,
    @Req() req: ReqUser,
  ): Promise<GenreDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_GENRE)
    return this.genreService.remove(id)
  }
}
