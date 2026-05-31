import { HttpStatus } from '@nestjs/common';
import { AppError } from '../../shared/results/app-error';

export class UserErrors {
  static readonly InvalidCredentials = new AppError(
    'User.InvalidCredentials',
    'Invalid email/password',
    HttpStatus.UNAUTHORIZED,
  );

  static readonly DuplicateEmail = new AppError(
    'User.DuplicateEmail',
    'Another user with same email exists',
    HttpStatus.CONFLICT,
  );

  static readonly UserNotFound = new AppError(
    'User.UserNotFound',
    'User not found',
    HttpStatus.NOT_FOUND,
  );
}
