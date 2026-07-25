import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { UserDto } from '../../users/dtos/user.dto';

export class AuthResponseV2Dto {
  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoidXNlckBleGFtcGxlLmNvbSIsImlhdCI6MTYxNjIzOTAyMn0...',
    description: 'Signed JWT Bearer Access Token',
  })
  @Expose()
  accessToken: string;

  @ApiProperty({
    type: () => UserDto,
    description: 'Authenticated user profile details',
  })
  @Expose()
  @Type(() => UserDto)
  user: UserDto;
}
