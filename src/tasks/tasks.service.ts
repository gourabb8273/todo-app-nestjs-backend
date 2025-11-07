import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/users.entity';
import { Task } from '../tasks/tasks.entity';
import { UpdateTaskDto } from './dtos/task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}

  /**
   * Adds a new task for the given user.
   * @param userId - The ID of the user creating the task.
   * @param title - The title of the task.
   * @param priority - The priority level of the task.
   * @param dueDate - Optional due date for the task.
   * @returns The newly created task.
   */
  async add(
    userId: number,
    title: string,
    priority: number,
    dueDate?: string,
  ): Promise<{ message: string; task: Partial<Task> }> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new Error(`User with ID ${userId} not found`);
    }
    const task = this.taskRepository.create({
      name: title,
      priority,
      dueDate,
      createdBy: user,
    });
    const response = await this.taskRepository.save(task);
    return {
      message: 'Task added successfully',
      task: {
        id: response.id,
        name: response.name,
        priority: response.priority,
        dueDate: response.dueDate,
      },
    };
  }

  /**
   * Fetches all tasks assigned to a specific user.
   * @param userId - The ID of the user whose tasks are to be fetched.
   * @returns A list of tasks for the specified user.
   */
  async getAllTasks(userId: number): Promise<Task[]> {
    return this.taskRepository.find({ where: { createdBy: { id: userId } } });
  }

  /**
   * Updates the task with the given taskId.
   * @param taskId - The ID of the task to be updated.
   * @param updateData - The new data to update the task with.
   * @returns The updated task.
   */
  async updateTask(
    taskId: string,
    updateData: UpdateTaskDto,
    userId: number,
  ): Promise<{ message: string; task: Partial<Task> }> {
    const task = await this.taskRepository.findOne({
      where: { id: taskId },
      relations: ['createdBy'],
    });

    if (!task || task.createdBy.id !== userId) {
      throw new NotFoundException(
        'Task not found or does not belong to the user',
      );
    }

    if (updateData.name) task.name = updateData.name;
    if (updateData.priority) task.priority = updateData.priority;
    if (updateData.dueDate) task.dueDate = updateData.dueDate;

    const updatedTask = await this.taskRepository.save(task);

    return {
      message: 'Task updated successfully',
      task: {
        id: taskId,
        name: updatedTask.name,
        priority: updatedTask.priority,
        dueDate: updatedTask.dueDate,
      },
    };
  }

  /**
   * Get a task by ID for the authenticated user
   * @param taskId - The ID of the task
   * @param userId - The ID of the authenticated user
   * @returns The task if found, or null if the task doesn't belong to the user
   */
  async getTaskById(taskId: string, userId: number) {
    const task = await this.taskRepository.findOne({
      where: { id: taskId, createdBy: { id: userId } },
    });

    if (!task) {
      throw new NotFoundException(
        'Task not found or does not belong to the user',
      );
    }
    return task;
  }

  /**
   * Deletes a task by its ID.
   * @param taskId - The ID of the task to be deleted.
   * @returns A confirmation message indicating the task was deleted.
   */
  async deleteTask(
    taskId: string,
    userId: number,
  ): Promise<{ message: string; taskId: string }> {
    const task = await this.taskRepository.findOne({
      where: { id: taskId },
      relations: ['createdBy'],
    });

    if (!task || task.createdBy.id !== userId) {
      return {
        message: `Task with ID ${taskId} not found or does not belong to the user`,
        taskId,
      };
    }

    await this.taskRepository.remove(task);

    return {
      message: `Task with ID ${taskId} successfully deleted`,
      taskId,
    };
  }
}
