<<<<<<< HEAD
# Todo App

**Version:** `1.0.0`

This is a simple **Todo Application** built using the **NestJS** framework with **PostgreSQL** as the database. The app allows users to manage their tasks efficiently, supporting features like task creation, updating, deletion, user authentication, and secure access.

## Features

- **Create a new task**: Users can create new tasks with a title and description.
- **Update the status of a task**: Users can mark tasks as completed or update other details.
- **Delete tasks**: Users can delete tasks from their list.
- **Persist tasks in PostgreSQL database**: All tasks are stored in a PostgreSQL database.
- **User Sign Up & Sign In**: Users can create accounts and securely log in to the app.
- **JWT Authentication**: Secure access with token-based authentication for protected routes.

## Tech Stack

- **NestJS**: A progressive Node.js framework for building efficient, scalable server-side applications.
- **PostgreSQL**: A powerful, open-source relational database system.
- **TypeScript**: A statically typed superset of JavaScript.
- **JWT (JSON Web Tokens)**: For user authentication and authorization.
- **Bcryptjs**: To hash passwords before storing them in the database.

## Installation

### Prerequisites

1. **Node.js**: Ensure you have Node.js version 22 or later.
2. **PostgreSQL**: Ensure PostgreSQL is installed and running on your machine.
3. **Docker**: Optionally, you can use Docker for database setup.

### Clone the Repository

```bash
git clone https://github.com/ZendaProduct/gourab-assginment-backend-service.git
cd gourab-assginment-backend-service
```

### Install Dependencies

```bash
npm install
```

### Set Up PostgreSQL Database

Ensure that PostgreSQL is running. You can create a database manually or use Docker to set it up.

## ENV

Create a `.env` file in the root of your project and add the required environment variables to configure the PostgreSQL connection and JWT settings

### Start the Application

Now, you can start the application in dev enviroment using:

```bash
npm run start:dev
```

This will run the app on `http://localhost:3000`.

## Swagger API

This will run the app on `http://localhost:3000/api/docs`.

## Dockerization

### To dockerize the application:

- Use DB_HOST=host.docker.internal to allow containers to access services running on the host machine or keep DB_HOST=localhost if not running inside container

### Build and Run Docker Container

```bash
  docker build -t nest-app .
  docker-compose up --build
```

You can now access the app through `http://localhost:3000/`.

### Pushing to Docker Hub Repository

1. **Login to Docker Hub**  
   First, log in to Docker Hub using the following command:

   ```bash
   docker login
   ```

   After running the command, you'll be prompted to enter your Docker Hub credentials. If you're using web-based authentication, follow the instructions in the browser.

2. **Tag the Docker Image**  
   Once logged in, tag your local image with your Docker Hub username and the desired repository name:

   ```bash
   docker tag nest-app <username>/nest-app:latest
   ```

   Replace `<username>` with your Docker Hub username.

3. **Push the Image to Docker Hub**  
   Finally, push the tagged image to your Docker Hub repository:

   ```bash
   docker push <username>/nest-app:latest
   ```

   This will upload your Docker image to your Docker Hub account under the `nest-app` repository.

4. **Docker Image**  
   You can access the Docker image at the following link: [gourabbanerjee05/nest-app on Docker Hub](https://hub.docker.com/r/gourabbanerjee05/nest-app).

## Validation

We have email validation to ensure that users provide a valid email address during sign-up and update operations.

### Protect Routes

To protect routes, you need to pass the JWT token in the `Authorization` header as a Bearer token:

```bash
Authorization: Bearer your-jwt-token-here
```

The `AuthGuard` middleware will ensure that only authenticated users can access these routes.

### Example of a Protected Route

- **GET** `/tasks`: Fetch all tasks (only accessible for authenticated users).

## API Endpoints

### User Authentication Endpoints

- **POST** `/api/users/signup`: Create a new user.
- **POST** `/api/users/signin`: Sign in and get JWT token.
- **POST** `/api/users/signout`: Signout from the application and remove the current session.

### Todo Endpoints

- **GET** `/api/tasks`: Get all tasks (Requires Authentication).
- **POST** `/api/tasks`: Create a new task (Requires Authentication).
- **PUT** `/api/tasks/:id`: Update a task by ID (Requires Authentication).
- **DELETE** `/api/tasks/:id`: Delete a task by ID (Requires Authentication).

# Test Cases

## Test Cases for `Users Service`

### Test Cases for `Register`

1. **should throw BadRequestException if required fields are missing**
2. **should throw BadRequestException for invalid email format**
3. **should throw ConflictException if email already exists**
4. **should return success message on successful registration**

### Test Cases for `SignIn`

1. **should return access token on successful login**
2. **should throw UnauthorizedException if email is not found**
3. **should throw UnauthorizedException if password is incorrect**

## Test Cases for `Users Controller`

### Test Cases for POST /signup

1. **should register a user successfully**

### Test Cases for POST /signin

1. **should call usersService.signIn with the correct parameters**
2. **should return access token and message on successful sign-in**
3. **should throw UnauthorizedException if credentials are invalid**

### Test Cases for POST /signout

1. **should remove the accessToken from the session**
2. **should return a success message after signing out**


## Test Cases for `Tasks Service`

### Test Cases for add

1. **should throw an error when the user is not found**
2. **should add a task successfully when user exists**

### Test Cases for getAllTasks

1. **should return all tasks for the user**

### Test Cases for updateTask

1. **should throw an error if task does not exist or does not belong to the user**
2. **should update a task successfully when task exists and belongs to the user**

### Test Cases for getTaskById

1. **should return the task by ID if it belongs to the user**
2. **should throw NotFoundException if task is not found or does not belong to the user**

### Test Cases for deleteTask

1. **should delete the task if it belongs to the user**
2. **should return a message if task does not belong to the user**


### Test Cases for `Tasks Controller`

### Test Cases for POST /createTask

1. **should call add method of TasksService with correct parameters**

### Test Cases for GET /getAllTasks

1. **should call getAllTasks method of TasksService with correct parameters**

### Test Cases for GET /getTask

1. **should call getTaskById method of TasksService with correct parameters**
2. **should throw NotFoundException if task does not exist**

### Test Cases for PUT /updateTask

1. **should call updateTask method of TasksService with correct parameters**
2. **should throw NotFoundException if task does not exist**

### Test Cases for DELETE /deleteTask

1. **should call deleteTask method of TasksService with correct parameters**
2. **should throw NotFoundException if task does not exist or does not belong to user**

=======
# gourab-assginment-backend-service
This is the backend service of todo application
>>>>>>> origin/main
