import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_GUARD } from '@nestjs/core'
import { MongooseModule } from '@nestjs/mongoose'
import { ScheduleModule } from '@nestjs/schedule'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { AuthModule } from './auth/auth.module'
import { JwtGuard } from './auth/guards/jwt.guard'
import { RolesGuard } from './auth/guards/roles.guard'
import { DirectorModule } from './director/director.module'
import { ExportModule } from './export/export.module'
import { GenreModule } from './genre/genre.module'
import { MailModule } from './mail/mail.module'
import { MovieModule } from './movie/movie.module'
import { PlaylistModule } from './playlist/playlist.module'
import { ReportModule } from './report/report.module'
import { UserModule } from './user/user.module'

const globalGuard = {
  provide: APP_GUARD,
  useClass: JwtGuard,
}

const rolesGuard = {
  provide: APP_GUARD,
  useClass: RolesGuard,
}

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.DB_CONNECTION_STRING!),
    ScheduleModule.forRoot(),
    MovieModule,
    UserModule,
    GenreModule,
    DirectorModule,
    AuthModule,
    PlaylistModule,
    ReportModule,
    MailModule,
    ExportModule,
  ],
  controllers: [AppController],
  providers: [AppService, globalGuard, rolesGuard],
})
export class AppModule {}
