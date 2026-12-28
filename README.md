# 🚀 Simple REST API – Student Management System

<p align="center">
  <b>A Beginner-Friendly REST API built with Node.js and Express.js</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Runtime-green?logo=node.js" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-Framework-black?logo=express" alt="Express.js"/>
  <img src="https://img.shields.io/badge/JavaScript-Language-yellow?logo=javascript" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Postman-API_Testing-orange?logo=postman" alt="Postman"/>
</p>

---

## 📌 About The Project

The **Simple REST API – Student Management System** is a beginner-level backend development project created using Node.js and Express.js.

This application allows users to manage student records through RESTful API endpoints.

It supports all four basic CRUD operations:

- **Create:** Add new student records.
- **Read:** Retrieve all student records.
- **Update:** Modify existing student details.
- **Delete:** Remove student records.

The API is tested using Postman.

## 🎯 Project Objectives

- Understand REST API fundamentals.
- Learn Node.js and Express.js.
- Implement CRUD operations.
- Handle HTTP requests and responses.
- Work with JSON data.
- Test API endpoints using Postman.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend web framework |
| JavaScript | Programming language |
| Postman | API testing tool |
| JSON | Data exchange format |

## 📂 Project Folder Structure

```text
Simple-REST-API/
│
├── screenshots/
│   ├── GET.png
│   ├── POST.png
│   ├── PUT.png
│   ├── DELETE.png
│   └── FINAL-GET.png
│
├── node_modules/
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open Project Folder

```bash
cd Simple-REST-API
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Server

```bash
node server.js
```

### Step 5: Server URL

```text
http://localhost:3001
```

Expected terminal output:

```text
Server running at http://localhost:3001
```

## 🔄 API Workflow Diagram

```mermaid
flowchart TD
    A[Client / Postman] --> B[Express Server]
    B --> C{HTTP Request}
    C -->|GET| D[Read Students]
    C -->|POST| E[Add Student]
    C -->|PUT| F[Update Student]
    C -->|DELETE| G[Delete Student]
    D --> H[Student Array]
    E --> H
    F --> H
    G --> H
    H --> I[JSON Response]
    I --> A
```

## 🌐 API Endpoints

**Base URL:**

```text
http://localhost:3001
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Retrieve all students |
| POST | `/students` | Add a new student |
| PUT | `/students/:id` | Update student details |
| DELETE | `/students/:id` | Delete a student |

## 🧪 API Testing with Postman

All API endpoints were tested using Postman.

### 1. GET – View Students

**Method:** GET

```http
http://localhost:3001/students
```

Returns all student records.

### 2. POST – Add Student

**Method:** POST

```http
http://localhost:3001/students
```

**Request Body (JSON):**

```json
{
  "name": "Amit",
  "course": "MCA"
}
```

**Expected Status:** `201 Created`

### 3. PUT – Update Student

**Method:** PUT

```http
http://localhost:3001/students/1
```

**Request Body (JSON):**

```json
{
  "name": "Rahul",
  "course": "MCA"
}
```

**Expected Status:** `200 OK`

### 4. DELETE – Remove Student

**Method:** DELETE

```http
http://localhost:3001/students/2
```

Deletes the student with ID 2.

**Expected Status:** `200 OK`

## 📸 API Testing Screenshots

The following screenshots demonstrate the successful execution of all CRUD operations using Postman.

### 1. GET – Retrieve All Students

![GET API](./screenshots/GET.png)

### 2. POST – Add New Student

![POST API](./screenshots/POST.png)

### 3. PUT – Update Student

![PUT API](./screenshots/PUT.png)

### 4. DELETE – Remove Student

![DELETE API](./screenshots/DELETE.png)

### 5. Final GET – Verify Updated Records

![Final GET API](./screenshots/FINAL-GET.png)

## 📊 CRUD Operations Overview

| Operation | HTTP Method | Action |
|---|---|---|
| Create | POST | Add student |
| Read | GET | View students |
| Update | PUT | Edit student |
| Delete | DELETE | Remove student |

## 💾 Data Storage

Student records are stored in an in-memory JavaScript array.

**Note:** Data is temporary. Changes are lost when the server restarts because no database is connected.

## 🔮 Future Improvements

- Connect a MySQL database.
- Improve input validation and error handling.
- Implement student search functionality.
- Add authentication and authorization.
- Build a frontend interface.

## 👩‍💻 Author

**Sofiya Aga**

B.Tech – Computer Science & Engineering

Student | Aspiring Software Developer

## ⭐ Acknowledgement

This project was developed as a learning exercise to understand backend development, REST API concepts, and CRUD operations using Node.js and Express.js.

---

<p align="center">
  <b>Built with Node.js & Express.js</b>
  <br/>
  Learning Backend Development, One API at a Time!
</p>