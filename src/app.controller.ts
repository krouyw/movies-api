import { Controller, Get } from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { ApiStart } from './app.api.decorator'
import { AppService } from './app.service'
import { Public } from './decorators/public.decorator'

@ApiTags('Start')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Public()
  @ApiStart()
  getHello() {
    return this.appService.getHello()
  }
}
