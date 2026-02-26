import { Module } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { MongooseModule } from '@nestjs/mongoose'
import { AuthService } from 'src/auth/auth.service'
import { User, UserSchema } from 'src/user/user.schema'
import { UserService } from 'src/user/user.service'
import { DirectorController } from './director.controller'
import { Director, DirectorSchema } from './director.schema'
import { DirectorService } from './director.service'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Director.name, schema: DirectorSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [DirectorController],
  providers: [DirectorService, AuthService, UserService, JwtService],
})
export class DirectorModule {}
