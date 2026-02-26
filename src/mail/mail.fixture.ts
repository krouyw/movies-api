import { SendMessage } from './mail.service'

const sendMessageDto: SendMessage = {
  email: 'some@email.com',
  subject: 'subject',
  html: '<p>html</p>',
}

export { sendMessageDto }
