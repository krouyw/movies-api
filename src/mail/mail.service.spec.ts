import { ConfigService } from '@nestjs/config'
import { Test, TestingModule } from '@nestjs/testing'
import { sendMessageDto } from './mail.fixture'
import { MailService } from './mail.service'

describe('MailService', () => {
  let mailService: MailService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MailService, ConfigService],
    }).compile()

    mailService = module.get<MailService>(MailService)
  })

  afterAll(() => {
    jest.clearAllMocks()
  })

  it('Should be defined', () => {
    expect(mailService).toBeDefined()
  })

  describe('sendMessage', () => {
    it('Should correctly work', async () => {
      jest
        .spyOn(mailService.client, 'sendMail')
        .mockImplementation(jest.fn().mockResolvedValue(true))

      const result = await mailService.sendMessage(sendMessageDto)

      expect(mailService.client.sendMail).toHaveBeenCalled()
      expect(result).toBeUndefined()
    })
  })
})
