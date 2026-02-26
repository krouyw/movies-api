import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { ClientSession, Model, Types } from 'mongoose'
import { CreateUserDto } from './dto/create-user.dto'
import {
  UpdateEmailDto,
  UpdateInfoDto,
  UpdatePasswordDto,
  UpdateUsernameDto,
} from './dto/update-user.dto'
import { User, UserDocument } from './user.schema'

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  create(createUserDto: CreateUserDto): Promise<UserDocument> {
    return this.userModel.create(createUserDto)
  }

  findAll(): Promise<UserDocument[] | null> {
    return this.userModel.find().populate('playlist')
  }

  findOne(id: Types.ObjectId): Promise<UserDocument | null> {
    return this.userModel.findById(id)
  }

  findByEmailPassword(
    email: string,
    password: string,
  ): Promise<UserDocument | null> {
    return this.userModel.findOne({ email, password })
  }

  findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email })
  }

  updateInfo(
    id: Types.ObjectId,
    updateInfoDto: UpdateInfoDto,
  ): Promise<UserDocument | null> {
    return this.userModel.findByIdAndUpdate(id, updateInfoDto, { new: true })
  }

  updateUsername(
    id: Types.ObjectId,
    updateUsernameDto: UpdateUsernameDto,
  ): Promise<UserDocument | null> {
    return this.userModel.findByIdAndUpdate(id, updateUsernameDto, {
      new: true,
    })
  }

  updatePassword(
    id: Types.ObjectId,
    updatePasswordDto: UpdatePasswordDto,
  ): Promise<UserDocument | null> {
    return this.userModel.findByIdAndUpdate(id, updatePasswordDto, {
      new: true,
    })
  }

  updateEmail(
    id: Types.ObjectId,
    updateEmailDto: UpdateEmailDto,
  ): Promise<UserDocument | null> {
    return this.userModel.findByIdAndUpdate(id, updateEmailDto, { new: true })
  }

  remove(id: Types.ObjectId): Promise<UserDocument | null> {
    return this.userModel.findByIdAndDelete(id)
  }

  addPlaylist(
    userId: Types.ObjectId,
    playlistId: Types.ObjectId,
    session?: ClientSession,
  ): Promise<UserDocument | null> {
    return this.userModel.findByIdAndUpdate(
      userId,
      { $addToSet: { playlist: playlistId } },
      { new: true, session },
    )
  }

  removePlaylist(
    userId: Types.ObjectId,
    playlistId: Types.ObjectId,
    session?: ClientSession,
  ): Promise<UserDocument | null> {
    return this.userModel.findOneAndUpdate(
      { _id: userId, playlist: playlistId },
      { $pull: { playlist: playlistId } },
      { new: true, session },
    )
  }

  count(): Promise<number> {
    return this.userModel.countDocuments()
  }

  export(): Promise<UserDocument[]> {
    return this.userModel.aggregate([
      {
        $project: {
          playlist: 0,
          _id: 0,
          __v: 0,
        },
      },
    ])
  }
}
