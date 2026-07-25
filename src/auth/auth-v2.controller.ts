import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { AuthV2Service } from './auth-v2.service';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { toProblem } from '../shared/results/to-problem';
import { Serialize } from '../Interceptors/serialize.interceptor';
import { AuthResponseV2Dto } from './dtos/auth-response-v2.dto';
import { UserDto } from '../users/dtos/user.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { ProblemDetailsDto } from '../shared/dtos/problem-details.dto';

@ApiTags('Auth V2')
@Controller({
  path: 'auth',
  version: '2',
})
export class AuthV2Controller {
  constructor(private readonly authV2Service: AuthV2Service) {}

  @Post('register')
  @Serialize(AuthResponseV2Dto)
  @ApiOperation({
    summary:
      'Register a new user with bcrypt password hashing and JWT token issuance (V2)',
  })
  @ApiCreatedResponse({
    type: AuthResponseV2Dto,
    description: 'User registered successfully and JWT access token issued',
  })
  @ApiConflictResponse({
    type: ProblemDetailsDto,
    description: 'User with this email already exists',
  })
  async createUser(@Body() body: CreateUserDto) {
    const result = await this.authV2Service.signUp(body.email, body.password);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Post('login')
  @Serialize(AuthResponseV2Dto)
  @ApiOperation({
    summary:
      'Log in user with bcrypt password verification and JWT token issuance (V2)',
  })
  @ApiOkResponse({
    type: AuthResponseV2Dto,
    description: 'User authenticated successfully and JWT access token issued',
  })
  @ApiUnauthorizedResponse({
    type: ProblemDetailsDto,
    description: 'Invalid email or password credentials',
  })
  async signIn(@Body() body: CreateUserDto) {
    const result = await this.authV2Service.signIn(body.email, body.password);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @Serialize(UserDto)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get current user profile using JWT Bearer token authorization',
  })
  @ApiOkResponse({
    type: UserDto,
    description:
      'Current user profile retrieved successfully using JWT Bearer token',
  })
  @ApiUnauthorizedResponse({
    type: ProblemDetailsDto,
    description: 'Missing, invalid, or expired JWT Bearer token',
  })
  getProfile(@Request() req: any) {
    return req.user;
  }
}
