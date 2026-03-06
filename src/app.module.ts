import { RedisModule } from '@nestjs-modules/ioredis';
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { VerificationModule } from './verification/verification.module';

@Module({
  imports: [RedisModule,UsersModule, VerificationModule],
})
export class AppModule {}
