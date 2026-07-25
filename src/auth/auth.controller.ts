import {
  Body,
  Controller,
  Get,
  Post,
  Session,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { Serialize } from '../Interceptors/serialize.interceptor';
import { UserDto } from '../users/dtos/user.dto';
import { CurrentUser } from './decorators/current-user.decorator';
import { CurrentUserInterceptor } from './interceptors/current-user.interceptor';
import { AuthGuard } from './guards/auth.guard';
import { User } from '../users/user.entity';
import { toProblem } from '../shared/results/to-problem';
import { ProblemDetailsDto } from '../shared/dtos/problem-details.dto';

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
  @ApiOperation({
    summary: 'Get current authenticated user profile from cookie session',
  })
  @ApiOkResponse({
    type: UserDto,
    description: 'Current user profile retrieved successfully',
  })
  @ApiUnauthorizedResponse({
    type: ProblemDetailsDto,
    description: 'No active session cookie found',
  })
  whoAmI(@CurrentUser() user: User) {
    return user;
  }

  @Post('register')
  @ApiOperation({ summary: 'Register user with cookie session (V1)' })
  @ApiCreatedResponse({
    type: UserDto,
    description: 'User registered successfully and session cookie created',
  })
  @ApiConflictResponse({
    type: ProblemDetailsDto,
    description: 'Email address already in use',
  })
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
  @ApiOperation({ summary: 'Log in user with cookie session (V1)' })
  @ApiOkResponse({
    type: UserDto,
    description: 'User logged in successfully and session cookie created',
  })
  @ApiUnauthorizedResponse({
    type: ProblemDetailsDto,
    description: 'Invalid email or password',
  })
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
  @ApiOperation({ summary: 'Log out current user and clear cookie session' })
  @ApiOkResponse({
    description: 'User logged out and session cookie cleared',
  })
  logout(@Session() session: Record<string, any>) {
    session.userId = null;
  }

  private createSession(session: Record<string, any>, user: User): User {
    session.userId = user.id;
    return user;
  }
}
