import { Injectable } from "@nestjs/common";
import axios from 'axios'
import {ConfigService} from "@nestjs/config"
import { SMSSendResponse} from "../types/sms"

@Injectable()
export class SmsService{
    private token: string;
    private readonly $axios=axios.create({
        baseUrl: 'https://notify.eskiz.uz/api',
    });

    constructor(private readonly config: ConfigService){}

    private async login(){
        try{
            const {data} = await this.$axios.post<{data: {token:string}}>(
                'auth/login',
            {
                email:this.config.get('SMS_LOGIN'),
                password:this.config.get('SMS_PASSWORD')
            },
        };
        this.token = data.data.token;
    } catch{

    }
}