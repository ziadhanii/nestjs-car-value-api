import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { toProblem } from '../shared/results/to-problem';
import { Serialize } from '../Interceptors/serialize.interceptor';
import { UserDto } from '../users/dtos/user.dto';

@Controller({
  path: 'auth',
  version: '1',
})
@Serialize(UserDto)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async createUser(@Body() body: CreateUserDto) {
    const result = await this.authService.signUp(body.email, body.password);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Post('login')
  async signIn(@Body() body: CreateUserDto) {
    const result = await this.authService.signIn(body.email, body.password);

    return result.isFailure ? toProblem(result) : result.value;
  }
}
