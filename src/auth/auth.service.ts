import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { Result } from '../shared/results/result';
import { AuthErrors } from './errors/auth.errors';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_scrypt);

@Injectable()
export class AuthService {
  constructor(private readonly userService: UsersService) {}

  async signUp(email: string, password: string) {
    const isEmailTaken = await this.userService.isEmailTaken(email);

    if (isEmailTaken) {
      return Result.failure(AuthErrors.DuplicateEmail);
    }

    const salt = randomBytes(8).toString('hex');
    const hash = (await scrypt(password, salt, 32)) as Buffer;
    const hashedPassword = salt + '.' + hash.toString('hex');

    const user = await this.userService.create(email, hashedPassword);

    return Result.success(user);
  }

  async signIn(email: string, password: string) {
    const result = await this.userService.findByEmail(email);

    if (result.isFailure) {
      return Result.failure(AuthErrors.InvalidCredentials);
    }

    const user = result.value;

    const [salt, storedHash] = user.password.split('.');

    const hash = (await scrypt(password, salt, 32)) as Buffer;

    if (storedHash !== hash.toString('hex')) {
      return Result.failure(AuthErrors.InvalidCredentials);
    }

    return Result.success(user);
  }
}
