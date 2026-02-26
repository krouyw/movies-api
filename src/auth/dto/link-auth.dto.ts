import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import { IsEmail } from 'class-validator'

@ApiSchema({
  name: 'LinkAuthDto',
  description: 'The schema for link auth',
})
export class LinkAuthDto {
  @ApiProperty({
    description: 'The email of user',
    example: 'example@email.com',
  })
  @IsEmail()
  email: string
}
