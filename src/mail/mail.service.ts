import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { createTransport } from 'nodemailer'

export interface SendMessage {
  email: string
  subject: string
  html: string
}

@Injectable()
export class MailService {
  client
  private from

  constructor(private readonly configService: ConfigService) {
    this.from = this.configService.get<string>('FROM_EMAIL')

    const SETTINGS = {
      host: this.configService.get<string>('MAIL_SERVER'),
      port: 465,
      secure: true,
      logger: true,
      auth: {
        user: this.from,
        pass: this.configService.get<string>('MAIL_TOKEN'),
      },
    }

    this.client = createTransport(SETTINGS)
  }

  async sendMessage({ email, subject, html }: SendMessage) {
    await this.client.sendMail({
      from: this.from,
      to: email,
      subject,
      html,
    })
  }
}
