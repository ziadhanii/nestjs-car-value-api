import { HttpStatus } from '@nestjs/common';
import { AppError } from '../../shared/results/app-error';

export class AuthErrors {
  static readonly InvalidCredentials = new AppError(
    'Auth.InvalidCredentials',
    'Invalid email or password',
    HttpStatus.UNAUTHORIZED,
  );

  static readonly DuplicateEmail = new AppError(
    'Auth.DuplicateEmail',
    'Another user with same email exists',
    HttpStatus.CONFLICT,
  );
}
