import { applyDecorators } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { CreateUserDto } from 'src/user/dto/create-user.dto'
import {
  UpdateEmailDto,
  UpdateInfoDto,
  UpdatePasswordDto,
  UpdateUsernameDto,
} from 'src/user/dto/update-user.dto'

const ApiCreateUser = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Create user' }),
    ApiBody({
      description: 'The body of create user',
      type: CreateUserDto,
    }),
    ApiCreatedResponse({
      description: 'The user was successfully created',
      type: CreateUserDto,
    }),
    ApiBadRequestResponse({
      description:
        'The transmitted data was entered incorrectly or this user is already registered',
    }),
  )
}

const ApiFindMe = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Get me' }),
    ApiBearerAuth(),
    ApiOkResponse({
      description: 'The user has been successfully recognized',
      type: CreateUserDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiFindAllUsers = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find all users' }),
    ApiBearerAuth(),
    ApiOkResponse({
      description: 'Users successfully found',
      type: [CreateUserDto],
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiFindUser = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Find user by id' }),
    ApiBearerAuth(),
    ApiParam({
      name: 'id',
      description: 'Id for find the user',
      type: String,
      example: '67a0b9ff1f3397ea89b14132',
    }),
    ApiOkResponse({
      description: 'User successfully found',
      type: CreateUserDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiUpdateMeInfo = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Update user info' }),
    ApiBearerAuth(),
    ApiBody({ description: 'The body of update user', type: UpdateInfoDto }),
    ApiOkResponse({
      description: 'User successfully update info',
      type: CreateUserDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiUpdateMeUsername = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Update username' }),
    ApiBearerAuth(),
    ApiBody({
      description: 'The body of update user',
      type: UpdateUsernameDto,
    }),
    ApiOkResponse({
      description: 'User successfully update username',
      type: CreateUserDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiUpdateMePassword = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Update password' }),
    ApiBearerAuth(),
    ApiBody({
      description: 'The body of update user',
      type: UpdatePasswordDto,
    }),
    ApiOkResponse({
      description: 'User successfully update password',
      type: CreateUserDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiUpdateMeEmail = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Update email' }),
    ApiBearerAuth(),
    ApiBody({ description: 'The body of update user', type: UpdateEmailDto }),
    ApiOkResponse({
      description: 'User successfully update email',
      type: CreateUserDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

const ApiRemoveMe = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Remove me' }),
    ApiBearerAuth(),
    ApiOkResponse({
      description: 'User successfully removed',
      type: CreateUserDto,
    }),
    ApiUnauthorizedResponse({ description: 'Authorization is required' }),
  )
}

export {
  ApiCreateUser,
  ApiFindAllUsers,
  ApiFindMe,
  ApiFindUser,
  ApiRemoveMe,
  ApiUpdateMeEmail,
  ApiUpdateMeInfo,
  ApiUpdateMePassword,
  ApiUpdateMeUsername,
}
