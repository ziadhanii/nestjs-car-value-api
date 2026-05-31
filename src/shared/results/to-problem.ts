import { HttpException, HttpStatus } from '@nestjs/common';
import { Result } from './result';
import { I18nContext } from 'nestjs-i18n';

export function toProblem<T>(result: Result<T>): never {
  if (result.isSuccess) {
    throw new TypeError('Cannot convert success result to problem');
  }

  const statusCode = result.error.statusCode!;
  const i18n = I18nContext.current();

  const description = i18n
    ? i18n.t(`errors.${result.error.code}`, {
        defaultValue: result.error.description,
      })
    : result.error.description;

  throw new HttpException(
    {
      title: toTitleCase(HttpStatus[statusCode] ?? 'INTERNAL_SERVER_ERROR'),
      status: statusCode,
      error: {
        code: result.error.code,
        description,
      },
    },
    statusCode,
  );
}

function toTitleCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
