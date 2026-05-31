export class AppError {
  constructor(
    public readonly code: string,
    public readonly description: string,
    public readonly statusCode: number | null,
  ) {}

  static readonly None = new AppError('', '', null);
}
