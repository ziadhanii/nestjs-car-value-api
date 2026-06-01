import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export class CreateUserDto {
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
