import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Param,
  Put,
  Req,
  Delete,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dtos/task.dto';
import { AuthGuard } from '../guards/auth.guard';
import { UpdateTaskDto } from './dtos/task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly taskService: TasksService) {}

  @Post('/')
  @UseGuards(AuthGuard)
  async createTask(@Body() body: CreateTaskDto, @Req() request: any) {
    return this.taskService.add(
      request.userId,
      body.name,
      body.priority,
      body.dueDate,
    );
  }

  @Get('/')
  @UseGuards(AuthGuard)
  async getAllTasks(@Req() request: any) {
    return this.taskService.getAllTasks(request.userId);
  }

  @Get('/:taskId')
  @UseGuards(AuthGuard)
  async getTask(@Param('taskId') taskId: string, @Req() request: any) {
    return this.taskService.getTaskById(taskId, request.userId);
  }

  @Put('/:taskId')
  @UseGuards(AuthGuard)
  async updateTask(
    @Param('taskId') taskId: string,
    @Body() body: UpdateTaskDto,
    @Req() request: any,
  ) {
    return this.taskService.updateTask(taskId, body, request.userId);
  }

  @Delete('/:taskId')
  @UseGuards(AuthGuard)
  async deleteTask(@Param('taskId') taskId: string, @Req() request: any) {
    return this.taskService.deleteTask(taskId, request.userId);
  }
}
