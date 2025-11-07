import {
  Injectable,
  ConflictException,
  InternalServerErrorException,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './users.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as validator from 'validator';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private repo: Repository<User>,
    private jwtService: JwtService,
  ) {}

  /**
   * Registers a new user by hashing the password and saving it in the database.
   * @param email User email
   * @param password User password (plaintext)
   * @param firstname User first name
   * @param lastname User last name
   * @returns Response containing the status and message, along with user data excluding the password.
   */
  async register(
    email: string,
    password: string,
    firstname: string,
    lastname: string,
  ): Promise<{
    status: string;
    message: string;
    data?: Omit<User, 'password'>;
  }> {
    if (!email || !password || !firstname || !lastname) {
      throw new BadRequestException('Missing required fields');
    }

    if (!validator.isEmail(email)) {
      throw new BadRequestException('Invalid email format');
    }

    const existingUser = await this.repo.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword: string = await bcrypt.hash(password, 10);
    const user = this.repo.create({
      email,
      password: hashedPassword,
      firstname,
      lastname,
    });

    try {
      const savedUser = await this.repo.save(user);
      const { password, ...result } = savedUser;
      return {
        status: 'success',
        message: 'User registered successfully',
        data: result,
      };
    } catch {
      throw new InternalServerErrorException('Failed to register user');
    }
  }

  /**
   * Signs in the user by validating their credentials and generating a JWT token.
   * @param email User email
   * @param password User password (plaintext)
   * @returns Response containing the status, message, and generated access token.
   */
  async signIn(
    email: string,
    password: string,
  ): Promise<{ status: string; message: string; accessToken: string }> {
    const user = await this.repo.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = { userId: user.id };
    const accessToken = this.jwtService.sign(payload);
    user.accessToken = accessToken;
    await this.repo.save(user);

    return {
      status: 'success',
      message: 'User logged in successfully',
      accessToken,
    };
  }
}
