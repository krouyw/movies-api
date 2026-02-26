import {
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
import { Permissions } from 'src/enum/permissions.enum'
import { ReqUser } from 'src/user/user.type'
import {
  ApiCreateDirector,
  ApiFindAllDirectors,
  ApiFindDirector,
  ApiRemoveDirector,
  ApiUpdateDirector,
} from './director.api.decorator'
import { DirectorDocument } from './director.schema'
import { DirectorService } from './director.service'
import { CreateDirectorDto } from './dto/create-director.dto'
import { UpdateDirectorDto } from './dto/update-director.dto'

@ApiTags('Director')
@Controller('director')
export class DirectorController {
  constructor(
    private readonly directorService: DirectorService,
    private readonly authService: AuthService,
  ) {}

  @Post()
  @ApiCreateDirector()
  create(
    @Body() createDirectorDto: CreateDirectorDto,
    @Req() req: ReqUser,
  ): Promise<DirectorDocument> {
    this.authService.can(req.user, Permissions.MANAGE_DIRECTOR)
    return this.directorService.create(createDirectorDto)
  }

  @Get()
  @ApiFindAllDirectors()
  findAll(@Req() req: ReqUser): Promise<Array<DirectorDocument> | null> {
    this.authService.can(req.user, Permissions.VIEW_DIRECTOR)
    return this.directorService.findAll()
  }

  @Get(':id')
  @ApiFindDirector()
  findOne(
    @Param('id') id: Types.ObjectId,
    @Req() req: ReqUser,
  ): Promise<DirectorDocument | null> {
    this.authService.can(req.user, Permissions.VIEW_DIRECTOR)
    return this.directorService.findOne(id)
  }

  @Patch(':id')
  @ApiUpdateDirector()
  update(
    @Param('id') id: Types.ObjectId,
    @Body() updateDirectorDto: UpdateDirectorDto,
    @Req() req: ReqUser,
  ): Promise<DirectorDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_DIRECTOR)
    return this.directorService.update(id, updateDirectorDto)
  }

  @Delete(':id')
  @ApiRemoveDirector()
  remove(
    @Param('id') id: Types.ObjectId,
    @Req() req: ReqUser,
  ): Promise<DirectorDocument | null> {
    this.authService.can(req.user, Permissions.MANAGE_DIRECTOR)
    return this.directorService.remove(id)
  }
}
