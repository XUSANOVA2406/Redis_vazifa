import { Injectable } from '@nestjs/common';
import { RedisService } from 'src/redis/redis.service';

@Injectable()
export class UsersService {
    constructor(
        private redisService : RedisService
    ){}

    async getOtp(key:any){
        const session = await this.redisService.get(key.email)
        return {
            success:true,
            data:session
        }
    }

    async createUser(payload : any){
        let otpCode = Math.floor(Math.random() * 9999)
        await this.redisService.set(payload.email,otpCode)

        return {
            success:true,
            message:"Otp code sent"
        }
    }

    async deleteOtp(key:any){
        await this.redisService.del(key.email)

        return {
            success:true,
            message:"Otp deleted"
        }
    }
}
