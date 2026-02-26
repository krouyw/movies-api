import { PartialType } from '@nestjs/mapped-types'
import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import { IsEmail, IsString } from 'class-validator'
import { CreateUserDto } from './create-user.dto'

@ApiSchema({
  name: 'UpdateInfoDto',
  description: 'The UpdateInfoDto schema of user',
})
export class UpdateInfoDto extends PartialType(CreateUserDto) {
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

@ApiSchema({
  name: 'UpdateEmailDto',
  description: 'The UpdateEmailDto schema of user',
})
export class UpdateEmailDto extends PartialType(CreateUserDto) {
  @ApiProperty({
    description: 'The email address of user',
    example: 'cat@email.com',
  })
  @IsEmail()
  email: string
}

@ApiSchema({
  name: 'UpdateUsernameDto',
  description: 'The UpdateUsernameDto schema of user',
})
export class UpdateUsernameDto extends PartialType(CreateUserDto) {
  @ApiProperty({ description: 'The username of user', example: 'Cat' })
  @IsString()
  username: string
}

@ApiSchema({
  name: 'UpdatePasswordDto',
  description: 'The UpdatePasswordDto schema of user',
})
export class UpdatePasswordDto extends PartialType(CreateUserDto) {
  @ApiProperty({ description: 'The password of user', example: '3Ca.T6' })
  @IsString()
  password: string
}
