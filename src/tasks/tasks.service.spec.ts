import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { Task } from './tasks.entity';
import { User } from '../users/users.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import {
  mockTask,
  mockUser,
  mockCreateTaskDto,
  mockUpdateTaskDto,
} from './task-mock';

describe('TasksService', () => {
  let service: TasksService;
  let taskRepository: Repository<Task>;
  let userRepository: Repository<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: getRepositoryToken(Task),
          useClass: Repository,
        },
        {
          provide: getRepositoryToken(User),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    taskRepository = module.get<Repository<Task>>(getRepositoryToken(Task));
    userRepository = module.get<Repository<User>>(getRepositoryToken(User));
  });

  describe('add', () => {
    it('should throw an error when the user is not found', async () => {
      const userId = 99;
      const { name, priority, dueDate } = mockCreateTaskDto;

      jest.spyOn(userRepository, 'findOne').mockResolvedValue(null);

      await expect(
        service.add(userId, name, priority, dueDate),
      ).rejects.toThrowError(new Error(`User with ID ${userId} not found`));
    });

    it('should add a task successfully when user exists', async () => {
      const userId = 1;
      const { name, priority, dueDate } = mockCreateTaskDto;
      const user = mockUser;

      const task = mockTask('2', user);
      jest.spyOn(userRepository, 'findOne').mockResolvedValue(user);
      jest.spyOn(taskRepository, 'create').mockReturnValue(task);
      jest.spyOn(taskRepository, 'save').mockResolvedValue(task);

      const result = await service.add(userId, name, priority, dueDate);

      expect(result).toEqual({
        message: 'Task added successfully',
        task: {
          id: '2',
          name,
          priority,
          dueDate: new Date(dueDate),
        },
      });
      expect(userRepository.findOne).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(taskRepository.create).toHaveBeenCalledWith({
        name,
        priority,
        dueDate: expect.any(String),
        createdBy: user,
      });
      expect(taskRepository.save).toHaveBeenCalledWith(task);
    });
  });

  describe('updateTask', () => {
    it('should throw an error if task does not exist or does not belong to the user', async () => {
      const taskId = '1';
      const updateData = mockUpdateTaskDto;
      const userId = 1;

      jest.spyOn(taskRepository, 'findOne').mockResolvedValue(null);

      await expect(
        service.updateTask(taskId, updateData, userId),
      ).rejects.toThrowError(
        new NotFoundException('Task not found or does not belong to the user'),
      );
    });

    it('should update a task successfully when task exists and belongs to the user', async () => {
      const taskId = '1';
      const updateData = mockUpdateTaskDto;
      const userId = 1;

      const user = mockUser;
      const task = mockTask(taskId, user);

      jest.spyOn(taskRepository, 'findOne').mockResolvedValue(task);
      jest.spyOn(taskRepository, 'save').mockResolvedValue({
        ...task,
        ...updateData,
      });

      const result = await service.updateTask(taskId, updateData, userId);

      expect(result).toEqual({
        message: 'Task updated successfully',
        task: {
          id: taskId,
          name: updateData.name,
          priority: updateData.priority,
          dueDate: updateData.dueDate,
        },
      });

      expect(taskRepository.findOne).toHaveBeenCalledWith({
        where: { id: taskId },
        relations: ['createdBy'],
      });
      expect(taskRepository.save).toHaveBeenCalledWith({
        ...task,
        ...updateData,
      });
    });
  });

  describe('getTaskById', () => {
    it('should return the task by ID if it belongs to the user', async () => {
      const userId = 1;
      const taskId = '1';
      const task = mockTask(taskId, mockUser);

      jest.spyOn(taskRepository, 'findOne').mockResolvedValue(task);

      const result = await service.getTaskById(taskId, userId);

      expect(result).toEqual(task);
      expect(taskRepository.findOne).toHaveBeenCalledWith({
        where: { id: taskId, createdBy: { id: userId } },
      });
    });

    it('should throw NotFoundException if task is not found or does not belong to the user', async () => {
      const userId = 1;
      const taskId = '1';

      jest.spyOn(taskRepository, 'findOne').mockResolvedValue(null);

      await expect(service.getTaskById(taskId, userId)).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
