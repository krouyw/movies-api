import { PartialType } from '@nestjs/mapped-types'
import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import { IsDateString, IsString } from 'class-validator'
import { CreateDirectorDto } from './create-director.dto'

@ApiSchema({
  name: 'UpdateDirectorDto',
  description: 'The UpdateDirectorDto schema of director',
})
export class UpdateDirectorDto extends PartialType(CreateDirectorDto) {
  @ApiProperty({
    description: 'The name of director',
    example: 'Ivan Karatkevich',
  })
  @IsString()
  name?: string

  @ApiProperty({
    description: 'The birthdate of director',
    example: new Date().toISOString(),
  })
  @IsDateString()
  birthdate?: Date
}
