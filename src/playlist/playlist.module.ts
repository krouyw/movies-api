import { Module } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { AuthService } from 'src/auth/auth.service'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { PlaylistController } from './playlist.controller'
import { Playlist, PlaylistSchema } from './playlist.schema'
import { PlaylistService } from './playlist.service'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Playlist.name, schema: PlaylistSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [PlaylistController],
  providers: [PlaylistService, UserService, AuthService, JwtService],
})
export class PlaylistModule {}
