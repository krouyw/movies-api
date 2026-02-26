import { Module } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { AuthService } from 'src/auth/auth.service'
import { Movie, MovieSchema } from 'src/movie/movie.schema'
import { MovieService } from 'src/movie/movie.service'
import { Playlist, PlaylistSchema } from 'src/playlist/playlist.schema'
import { PlaylistService } from 'src/playlist/playlist.service'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { ReportController } from './report.controller'
import { Report, ReportSchema } from './report.schema'
import { ReportService } from './report.service'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Report.name, schema: ReportSchema },
      { name: User.name, schema: UserSchema },
      { name: Movie.name, schema: MovieSchema },
      { name: Playlist.name, schema: PlaylistSchema },
    ]),
  ],
  controllers: [ReportController],
  providers: [
    ReportService,
    UserService,
    PlaylistService,
    MovieService,
    AuthService,
    JwtService,
  ],
})
export class ReportModule {}
