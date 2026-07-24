import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity';
import { Result } from '../shared/results/result';
import { UserErrors } from './errors/user.errors';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Result<User>> {
    const user = await this.repo.findOneBy({ id });

    if (!user) {
      return Result.failure(UserErrors.UserNotFound);
    }

    return Result.success(user);
  }

  async findByEmail(email: string): Promise<Result<User>> {
    const user = await this.repo.findOneBy({ email });

    if (!user) {
      return Result.failure(UserErrors.UserNotFound);
    }

    return Result.success(user);
  }

  async isEmailTaken(email: string): Promise<boolean> {
    const user = await this.repo.findOneBy({ email });

    return !!user;
  }

  async create(email: string, password: string): Promise<Result<User>> {
    const user = this.repo.create({ email, password });
    return Result.success(await this.repo.save(user));
  }

  async update(id: number, attrs: Partial<User>): Promise<Result<User>> {
    const user = await this.repo.findOneBy({ id });

    if (!user) {
      return Result.failure(UserErrors.UserNotFound);
    }

    Object.assign(user, attrs);

    return Result.success(await this.repo.save(user));
  }

  async remove(id: number): Promise<Result> {
    const user = await this.repo.findOneBy({ id });

    if (!user) {
      return Result.failure(UserErrors.UserNotFound);
    }

    await this.repo.remove(user);

    return Result.success();
  }
}
