import { Module } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { AuthService } from 'src/auth/auth.service'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { GenreController } from './genre.controller'
import { Genre, GenreSchema } from './genre.schema'
import { GenreService } from './genre.service'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Genre.name, schema: GenreSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [GenreController],
  providers: [GenreService, AuthService, UserService, JwtService],
})
export class GenreModule {}
