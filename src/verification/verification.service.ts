import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { RedisService } from 'src/redis/redis.service';
import { SendOtpDto } from './dto/verification.dto';
import { generationOtp } from 'src/utils/random';

@Injectable()
export class VerificationService {
    constructor(private readonly redisService: RedisService){}

    private getMessage(otp: string){
                return `Fixoo platformasida ro'yxatdan o'tish uchun tasdiqlash kodi: ${otp}. Kodni hech kimga bermang!`;
    }

    async sendOtp(payload: SendOtpDto){
        const {phone} = payload;
        let key = 'reg_'+ phone
        const session = await this.redisService.get(phone)

        if(session){
            throw new HttpException(
                'Code already sent to user',
                HttpStatus.BAD_REQUEST,
            )
        }

        const otp = generationOtp()
        await this.redisService.set(key,otp)
        await this.smsService.sendSMS(this.getMessage(otp),phone)
        return {message:'Confirmation code sent'}
    }
}
