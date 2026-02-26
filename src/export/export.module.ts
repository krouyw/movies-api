import { Module } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Movie, MovieSchema } from 'src/movie/movie.schema'
import { MovieService } from 'src/movie/movie.service'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { ExportController } from './export.controller'
import { ExportService } from './export.service'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Movie.name, schema: MovieSchema },
    ]),
  ],
  controllers: [ExportController],
  providers: [
    ExportService,
    AuthService,
    UserService,
    MovieService,
    JwtService,
  ],
})
export class ExportModule {}
