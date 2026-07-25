import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthV2Service } from './auth-v2.service';
import { AuthV2Controller } from './auth-v2.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsersModule } from '../users/users.module';
import { CurrentUserInterceptor } from './interceptors/current-user.interceptor';
import { AuthGuard } from './guards/auth.guard';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'super-secret-jwt-key',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController, AuthV2Controller],
  providers: [
    AuthService,
    AuthV2Service,
    JwtStrategy,
    CurrentUserInterceptor,
    AuthGuard,
  ],
  exports: [AuthService, AuthV2Service],
})
export class AuthModule {}
