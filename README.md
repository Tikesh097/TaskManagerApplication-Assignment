# Task Management React Web Application

## Application Overview

This project is a **Task Management Web Application** built using **React (Vite) and Tailwind CSS**.
The application allows users to efficiently manage tasks by creating, updating, deleting, and organizing them across different workflow stages.

The application follows a **Kanban-style task board** with three task lists:

* **To Do**
* **In Progress**
* **Done**

Users can easily move tasks between these lists to track their progress. Additionally, the application provides the ability to **export all tasks to an Excel file** for external use.

---

## Features

### 1. Add Task

Users can create a new task using the input field.
New tasks are automatically added to the **To Do** list.

### 2. Update Task

Tasks can be edited to update their title or information.

### 3. Delete Task

Users can remove tasks from the board when they are no longer needed.

### 4. Move Tasks Between Lists

Tasks can be moved between different workflow stages:

* To Do → In Progress
* In Progress → Done
* Done → Other lists if needed

This helps users track task progress visually.

### 5. Export Tasks to Excel

Users can export the entire task list into an **Excel (.xlsx) file** using the **Export to Excel** button.

---

## Technology Stack

**Frontend**

* React (Vite)
* JavaScript (ES6)
* Tailwind CSS

**Libraries Used**

* `xlsx` → Excel file generation
* `file-saver` → Download Excel file

---

## Project Structure

```
src
│
├── components
│   ├── TaskCard.jsx
│   ├── TaskColumn.jsx
│   ├── TaskForm.jsx
│   └── ExportButton.jsx
│
├── utils
│   └── exportExcel.js
│
├── App.jsx
├── main.jsx
└── index.css
```

### Component Responsibilities

**TaskForm**

* Handles adding new tasks.

**TaskColumn**

* Displays tasks belonging to a specific status.

**TaskCard**

* Displays individual task information.
* Allows editing, deleting, and moving tasks.

**ExportButton**

* Exports task data into an Excel file.

**exportExcel.js**

* Utility function to generate and download Excel files.

---

## How to Run the Application Locally

### 1. Clone the Repository

```
git clone https://github.com/Tikesh097/TaskManagerApplication-Assignment
```

### 2. Navigate to the Project Folder

```
cd task-manager
```

### 3. Install Dependencies

```
npm install
```

### 4. Start Development Server

```
npm run dev
```

### 5. Open the Application

```
http://localhost:5173
```

---


## Future Improvements

Possible enhancements for future versions:

* Drag and drop task movement
* Task descriptions and due dates
* LocalStorage persistence
* User authentication
* Backend API integration
* Dark mode support

---

## Author

**Name:** Tikesh Aswale
**Role:** Full Stack Developer

---
