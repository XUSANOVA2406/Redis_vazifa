import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { RedisService } from 'src/redis/redis.service';
import { RedisModule } from '../redis/redis.module';

@Module({
  imports:[RedisModule],
  controllers:[UsersController],
  providers: [UsersService]
})
export class UsersModule {}
