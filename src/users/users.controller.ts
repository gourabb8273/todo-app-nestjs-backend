import { Controller, Session, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { RegisterUserDto, SignInUserDto } from './dtos/user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('/signup')
  async createUser(@Body() body: RegisterUserDto) {
    const user = await this.usersService.register(
      body.email,
      body.password,
      body.firstname,
      body.lastname,
    );
    return user;
  }

  @Post('/signin')
  async signIn(@Body() body: SignInUserDto, @Session() session: any) {
    const { email, password } = body;
    const response = await this.usersService.signIn(email, password);
    session.accessToken = response.accessToken;
    return response;
  }

  @Post('/signout')
  signOut(@Session() session: any) {
    session.accessToken = null;
    return {
      status: 'success',
      message: 'You have been signed out successfully.',
    };
  }
}
