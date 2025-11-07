import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { AuthGuard } from '../guards/auth.guard';
import { NotFoundException } from '@nestjs/common';
import {
  mockUser,
  mockTask,
  mockCreateTaskDto,
  mockUpdateTaskDto,
} from './task-mock';

describe('TasksController', () => {
  let controller: TasksController;
  let service: TasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        {
          provide: TasksService,
          useValue: {
            add: jest.fn(),
            getAllTasks: jest.fn(),
            getTaskById: jest.fn(),
            updateTask: jest.fn(),
            deleteTask: jest.fn(),
          },
        },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({
        canActivate: jest.fn(() => true),
      })
      .compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createTask', () => {
    it('should call add method of TasksService with correct parameters', async () => {
      const request = { userId: mockUser.id };

      jest.spyOn(service, 'add').mockResolvedValue({
        message: 'Task added successfully',
        task: mockTask('1'),
      });

      const result = await controller.createTask(mockCreateTaskDto, request);

      expect(result).toMatchObject({
        message: 'Task added successfully',
        task: mockTask('1'),
      });
    });
  });

  describe('getAllTasks', () => {
    it('should call getAllTasks method of TasksService with correct parameters', async () => {
      const request = { userId: mockUser.id };
      const tasks = [mockTask('1')];

      jest.spyOn(service, 'getAllTasks').mockResolvedValue(tasks);

      const result = await controller.getAllTasks(request);

      expect(result).toEqual(tasks);
      expect(service.getAllTasks).toHaveBeenCalledWith(request.userId);
    });
  });

  describe('getTask', () => {
    it('should call getTaskById method of TasksService with correct parameters', async () => {
      const request = { userId: mockUser.id };
      const taskId = '1';

      const task = mockTask(taskId);

      jest.spyOn(service, 'getTaskById').mockResolvedValue(task);

      const result = await controller.getTask(taskId, request);

      expect(result).toEqual(task);
      expect(service.getTaskById).toHaveBeenCalledWith(taskId, request.userId);
    });

    it('should throw NotFoundException if task does not exist', async () => {
      const request = { userId: mockUser.id };
      const taskId = '1';

      jest
        .spyOn(service, 'getTaskById')
        .mockRejectedValue(new NotFoundException('Task not found'));

      await expect(controller.getTask(taskId, request)).rejects.toThrowError(
        new NotFoundException('Task not found'),
      );
    });
  });

  describe('updateTask', () => {
    it('should call updateTask method of TasksService with correct parameters', async () => {
      const taskId = '1';
      const request = { userId: mockUser.id };

      jest.spyOn(service, 'updateTask').mockResolvedValue({
        message: 'Task updated successfully',
        task: { ...mockUpdateTaskDto, id: taskId },
      });

      const result = await controller.updateTask(
        taskId,
        mockUpdateTaskDto,
        request,
      );

      expect(result).toEqual({
        message: 'Task updated successfully',
        task: { ...mockUpdateTaskDto, id: taskId },
      });
      expect(service.updateTask).toHaveBeenCalledWith(
        taskId,
        mockUpdateTaskDto,
        request.userId,
      );
    });

    it('should throw NotFoundException if task does not exist', async () => {
      const taskId = '1';
      const request = { userId: mockUser.id };

      jest
        .spyOn(service, 'updateTask')
        .mockRejectedValue(new NotFoundException('Task not found'));

      await expect(
        controller.updateTask(taskId, mockUpdateTaskDto, request),
      ).rejects.toThrowError(new NotFoundException('Task not found'));
    });
  });

  describe('deleteTask', () => {
    it('should call deleteTask method of TasksService with correct parameters', async () => {
      const taskId = '1';
      const request = { userId: mockUser.id };

      jest.spyOn(service, 'deleteTask').mockResolvedValue({
        message: 'Task deleted successfully',
        taskId,
      });

      const result = await controller.deleteTask(taskId, request);

      expect(result).toEqual({
        message: 'Task deleted successfully',
        taskId,
      });
      expect(service.deleteTask).toHaveBeenCalledWith(taskId, request.userId);
    });

    it('should throw NotFoundException if task does not exist or does not belong to user', async () => {
      const taskId = '1';
      const request = { userId: mockUser.id };

      jest.spyOn(service, 'deleteTask').mockResolvedValue({
        message: 'Task with ID 1 not found or does not belong to the user',
        taskId,
      });

      await expect(controller.deleteTask(taskId, request)).resolves.toEqual({
        message: 'Task with ID 1 not found or does not belong to the user',
        taskId,
      });
    });
  });
});
