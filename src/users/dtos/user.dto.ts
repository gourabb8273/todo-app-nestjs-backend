import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class RegisterUserDto {
  @ApiProperty({
    description: 'The email of the user',
    default: 'john@gmail.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Password for the account',
    default: 'John@123',
  })
  @IsString()
  password: string;

  @ApiProperty({
    description: 'First Name of the user',
    default: 'John',
  })
  @IsString()
  firstname: string;

  @ApiProperty({
    description: 'Last Name of the user',
    default: 'Wick',
  })
  @IsString()
  lastname: string;
}

export class SignInUserDto {
  @ApiProperty({
    description: 'Email of the user',
    default: 'john@gmail.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Password for the account',
    default: 'John@123',
  })
  @IsString()
  password: string;
}
