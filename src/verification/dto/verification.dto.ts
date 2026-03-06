export class SendOtpDto{

    phone:string
}

export class VerifyDto extends SendOtpDto{
    otp:string
}