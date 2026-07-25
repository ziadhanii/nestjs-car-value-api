import {
  Body,
  Controller,
  Get,
  Post,
  Session,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { Serialize } from '../Interceptors/serialize.interceptor';
import { UserDto } from '../users/dtos/user.dto';
import { CurrentUser } from './decorators/current-user.decorator';
import { CurrentUserInterceptor } from './interceptors/current-user.interceptor';
import { AuthGuard } from './guards/auth.guard';
import { User } from '../users/user.entity';
import { toProblem } from '../shared/results/to-problem';

@ApiTags('Auth V1')
@Controller({
  path: 'auth',
  version: '1',
})
@Serialize(UserDto)
@UseInterceptors(CurrentUserInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('me')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Get the currently authenticated user' })
  whoAmI(@CurrentUser() user: User) {
    return user;
  }

  @Post('register')
  async register(
    @Body() body: CreateUserDto,
    @Session() session: Record<string, any>,
  ) {
    const result = await this.authService.signUp(body.email, body.password);

    return result.isFailure
      ? toProblem(result)
      : this.createSession(session, result.value);
  }

  @Post('login')
  async login(
    @Body() body: CreateUserDto,
    @Session() session: Record<string, any>,
  ) {
    const result = await this.authService.signIn(body.email, body.password);

    return result.isFailure
      ? toProblem(result)
      : this.createSession(session, result.value);
  }
  @Post('logout')
  @ApiOperation({ summary: 'Logout and clear the session' })
  logout(@Session() session: Record<string, any>) {
    session.userId = null;
  }

  private createSession(session: Record<string, any>, user: User): User {
    session.userId = user.id;
    return user;
  }
}
