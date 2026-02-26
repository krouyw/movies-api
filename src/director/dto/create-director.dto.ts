import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import { IsDateString, IsString } from 'class-validator'

@ApiSchema({
  name: 'CreateDirectorDto',
  description: 'The CreateDirectorDto schema of director',
})
export class CreateDirectorDto {
  @ApiProperty({
    description: 'The name of director',
    example: 'Ivan Karatkevich',
  })
  @IsString()
  name: string

  @ApiProperty({
    description: 'The birthdate of director',
    example: new Date().toISOString(),
  })
  @IsDateString()
  birthdate: Date
}
