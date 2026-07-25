import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { AuthV2Service } from './auth-v2.service';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { toProblem } from '../shared/results/to-problem';
import { Serialize } from '../Interceptors/serialize.interceptor';
import { AuthResponseV2Dto } from './dtos/auth-response-v2.dto';
import { UserDto } from '../users/dtos/user.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Auth V2')
@Controller({
  path: 'auth',
  version: '2',
})
export class AuthV2Controller {
  constructor(private readonly authV2Service: AuthV2Service) {}

  @Post('register')
  @Serialize(AuthResponseV2Dto)
  @ApiOperation({ summary: 'Register user (v2) with bcrypt and JWT' })
  async createUser(@Body() body: CreateUserDto) {
    const result = await this.authV2Service.signUp(body.email, body.password);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Post('login')
  @Serialize(AuthResponseV2Dto)
  @ApiOperation({ summary: 'Log in user (v2) with bcrypt and JWT' })
  async signIn(@Body() body: CreateUserDto) {
    const result = await this.authV2Service.signIn(body.email, body.password);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @Serialize(UserDto)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user profile using JWT token' })
  getProfile(@Request() req: any) {
    return req.user;
  }
}
