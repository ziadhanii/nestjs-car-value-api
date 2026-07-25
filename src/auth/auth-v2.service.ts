import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

import { UsersService } from '../users/users.service';
import { Result } from '../shared/results/result';
import { AuthErrors } from './errors/auth.errors';
import { User } from '../users/user.entity';

export interface AuthV2ResultPayload {
  accessToken: string;
  user: User;
}

@Injectable()
export class AuthV2Service {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(
    email: string,
    password: string,
  ): Promise<Result<AuthV2ResultPayload>> {
    const isEmailTaken = await this.userService.isEmailTaken(email);

    if (isEmailTaken) {
      return Result.failure(AuthErrors.DuplicateEmail);
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const userResult = await this.userService.create(email, hashedPassword);

    if (userResult.isFailure) {
      return Result.failure(userResult.error);
    }

    const user = userResult.value;
    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });

    return Result.success({ accessToken, user });
  }

  async signIn(
    email: string,
    password: string,
  ): Promise<Result<AuthV2ResultPayload>> {
    const result = await this.userService.findByEmail(email);

    if (result.isFailure) {
      return Result.failure(AuthErrors.InvalidCredentials);
    }

    const user = result.value;
    const isPasswordMatching = await bcrypt.compare(password, user.password);

    if (!isPasswordMatching) {
      return Result.failure(AuthErrors.InvalidCredentials);
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });

    return Result.success({ accessToken, user });
  }
}
