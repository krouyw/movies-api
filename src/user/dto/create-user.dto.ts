import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import { IsEmail, IsString } from 'class-validator'

@ApiSchema({
  name: 'CreateUserDto',
  description: 'The CreateUserDto schema of user',
})
export class CreateUserDto {
  @ApiProperty({
    description: 'The email address of user',
    example: 'cat@email.com',
  })
  @IsEmail()
  email: string

  @ApiProperty({ description: 'The username of user', example: 'Cat' })
  @IsString()
  username: string

  @ApiProperty({ description: 'The password of user', example: '3Ca.T6' })
  @IsString()
  password: string
}
