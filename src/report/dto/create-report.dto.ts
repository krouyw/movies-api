import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import { IsDateString, IsNumber } from 'class-validator'

@ApiSchema({
  name: 'CreateReportDto',
  description: 'The CreateReportDto schema of Report',
})
export class CreateReportDto {
  @ApiProperty({ description: 'Count all users', example: 364 })
  @IsNumber()
  countUsers: number

  @ApiProperty({ description: 'Count all movies', example: 77 })
  @IsNumber()
  countMovies: number

  @ApiProperty({ description: 'Count all playlists', example: 171 })
  @IsNumber()
  countPlaylists: number

  @ApiProperty({
    description: 'Date of created report',
    example: new Date().toISOString(),
  })
  @IsDateString()
  createdAt: Date
}
