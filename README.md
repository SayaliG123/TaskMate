# TaskMate – Student Task Manager

## Live Demo

**Live Website:** [TaskMate](https://task-mate-green-chi.vercel.app/)
## 1. Project Overview

TaskMate is a Student Task Manager developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

It helps students organize and manage their academic and extracurricular activities in one place.

Students can create tasks, view their tasks, update task details, and delete tasks. The application also provides task categorization, priority levels, status tracking, and input validation.

## 2. Problem Statement

Students often have to manage multiple academic responsibilities and extracurricular activities simultaneously. Keeping track of assignments, practicals, examinations, dance practices, sports, and other activities can become difficult.

TaskMate aims to provide a simple platform where students can organize these responsibilities and manage their tasks efficiently.

## 3. Features

- Add new tasks.
- View all saved tasks.
- Edit existing tasks.
- Delete tasks.
- Categorize tasks as Academic or Extracurricular.
- Set task priority: Low, Medium, or High.
- Track task status: Pending, In Progress, or Completed.
- Set due dates.
- Specify activity type and schedule for extracurricular tasks.
- Validate user inputs.
- Store task information in MongoDB using a connection string (e.g., MongoDB Atlas).
## 4. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Database |
| Express.js | Backend framework |
| React.js | Frontend |
| Node.js | JavaScript runtime |
| Mongoose | MongoDB object modelling |
| CSS | Frontend styling |
| Git and GitHub | Version control |

## 5. Project Structure

```text
TaskMate/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 6. Task Categories

### Academic Tasks
Used for managing assignments, practicals, examinations, and projects.

### Extracurricular Tasks
Used for managing activities such as:
- Dance
- Drama
- Sports
- NSS
- Music
- Other activities

Extracurricular tasks require an activity type, start time, and end time.

## 7. Validation and Error Handling

The application includes the following validations:

- Task category must be Academic or Extracurricular.
- Extracurricular tasks must have an activity type.
- Extracurricular tasks must have a start time and end time.
- End time must be later than start time.
- Invalid task data is rejected with appropriate error responses.

## 8. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/SayaliG123/TaskMate.git
cd TaskMate
```

### Step 2: Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your MongoDB Atlas connection string. Do not upload your `.env` file to GitHub.

Start the backend:

```bash
node server.js
```

### Step 3: Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173/
```

## 9. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve all tasks |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 10. Testing

The following operations were tested:

- Creating Academic tasks.
- Creating Extracurricular tasks.
- Retrieving saved tasks.
- Updating existing tasks.
- Deleting tasks.
- Checking validation for missing extracurricular details.
- Checking invalid activity time ranges.
- Checking invalid update requests.

Both successful operations and invalid inputs were tested using PowerShell API requests and the application frontend.

## 11. AI Tool Usage – CodeZero

CodeZero AI IDE was used as a development assistant during the development of TaskMate.

It helped with the following activities:

**1. Backend Development**
- Implementing CRUD API routes for task management.
- Implementing validation rules for Academic and Extracurricular tasks.
- Improving backend error handling and validation responses.

**2. Git and GitHub Version Control**
- Visualizing Git branches and commit history using the Graph view.
- Viewing local and remote branches.
- Monitoring modified and untracked project files.
- Assisting with Git operations such as staging, committing, and pushing changes to GitHub.

**CodeZero Git Branch Visualization**

![CodeZero Git Branch Visualization](Screenshots/codezero-git-branches.png)

The generated code and suggested changes were reviewed, tested, and verified independently through API requests and frontend operations.

## 12. Future Enhancements

- User authentication and individual student accounts.
- Dashboard with task statistics.
- Task search and filtering.
- Notifications and reminders.
- Improved responsive design.

## 13. Author

Developed as a MERN Stack project for academic assignment purposes.

**GitHub Repository:**  
https://github.com/SayaliG123/TaskMate

## 14. Application Screenshots

### TaskMate Home Page

![TaskMate Home Page](Screenshots/taskmate-home.png)

## 15. Project Architecture

The following diagram shows how the frontend, backend, and database interact in TaskMate.

![TaskMate Architecture](Screenshots/taskmate-architecture.png)