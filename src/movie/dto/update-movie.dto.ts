import { PartialType } from '@nestjs/mapped-types'
import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import {
  ArrayUnique,
  IsArray,
  IsMongoId,
  IsNumber,
  IsString,
} from 'class-validator'
import { Types } from 'mongoose'
import { CreateMovieDto } from './create-movie.dto'

@ApiSchema({
  name: 'UpdateMovieDto',
  description: 'The UpdateMovieDto schema of movie',
})
export class UpdateMovieDto extends PartialType(CreateMovieDto) {
  @ApiProperty({ description: 'The title of movie', example: 'Fast Five' })
  @IsString()
  title?: string

  @ApiProperty({ description: 'The year release of movie', example: 2011 })
  @IsNumber()
  year?: number

  @ApiProperty({ description: 'The duration of movie', example: 140 })
  @IsNumber()
  duration?: number

  @ApiProperty({
    description: 'The genres of movie',
    isArray: true,
    uniqueItems: true,
    type: String,
    example: ['67a0b9ff1f3397ea89b14131'],
  })
  @IsArray()
  @ArrayUnique()
  @IsMongoId({ each: true })
  genre?: Types.ObjectId[]

  @ApiProperty({
    description: 'The directors of movie',
    isArray: true,
    uniqueItems: true,
    type: String,
    example: ['67a0b9ff1f3397ea89b14131'],
  })
  @IsArray()
  @ArrayUnique()
  @IsMongoId({ each: true })
  director?: Types.ObjectId[]
}
