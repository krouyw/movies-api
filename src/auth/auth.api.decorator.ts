import { applyDecorators } from '@nestjs/common'
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'
import { MESSAGES } from 'src/shared/messages'
import { LinkAuthDto } from './dto/link-auth.dto'

const ApiSignin = () => {
  return applyDecorators(
    ApiOperation({ summary: 'Signin' }),
    ApiOkResponse({
      description: 'Authentication was successful',
      type: String,
      example:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InNlY29uZEBnbWFpbC5jb20iLCJpYXQiOjE3Mzg1ODY2MjN9.aCUx6KKrs37udhOgB8RDKFct7hPSolaX3gVvt67ADGS',
    }),
    ApiHeader({
      name: 'Authorization',
      description:
        'The header that passes the string in the form: "email password"',
      example: 'cat@email.com 3Ca,2T',
    }),
    ApiUnauthorizedResponse({ description: 'Email or password is incorrect' }),
  )
}

const ApiLink = () => {
  return (
    applyDecorators(
      ApiOperation({ summary: 'Link' }),
      ApiBody({
        description: 'The body of link auth',
        type: LinkAuthDto,
      }),
    ),
    ApiOkResponse({
      description: MESSAGES.SUCCESSFUL.SUCCESSFUL_SENT_LINK,
    }),
    ApiBadRequestResponse({ description: MESSAGES.FAIL.USER_NOT_FOUND })
  )
}

export { ApiLink, ApiSignin }
