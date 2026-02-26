import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import { IsString } from 'class-validator'

@ApiSchema({
  name: 'CreateGenreDto',
  description: 'The CreateGenreDto schema of genre',
})
export class CreateGenreDto {
  @ApiProperty({ description: 'The title of genre', example: 'Action' })
  @IsString()
  title: string
}
