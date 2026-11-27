

**# Student Task Manager**



**## Project Overview**



**Student Task Manager is a simple full-stack web application designed to help students manage their daily tasks efficiently.**



**The application allows users to add new tasks, view their task list, mark tasks as completed, and delete tasks. It provides a simple and user-friendly interface for organizing daily study activities.**



**This project was developed as a beginner-level full-stack web development project to understand the working of frontend, backend, APIs, and database integration.**



**## Features**



**- Add new tasks**

**- View all tasks**

**- Mark tasks as completed**

**- Mark completed tasks as incomplete**

**- Delete tasks**

**- Store tasks permanently using SQLite database**

**- Simple and responsive user interface**

**- Backend API integration**



**## Technologies Used**



**### Frontend**

**- HTML5**

**- CSS3**

**- JavaScript**



**### Backend**

**- Node.js**

**- Express.js**



**### Database**

**- SQLite**

**- better-sqlite3**



**### Development Tools**

**- Visual Studio Code**

**- npm**

**- GitHub**



**## Project Structure**



**```text**

**student-task-manager/**

**│**

**├── public/**

**│   ├── index.html**

**│   ├── style.css**

**│   └── script.js**

**│**

**├── server.js**

**├── package.json**

**├── package-lock.json**

**├── tasks.db**

**└── README.md**

**```**



**## Project Working**



**The project follows a simple client-server architecture.**



**1. The user interacts with the frontend website.**

**2. JavaScript sends requests to the backend using the Fetch API.**

**3. The Express.js server receives and processes the requests.**

**4. The backend communicates with the SQLite database.**

**5. The database stores, updates, retrieves, or deletes task information.**

**6. The frontend displays the updated task list.**



**## API Endpoints**



**The application provides the following REST API endpoints:**



**| Method | Endpoint | Description |**

**|--------|----------|-------------|**

**| GET | `/api/tasks` | Retrieve all tasks |**

**| POST | `/api/tasks` | Add a new task |**

**| PUT | `/api/tasks/:id` | Update task completion status |**

**| DELETE | `/api/tasks/:id` | Delete a task |**



**## Database Structure**



**The application uses SQLite to store task information.**



**### Table: tasks**



**| Column | Data Type | Description |**

**|--------|-----------|-------------|**

**| id | INTEGER | Unique task ID |**

**| title | TEXT | Task title |**

**| completed | INTEGER | Task completion status |**



**The `id` column is automatically generated.**



**The `completed` column stores:**

**- `0` for incomplete tasks**

**- `1` for completed tasks**



**The database table is created automatically when the server starts.**



**## Installation and Setup**



**Follow these steps to run the project on your local machine.**



**### Prerequisites**



**Make sure the following software is installed:**



**- Node.js (LTS version)**

**- npm**

**- Visual Studio Code or any code editor**

**- Web browser**



**### Step 1: Clone the Repository**



**```bash**

**git clone https://github.com/YOUR-USERNAME/student-task-manager.git**

**```**



**Replace `YOUR-USERNAME` with your GitHub username.**



**### Step 2: Open the Project Folder**



**```bash**

**cd student-task-manager**

**```**



**### Step 3: Install Dependencies**



**```bash**

**npm install**

**```**



**This command installs the required packages, including Express.js and better-sqlite3.**



**### Step 4: Start the Server**



**```bash**

**node server.js**

**```**



**After starting the server, the following message will appear:**



**```text**

**Server running at http://localhost:3000**

**```**



**### Step 5: Open the Application**



**Open your web browser and visit:**



**http://localhost:3000**



**The Student Task Manager application will be available in your browser.**



**## How to Use**



**1. Open the application in your browser.**

**2. Enter a task in the input box.**

**3. Click the Add Task button.**

**4. The task will appear in the task list.**

**5. Click on a task to mark it as completed or incomplete.**

**6. Click the Delete button to remove a task.**



**Tasks are stored in the SQLite database and remain available after refreshing the page.**



**## Learning Objectives**



**This project helped me understand:**



**- Basics of frontend web development**

**- Creating web pages using HTML and CSS**

**- Handling user interactions using JavaScript**

**- Creating a backend server using Node.js**

**- Working with Express.js**

**- Creating and using REST APIs**

**- Connecting a backend with a database**

**- Performing CRUD operations**

**- Managing project dependencies using npm**

**- Uploading and managing source code on GitHub**



**## Future Improvements**



**The project can be improved by adding the following features:**



**- User registration and login**

**- Individual task lists for different users**

**- Task deadlines and reminders**

**- Task categories and priorities**

**- Search and filter functionality**

**- Edit task functionality**

**- Dashboard with task statistics**

**- Deployment to a cloud hosting platform**



**## Project Purpose**



**The main purpose of this project is to provide students with a simple tool for managing their daily study tasks while demonstrating the fundamental concepts of full-stack web development.**



**## Author**



**Developed as a beginner full-stack web development project.**



**## License**



**This project is open-source and available for educational and learning purposes.**



