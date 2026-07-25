import { ApiProperty } from '@nestjs/swagger';

export class ErrorBodyDto {
  @ApiProperty({
    example: 'Auth.DuplicateEmail',
    description: 'Domain error code',
  })
  code: string;

  @ApiProperty({
    example: 'Another user with same email exists',
    description: 'Human-readable localized error description',
  })
  description: string;
}

export class ProblemDetailsDto {
  @ApiProperty({ example: 'Conflict', description: 'HTTP status text title' })
  title: string;

  @ApiProperty({ example: 409, description: 'HTTP status code' })
  status: number;

  @ApiProperty({ type: ErrorBodyDto, description: 'Detailed error info' })
  error: ErrorBodyDto;
}
