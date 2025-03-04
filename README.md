# Zeitplan Manager

**Zeitplan Manager** is a scheduling platform designed to help organizers efficiently manage and showcase schedules for users and teams. It empowers administrators to seamlessly create, modify, and display events such as competitions, meetings, and other time-sensitive activities. In addition, the platform includes a robust ticketing system, allowing users to easily communicate with organizers for support and assistance.
![Login Page](assets/Login-Page-.png)
![Schedule Page](assets/Schedule-Page.png)
## Table of Contents
1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Installing](#installing)
4. [API Documentaion](#api-documentation)
5. [Testing](#testing)
6. [Linting](#linting)
8. [Contributors](#contributors)

## Features
- **JWT Authentication**:  Secure user authentication using JSON Web Tokens, ensuring only verified users can access protected resources.
- **User Management**:  Admins can create, update, delete, and manage user accounts and roles, maintaining a secure and organized platform.
![Profile Page](assets/Profile-Page-.png)
- **Schedule Management**: Admins can fully manage events (create, edit, delete), while users have read-only access to view schedules.
![Schedule Page](assets/Schedule-Page.png)
- **Ticket System**: Users can submit support tickets, and admins can assign, respond to, and update ticket statuses for efficient issue resolution.
![Ticket Page](assets/Ticket-Page.png)
- **Activity Logs**: Tracks system actions for auditing and monitoring, ensuring transparency and accountability.
![Log Page](assets/Log-Page-.png)
- **Export to PDF**:  Allows users to download and share schedules as PDF files for easy offline access. A PDF will look like this
![PDF File Example](assets/PDF-File.png)
-**Add to phone's calender**: Users can easily add events from the schedule directly to their phone's calendar by clicking the Subscribe button on the Schedule page. Detailed instructions will guide users through the process.

## Tech Stack
- **Backend:** Express (Node.js)
- **Frontend:** React
- **Database:** MongoDB with Atlas cluster
- **DevOps:** Docker, GitLab CI/CD
- **Testing Framework**: Jest
- **UI Library**: ShadCn, Tailwind CSS
- **Code Quality Tools**: ESLint

## Installing

### Prerequisites

To run this project, you need to have the following software installed on your system:

- Node.js
- npm (Node Package Manager)

or
- Docker

You can download and install Node.js and npm from the [Node.js official site](https://nodejs.org/) and Docker by following the instructions on the Docker official site [Docker official site](https://www.docker.com/products/docker-desktop/) .

### Run app with Docker

1. Clone the git repository:
    ```bash
    git clone https://code.fbi.h-da.de/stthdinhh/fwe-project-zeitplan-manager.git
    ```

2. Navigate to the project directory and build the Docker containers:
    ```bash
    docker compose up --build -d
    ```
The backend will be available at [http://localhost:4000](http://localhost:4000).  
The frontend will be available at [http://localhost:3000](http://localhost:3000).

Ensure that the relevant ports are free on your system.

### Run app for local development

1. Clone the git repository:
    ```bash
    git clone https://code.fbi.h-da.de/stthdinhh/fwe-project-zeitplan-manager.git
    ```
2. Navigate to backend directory 
    ```bash
    cd backend
    ```
    and create a .env file with following variables:
    ```bash
    MONGODB_URI=mongodb+srv://dinhthehuy51:Fti1IFCod4sKIjBQ@cluster0.c6phl.mongodb.net/
    JWT_SECRET=my_secret_key
    NODE_ENV=development
    ```
3. Navigate to frontend directory 
    ```bash
    cd ../frontend
    ```
    and create a .env file with following variables:
    ```bash
    VITE_API_URL=http://localhost:4000
    ```

4. Install necessary packages and run both backend and frontend at project directory:
    ```bash
    cd ..
    npm install .
    npm run start
    ```

The backend will be available at [http://localhost:4000](http://localhost:4000).  
The frontend will be available at [http://localhost:5173](http://localhost:5173).

Ensure that the relevant ports are free on your system.
### Sample Accounts for Testing
1. Admin account:
- **username**: `admin`
- **password**: `admin123`
2. User account:
- **username**: `user`
- **password**: `user123`

These accounts are provided for testing purposes, allowing you to explore the platform's features from both administrative and user perspectives.
### Stop running the app
To stop the app when running with Docker:
```bash
docker compose down
```

To stop the app when running it locally (both backend and frontend):
Press `Ctrl + C` inside running terminal to stop the backend and frontend server.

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
The project includes automated tests for the backend using Jest. To run the tests, use the following command at project directory:

```bash
npm run test:backend
```
## Linting
We use ESLint for maintaining code quality.

To run linting for both backend and frontend, use this command at project directory:
```bash
npm run lint
```
## Contributors
- The Huy Dinh
- Verrell Vimalaputra
- Seifeddine Ben Abda
- Huong Ly Nguyen
