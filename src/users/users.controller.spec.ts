import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: {
            register: jest.fn(),
            signIn: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('jwt.token'),
          },
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
    jwtService = module.get<JwtService>(JwtService);
  });

  describe('POST /signup', () => {
    it('should register a user successfully', async () => {
      const result = {
        status: 'success',
        message: 'User registered successfully',
        data: {
          email: 'banerjee1@gmail.com',
          firstname: 'g',
          lastname: 'banerjee',
          id: 20,
          accessToken: '',
          tasks: [],
        },
      };

      jest.spyOn(service, 'register').mockResolvedValue(result);

      const registerDto = {
        email: 'john@gmail.com',
        password: 'securePassword',
        firstname: 'John',
        lastname: 'Doe',
      };

      const response = await controller.createUser(registerDto);

      expect(response).toEqual(result);
    });
  });

  describe('POST /signin', () => {
    it('should call usersService.signIn with the correct parameters', async () => {
      const signInDto = { email: 'john@example.com', password: 'password' };
      const result = {
        status: 'success',
        message: 'User logged in successfully',
        accessToken: 'jwt.token',
      };

      jest.spyOn(service, 'signIn').mockResolvedValue(result);

      const response = await controller.signIn(signInDto, {});

      expect(service.signIn).toHaveBeenCalledWith(
        signInDto.email,
        signInDto.password,
      );
      expect(response).toEqual(result);
    });

    it('should return access token and message on successful sign-in', async () => {
      const signInDto = { email: 'john@example.com', password: 'password' };
      const result = {
        status: 'success',
        message: 'User logged in successfully',
        accessToken: 'jwt.token',
      };

      jest.spyOn(service, 'signIn').mockResolvedValue(result);

      const response = await controller.signIn(signInDto, {});

      expect(response).toEqual(result);
    });

    it('should throw UnauthorizedException if credentials are invalid', async () => {
      const signInDto = {
        email: 'john@example.com',
        password: 'wrongpassword',
      };

      jest
        .spyOn(service, 'signIn')
        .mockRejectedValue(
          new UnauthorizedException('Invalid email or password'),
        );

      await expect(controller.signIn(signInDto, {})).rejects.toThrowError(
        new UnauthorizedException('Invalid email or password'),
      );
    });
  });

  describe('POST /signout', () => {
    it('should remove the accessToken from the session', async () => {
      const session = { accessToken: 'jwt.token' };

      const response = await controller.signOut(session);

      expect(session.accessToken).toBeNull();
      expect(response).toEqual({
        status: 'success',
        message: 'You have been signed out successfully.',
      });
    });

    it('should return a success message after signing out', async () => {
      const session = { accessToken: 'jwt.token' };

      const response = await controller.signOut(session);

      expect(response).toEqual({
        status: 'success',
        message: 'You have been signed out successfully.',
      });
    });
  });
});
