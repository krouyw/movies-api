import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common'
import { writeToPath } from 'fast-csv'
import { existsSync, mkdirSync } from 'fs'
import { unlink, writeFile } from 'fs/promises'
import { join } from 'path'
import { Format } from 'src/enum/format.enum'
import { MESSAGES } from 'src/shared/messages'

@Injectable()
export class ExportService {
  getPathToFile(format: Format) {
    return join(process.cwd(), 'exportData', `data.${format}`)
  }

  async writeFile(format: Format, content: string): Promise<string> {
    const pathToFolder = join(process.cwd(), 'exportData')
    const isExistFolder = existsSync(pathToFolder)
    if (!isExistFolder) {
      mkdirSync(pathToFolder)
    }

    try {
      const pathToFile = this.getPathToFile(format)

      await writeFile(pathToFile, content)
      return pathToFile
    } catch (error) {
      throw new InternalServerErrorException(MESSAGES.FAIL.ERROR_WRITE_FILE)
    }
  }

  async writeCsvFile(content: string[][]): Promise<string> {
    const pathToFolder = join(process.cwd(), 'exportData')
    const isExistFolder = existsSync(pathToFolder)
    if (!isExistFolder) {
      mkdirSync(pathToFolder)
    }

    return new Promise((resolve) => {
      const pathToFile = this.getPathToFile(Format.CSV)

      writeToPath(pathToFile, content).on('finish', () => resolve(pathToFile))
    })
  }

  async removeFile(pathToFile: string) {
    try {
      await unlink(pathToFile)
    } catch (error) {
      throw new InternalServerErrorException(MESSAGES.FAIL.ERROR_WRITE_FILE)
    }
  }

  toJSON(data: object[]) {
    try {
      return JSON.stringify(data)
    } catch (error) {
      throw new BadRequestException(MESSAGES.FAIL.DATA_INVALID)
    }
  }

  toCSV(data: object[]) {
    const rows = [Object.keys(data[0])]
    data.forEach((item) => rows.push(Object.values(item)))

    return rows
  }
}
