import { PartialType } from '@nestjs/mapped-types'
import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import { IsString } from 'class-validator'
import { CreateGenreDto } from './create-genre.dto'

@ApiSchema({
  name: 'UpdateGenreDto',
  description: 'The UpdateGenreDto schema of genre',
})
export class UpdateGenreDto extends PartialType(CreateGenreDto) {
  @ApiProperty({ description: 'The title of genre', example: 'Action' })
  @IsString()
  title: string
}
