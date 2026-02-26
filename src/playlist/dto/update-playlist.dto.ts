import { PartialType } from '@nestjs/mapped-types'
import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import {
  ArrayUnique,
  IsArray,
  IsEnum,
  IsMongoId,
  IsString,
} from 'class-validator'
import { Types } from 'mongoose'
import { Visibility } from '../playlist.type'
import { CreatePlaylistControllerDto } from './create-playlist.dto'

@ApiSchema({
  name: 'UpdatePlaylistDto',
  description: 'The UpdatePlaylistDto schema of playlist',
})
export class UpdatePlaylistDto extends PartialType(
  CreatePlaylistControllerDto,
) {
  @ApiProperty({
    description: 'The title of playlist',
    example: 'The most relax movies',
  })
  @IsString()
  title?: string

  @ApiProperty({
    description: 'The movies of playlist',
    uniqueItems: true,
    isArray: true,
    type: String,
    example: ['67a0b9ff1f3397ea89b14131'],
  })
  @IsArray()
  @ArrayUnique()
  @IsMongoId({ each: true })
  movies?: Types.ObjectId[]

  @ApiProperty({
    description: 'The visibility of playlist',
    enum: Visibility,
    default: Visibility.Private,
    example: Visibility.Public,
  })
  @IsEnum(Visibility)
  visibility?: Visibility
}
