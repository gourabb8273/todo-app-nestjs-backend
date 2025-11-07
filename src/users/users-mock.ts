export const mockUser = {
  id: 1,
  email: 'john@example.com',
  firstname: 'John',
  lastname: 'Doe',
  password: 'password123',
  createdAt: new Date(),
  updatedAt: new Date(),
  accessToken: 'someAccessToken',
  tasks: [],
};

export const mockCreateUserDto = {
  email: 'john@example.com',
  password: 'password123',
  firstname: 'John',
  lastname: 'Doe',
};

export const mockLoginUserDto = {
  email: 'john@example.com',
  password: 'password123',
};
