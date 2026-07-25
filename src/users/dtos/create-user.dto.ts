import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export class CreateUserDto {
  @ApiProperty({
    example: 'user@example.com',
    description: 'User email address',
  })
  @IsNotEmpty({
    message: i18nValidationMessage('validation.NOT_EMPTY'),
  })
  @IsEmail(
    {},
    {
      message: i18nValidationMessage('validation.INVALID_EMAIL'),
    },
  )
  email: string;

  @ApiProperty({
    example: 'password123',
    description: 'User password (min 8 characters, max 20 characters)',
  })
  @IsString({
    message: i18nValidationMessage('validation.INVALID_STRING'),
  })
  @MinLength(8, {
    message: i18nValidationMessage('validation.MIN_LENGTH'),
  })
  @MaxLength(20, {
    message: i18nValidationMessage('validation.MAX_LENGTH'),
  })
  password: string;
}
