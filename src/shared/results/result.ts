import { AppError } from './app-error';

export class Result<T = void> {
  private constructor(
    public readonly isSuccess: boolean,
    public readonly error: AppError,
    private readonly data?: T,
  ) {}

  get isFailure(): boolean {
    return !this.isSuccess;
  }

  get value(): T {
    if (this.isFailure) {
      throw new TypeError('Result value cannot be accessed on failure');
    }

    return this.data as T;
  }

  static success(): Result<void>;
  static success<T>(value: T): Result<T>;

  static success<T>(value?: T): Result<T | void> {
    return new Result(true, AppError.None, value);
  }

  static failure<T>(error: AppError): Result<T> {
    return new Result(false, error);
  }
}
