import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';

import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { UsersService } from './users.service';
import { toProblem } from '../shared/results/to-problem';
import { Serialize } from '../Interceptors/serialize.interceptor';
import { UserDto } from './dtos/user.dto';
import { ProblemDetailsDto } from '../shared/dtos/problem-details.dto';

@ApiTags('Users')
@Controller('users')
@Serialize(UserDto)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Retrieve all users' })
  @ApiOkResponse({
    type: [UserDto],
    description: 'List of all registered users',
  })
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Find a user by unique ID' })
  @ApiParam({ name: 'id', description: 'Numeric User ID', example: 1 })
  @ApiOkResponse({
    type: UserDto,
    description: 'User details found successfully',
  })
  @ApiNotFoundResponse({
    type: ProblemDetailsDto,
    description: 'User with specified ID was not found',
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const result = await this.usersService.findOne(id);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new user' })
  @ApiCreatedResponse({
    type: UserDto,
    description: 'User created successfully',
  })
  @ApiConflictResponse({
    type: ProblemDetailsDto,
    description: 'User with this email already exists',
  })
  async create(@Body() dto: CreateUserDto) {
    const result = await this.usersService.create(dto.email, dto.password);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an existing user by ID' })
  @ApiParam({ name: 'id', description: 'Numeric User ID', example: 1 })
  @ApiOkResponse({
    type: UserDto,
    description: 'User updated successfully',
  })
  @ApiNotFoundResponse({
    type: ProblemDetailsDto,
    description: 'User with specified ID was not found',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
  ) {
    const result = await this.usersService.update(id, dto);

    return result.isFailure ? toProblem(result) : result.value;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a user by ID' })
  @ApiParam({ name: 'id', description: 'Numeric User ID', example: 1 })
  @ApiNoContentResponse({
    description: 'User deleted successfully (No content)',
  })
  @ApiNotFoundResponse({
    type: ProblemDetailsDto,
    description: 'User with specified ID was not found',
  })
  async remove(@Param('id', ParseIntPipe) id: number) {
    const result = await this.usersService.remove(id);

    return result.isFailure ? toProblem(result) : result.value;
  }
}
