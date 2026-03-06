import { Body, Controller, Delete, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService){}

    @Get()
    getOtp(
        @Body() key:any
    ){
        this.usersService.getOtp(key)
    }
    @Post()
    createUser(
        @Body() payload : any
    ){
        return this.usersService.createUser(payload)
    }

    @Delete()
    deleteOtp(
        @Body() key:any
    ){
        return this.usersService.deleteOtp(key)
    }
}
