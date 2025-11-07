export const mockUser = {
  id: 1,
  email: 'john@gmail.com',
  firstname: 'John',
  lastname: 'Doe',
  password: 'password123',
  createdAt: new Date(),
  updatedAt: new Date(),
  accessToken: 'someAccessToken',
  tasks: [],
};

export const mockTask = (
  taskId: string,
  user = mockUser,
  name = 'Task ' + taskId,
  priority = 2,
) => ({
  id: taskId,
  name: name,
  priority: priority,
  dueDate: new Date('2025-04-01'),
  createdBy: user,
  createdAt: new Date('2025-04-01'),
  updatedAt: new Date('2025-04-01'),
});

export const mockCreateTaskDto = {
  name: 'Task 2',
  priority: 2,
  dueDate: new Date('2025-04-01').toISOString(),
};

export const mockUpdateTaskDto = {
  name: 'Updated Task',
  priority: 3,
  dueDate: new Date('2025-06-01'),
};
