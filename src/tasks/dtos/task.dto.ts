import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsInt,
  IsDateString,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';

export class CreateTaskDto {
  @ApiProperty({
    description: 'The name of the task',
    example: 'Complete NestJS API',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Due date for the task in ISO format',
    example: '2025-02-14T23:59:59Z',
  })
  @IsDateString()
  @IsNotEmpty()
  dueDate: string;

  @ApiProperty({
    description: 'Priority of the task (1 = Low, 2 = Medium, 3 = High)',
    example: 2,
  })
  @IsInt()
  @IsNotEmpty()
  priority: number;
}

export class UpdateTaskDto {
  @ApiProperty({
    description: 'The name of the task',
    example: 'Complete NestJS API',
    required: false,
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({
    description: 'Due date for the task in ISO format',
    example: '2025-02-14T23:59:59Z',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  dueDate?: Date;

  @ApiProperty({
    description: 'Priority of the task (1 = Low, 2 = Medium, 3 = High)',
    example: 2,
    required: false,
  })
  @IsInt()
  @IsOptional()
  priority?: number;
}
