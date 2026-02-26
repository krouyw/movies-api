import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'
import { Director, DirectorDocument } from './director.schema'
import { CreateDirectorDto } from './dto/create-director.dto'
import { UpdateDirectorDto } from './dto/update-director.dto'

@Injectable()
export class DirectorService {
  constructor(
    @InjectModel(Director.name) private directorModel: Model<DirectorDocument>,
  ) {}

  create(createDirectorDto: CreateDirectorDto): Promise<DirectorDocument> {
    return this.directorModel.create(createDirectorDto)
  }

  findAll(): Promise<Array<DirectorDocument> | null> {
    return this.directorModel.find()
  }

  findOne(id: Types.ObjectId): Promise<DirectorDocument | null> {
    return this.directorModel.findById(id)
  }

  update(
    id: Types.ObjectId,
    updateDirectorDto: UpdateDirectorDto,
  ): Promise<DirectorDocument | null> {
    return this.directorModel.findByIdAndUpdate(id, updateDirectorDto, {
      new: true,
    })
  }

  remove(id: Types.ObjectId): Promise<DirectorDocument | null> {
    return this.directorModel.findByIdAndDelete(id)
  }
}
