import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import {
  UnauthorizedException,
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { mockUser, mockCreateUserDto, mockLoginUserDto } from './users-mock';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
}));

describe('UsersService', () => {
  let service: UsersService;
  let userRepository: Repository<User>;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('jwt.token'),
          },
        },
        {
          provide: getRepositoryToken(User),
          useValue: {
            findOne: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    userRepository = module.get<Repository<User>>(getRepositoryToken(User));
    jwtService = module.get<JwtService>(JwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // Test cases for Registration service
  it('should throw BadRequestException if required fields are missing', async () => {
    await expect(service.register('', '', '', '')).rejects.toThrowError(
      new BadRequestException('Missing required fields'),
    );
  });

  it('should throw BadRequestException for invalid email format', async () => {
    await expect(
      service.register('john.gmail', 'password', 'John', 'Doe'),
    ).rejects.toThrowError(new BadRequestException('Invalid email format'));
  });

  it('should throw ConflictException if email already exists', async () => {
    userRepository.findOne = jest
      .fn()
      .mockResolvedValue({ email: 'john@example.com' });

    await expect(
      service.register('john@example.com', 'password', 'John', 'Doe'),
    ).rejects.toThrowError(new ConflictException('Email already exists'));
  });

  it('should return success message on successful registration', async () => {
    userRepository.findOne = jest.fn().mockResolvedValue(null);
    bcrypt.hash = jest.fn().mockResolvedValue('hashedPassword');

    userRepository.create = jest.fn().mockReturnValue({
      ...mockCreateUserDto,
      password: 'hashedPassword',
    });
    userRepository.save = jest.fn().mockResolvedValue({
      email: 'john@example.com',
      firstname: 'John',
      lastname: 'Doe',
    });

    const response = await service.register(
      mockCreateUserDto.email,
      mockCreateUserDto.password,
      mockCreateUserDto.firstname,
      mockCreateUserDto.lastname,
    );

    expect(response.status).toBe('success');
    expect(response.message).toBe('User registered successfully');
    expect(response.data).toEqual({
      email: 'john@example.com',
      firstname: 'John',
      lastname: 'Doe',
    });
  });

  it('should throw InternalServerErrorException on registration failure', async () => {
    userRepository.findOne = jest.fn().mockResolvedValue(null);
    bcrypt.hash = jest.fn().mockResolvedValue('hashedPassword');

    userRepository.create = jest.fn().mockReturnValue({
      email: 'test@example.com',
      password: 'hashedPassword',
      firstname: 'John',
      lastname: 'Doe',
    });
    userRepository.save = jest
      .fn()
      .mockRejectedValue(new Error('Database error'));

    await expect(
      service.register(
        mockCreateUserDto.email,
        mockCreateUserDto.password,
        mockCreateUserDto.firstname,
        mockCreateUserDto.lastname,
      ),
    ).rejects.toThrowError(
      new InternalServerErrorException('Failed to register user'),
    );
  });

  // Test cases for Signin service
  it('should return access token on successful login', async () => {
    userRepository.findOne = jest.fn().mockResolvedValue(mockUser);
    bcrypt.compare = jest.fn().mockResolvedValue(true);

    const result = await service.signIn(
      mockLoginUserDto.email,
      mockLoginUserDto.password,
    );
    expect(result.status).toBe('success');
    expect(result.message).toBe('User logged in successfully');
    expect(result.accessToken).toBe('jwt.token');
    expect(userRepository.save).toHaveBeenCalledWith({
      ...mockUser,
      accessToken: 'jwt.token',
    });
  });

  it('should throw UnauthorizedException if email is not found', async () => {
    userRepository.findOne = jest.fn().mockResolvedValue(null);

    await expect(
      service.signIn('wrong@example.com', 'password'),
    ).rejects.toThrowError(
      new UnauthorizedException('Invalid email or password'),
    );
  });

  it('should throw UnauthorizedException if password is incorrect', async () => {
    userRepository.findOne = jest.fn().mockResolvedValue(mockUser);
    bcrypt.compare = jest.fn().mockResolvedValue(false);

    await expect(
      service.signIn('john@example.com', 'wrongPassword'),
    ).rejects.toThrowError(
      new UnauthorizedException('Invalid email or password'),
    );
  });
});
