# Zeitplan Manager

**Zeitplan Manager** is a scheduling platform designed to help organizers efficiently manage and showcase schedules for users and teams. It empowers administrators to seamlessly create, modify, and display events such as competitions, meetings, and other time-sensitive activities. In addition, the platform includes a robust ticketing system, allowing users to easily communicate with organizers for support and assistance.

![image info](assets\Login-page.png)
![image info](assets\Schedule-page.png)
![image info](assets\Ticket-page.png)

## Table of Contents
1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Installing](#installing)
4. [API Documentaion](#api-documentation)
5. [Testing](#testing)
6. [Linting](#linting)
7. [Contributors](#contributors)

## Features
- **JWT Authentication** for secure user access.
- **User Management** (Admin can create, update, and delete users).
- **Schedule Management** (CRUD for Admin, Read-only for Users).
- **Ticket System** for user support and admin responses.
- **Real-time Notifications** for schedule updates and ticket status.
- **Activity Logs** to track system actions.
- **Export to PDF** for downloading schedules.

## Tech Stack
- **Backend:** Express (Node.js)
- **Frontend:** React
- **Database:** MongoDB
- **DevOps:** Docker, GitLab CI/CD
- **Testing Framework**: Jest
- **UI Library**: ShadCn
- **Code Quality Tools**: ESLint

## Installing

### Prerequisites

To run this project, you need to have the following software installed on your system:

- Node.js
- npm (Node Package Manager)

You can download and install Node.js and npm from the [Node.js official site](https://nodejs.org/).

### Run app with Docker

1. Clone the git repository:
    ```bash
    git clone https://code.fbi.h-da.de/stthdinhh/fwe-project-zeitplan-manager.git
    ```

2. Navigate to the project directory and build the Docker containers:
    ```bash
    docker-compose up --build
    ```
  

### Run app locally

1. Clone the git repository:
    ```bash
    git clone https://code.fbi.h-da.de/stthdinhh/fwe-project-zeitplan-manager.git
    ```

2. Navigate to the backend directory and install the necessary packages:
    ```bash
    cd backend
    npm install
    ```
3. Copy **.env.example** to **.env** and configure your environment settings.

4. Build and run the backend:
    ```bash
    npm run build
    npm run start
    ```

5. Navigate to the frontend directory and install the necessary packages:
    ```bash
    cd ../frontend
    npm install -g pnpm   
    pnpm install --frozen-lockfile
    ```

6. Run frontend:
    ```bash
    npm run dev
    ```

### Port
The backend will be available at [http://localhost:4000](http://localhost:4000).  
The frontend will be available at [http://localhost:5173](http://localhost:5173).

Ensure that the relevant ports are free on your system.

## API Documentation

### Endpoints

#### Authentification
- **POST /auth/login**: Login with a username and password. Returns a user ID upon successful login.
- **POST /auth/logout**: Logs out the user.

#### User
- **GET /users**: Retrieves all users. Accessible by Admin only.

- **PUT /users/{userId}**: Updates user information (username, password, and role). Accessible by Admin only.

- **GET /users/{userId}**: Retrieves a user by ID. Accessible by both Admin and User.

- **DELETE /users/{userId}**: Deletes a user by ID. Accessible by Admin only.

- **POST /users**: Creates a new user. Accessible by Admin only.

#### Schedule
- **GET /schedules**: Retrieves all schedules. Accessible by Admin only.

- **GET /schedules/{scheduleId}**: Retrieves a schedule by ID. Accessible by both Admin and User.

- **PUT /schedules/{scheduleId}**: Updates a schedule by ID. Accessible by Admin only.

- **DELETE /schedules/{scheduleId}**: Deletes a schedule by ID. Accessible by Admin only.

- **POST /schedules**: Creates a new schedule. Accessible by Admin only.

#### Ticket
- **GET /tickets**: Retrieves all tickets. Accessible by Admin only.

- **POST /tickets**: Creates a new ticket. Accessible by both Admin and User.

#### Log
- **GET /logs**: Retrieves all activity logs. Accessible by Admin only.

### Data Models

#### User

- `_id`: ObjectId
- `username`: string
- `password`: string (hashed)
- `role`: string (admin/user)
- `created_at`: Date

#### Schedule

- `_id`: ObjectId
- `participants`: ObjectId[]
- `title`: 	string
- `description`: string
- `start_time`: Date
- `end_time`: Date
- `location`: string
- `created_at`: Date
- `created_by`: ObjectId

#### Ticket
- `_id`: 	ObjectId
- `title`: string
- `description`: string
- `created_by`: ObjectId
- `status`: string (open/closed)
- `created_at`: Date
- `assigned_at`: ObjectId

#### Message
- `_id`: ObjectId
- `ticket`: ObjectId
- `sender`: ObjectId
- `message`: string
- `created_at`: Date
- `created_by`: ObjectId

#### Log
- `_id`: ObjectId
- `timestamp`: Date
- `user_id`: ObjectId
- `target_id`: ObjectId
- `endpoint`: string
- `http_method`: string
- `http_status`: string
- `response`: string

## Testing
The project includes automated tests for the backend using Jest. To run the tests, use the following command:

```bash
cd backend
npm install
npm run test
```
## Linting
We use ESLint for maintaining code quality.

To run linting for the backend, use:
```bash
cd backend
npm install
npm run lint
```
To run linting for the frontend, use:
```bash
cd ../frontend
pnpm install --frozen-lockfile
npm run lint
```
## Contributors
- The Huy Dinh
- Verrell Vimalaputra
- Seifeddine Ben Abba
- Huong Ly Nguyen
