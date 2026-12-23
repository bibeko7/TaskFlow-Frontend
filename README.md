# TaskFlow – MERN Stack Task Management Application

TaskFlow is a full-stack task management web application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It helps users organize, manage, and track their daily tasks through a simple and user-friendly interface.

Users can register, securely log in, create tasks, update task details, manage task statuses, set priorities, and delete tasks.

---

## 1. Project Overview

- **Project Name:** TaskFlow
- **Project Type:** Full-Stack Web Application
- **Architecture:** MERN Stack
- **Frontend:** React.js
- **Backend:** Node.js and Express.js
- **Database:** MongoDB

TaskFlow provides a centralized dashboard where users can manage their personal tasks, monitor progress, and organize their daily activities.

## 2. Features and Functionality

### User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and API endpoints.
- Logout functionality.

### Task Management
- Create new tasks.
- View personal tasks.
- Edit existing tasks.
- Delete tasks.
- Update task status.
- Set task priorities.
- Add task descriptions.
- Set task due dates.

### Dashboard
- Organized task management dashboard.
- Task statistics and counters.
- Filter tasks based on status.
- Track pending and completed tasks.
- User-specific task management.

### Security
- Password hashing.
- JWT authentication.
- Protected API routes.
- User-specific task access.
- Input validation.
- CORS configuration.
- Security headers using Helmet.
- API rate limiting.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| JavaScript | Application programming |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | User authentication |
| bcrypt | Password hashing |
| Axios | Frontend-backend API communication |
| Helmet | Security headers |
| CORS | Cross-origin resource sharing |
| Git | Version control |
| GitHub | Source code hosting |
| VS Code | Development environment |
| Code0 | AI-assisted development |

## 4. Application Architecture

TaskFlow follows a client-server architecture using the MERN stack.

### Architecture Diagram

```text
                  USER
                    |
                    v
             REACT FRONTEND
              (Port 5173)
                    |
                    v
             AXIOS API REQUESTS
                    |
                    v
             EXPRESS BACKEND
              (Port 5000)
                    |
                    v
               MIDDLEWARE
          - JWT Authentication
          - Input Validation
          - CORS
          - Security
                    |
                    v
                API ROUTES
          - Authentication
          - Task Management
                    |
                    v
               CONTROLLERS
          - User Registration
          - User Login
          - Create Task
          - Update Task
          - Delete Task
                    |
                    v
                 MONGODB
          - User Collection
          - Task Collection
```

### Project Folder Structure

```text
TaskFlow/
|
|-- Backend/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- .env.example
|   |-- .gitignore
|   |-- package.json
|   |-- server.js
|
|-- Frontend/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- assets/
|   |   |-- api.js
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |-- package.json
|   |-- index.html
|
|-- README.md
```

*Note: The folder structure is representative. Update it if your actual project structure differs.*

### Application Workflow

1. User registers through the React frontend.
2. Frontend sends registration details to the backend.
3. Backend validates the information and hashes the password.
4. User information is stored in MongoDB.
5. User logs in using registered credentials.
6. Backend verifies credentials and generates a JWT.
7. Frontend uses the authentication token for protected requests.
8. Backend verifies the token before allowing task operations.
9. Tasks are stored and retrieved from MongoDB.
10. Users can manage only their own tasks.

## 5. Setup and Installation Instructions

### Prerequisites

Install the following tools:

- Node.js and npm
- MongoDB Atlas account or local MongoDB server
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```powershell
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project folder:

```powershell
cd TaskFlow
```

### Step 2: Install Backend Dependencies

```powershell
cd Backend
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the Backend folder.

```powershell
notepad .env
```

Add the following configuration:

```env
PORT=5000
JWT_SECRET=your_long_random_secret
FRONTEND_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own MongoDB Atlas connection string.

**Important:** Never upload your `.env` file, database password, or JWT secret to GitHub.

### Step 4: Install Frontend Dependencies

Open another PowerShell terminal:

```powershell
cd TaskFlow/Frontend
npm install
```

## 6. Instructions to Run the Application

Both frontend and backend must run simultaneously.

### Start the Backend

Open PowerShell Terminal 1:

```powershell
cd TaskFlow/Backend
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### Start the Frontend

Open PowerShell Terminal 2:

```powershell
cd TaskFlow/Frontend
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use TaskFlow.

### How to Use the Application

1. Open TaskFlow in your browser.
2. Register a new account.
3. Log in using your credentials.
4. Access the dashboard.
5. Create a new task.
6. Add task details, priority, and due date.
7. Update task status as you make progress.
8. Edit or delete tasks when required.
9. Log out when finished.

## 7. Screenshots and Project Demonstration

Application screenshots are stored in the `screenshots` folder.

### Dashboard

![TaskFlow Dashboard](screenshots/dashboard.png)

### Login Page

![TaskFlow Login](screenshots/login.png)

### Registration Page

Add `register.png` to the screenshots folder to display the registration page.

### Task Management

Add `tasks.png` to the screenshots folder to display the task management page.


## 8. AI Development Experience – Using Code0

During the development of TaskFlow, I used Code0 as an AI-assisted development tool to support the software development process.

Code0 helped me understand implementation approaches, generate and improve code, troubleshoot errors, and work more efficiently across the frontend and backend.

I used AI assistance as a development support tool while reviewing, testing, and integrating code into the application.

This experience improved my understanding of full-stack application development, API integration, authentication, debugging, and software project structure.

## 9. Specific Tasks Where I Used Code0

The following are examples of development activities supported by Code0. These should reflect the tasks actually performed during development.

1. **Frontend Development:** Used Code0 to assist with developing React components, page layouts, and the task management dashboard.

2. **Backend API Development:** Used Code0 to assist with Express.js API implementation for user authentication and task management operations.

3. **Authentication Implementation:** Used Code0 to understand and implement JWT-based authentication, protected routes, and password hashing.

4. **API Integration and Debugging:** Used Code0 to troubleshoot frontend-backend communication, API request errors, and integration issues.

5. **Testing and Error Resolution:** Used Code0 to identify potential errors, improve code quality, and troubleshoot issues during application testing.

### What I Learned from AI-Assisted Development

- How to structure a MERN stack application.
- How frontend and backend communicate through REST APIs.
- How to implement user authentication.
- How to connect an application to MongoDB.
- How to debug and resolve development errors.
- How to test application functionality.
- How to use AI tools responsibly as a development assistant.

## Future Enhancements

- Task search functionality.
- Email notifications and reminders.
- Task categories and labels.
- Calendar-based task management.
- User profile management.
- Dark mode.
- Production deployment.

## Conclusion

TaskFlow demonstrates the development of a full-stack task management application using the MERN stack.

The project provides practical experience in frontend development, backend API development, database integration, authentication, application security, and AI-assisted software development.

It also demonstrates how modern development tools and AI assistance can support the process of building, testing, and improving a real-world web application.

---

**Developed as a MERN Stack Full-Stack Development Project.**