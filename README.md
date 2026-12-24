# 🎓 IKIU Academy — Student Directory

A simple student management application built with **HTML, CSS, JavaScript, Node.js, and Express.js**.

IKIU Academy provides a registrar-style interface for viewing, searching, and adding student records. It uses a REST API and JSON file storage to keep student data available even after refreshing the page.

> **Version 1.0.0** — Initial release.

---

## ✨ Features

- **Student Directory:** View all registered students in a structured table.
- **Student Search:** Search students by ID, first name, last name, or email.
- **Student Details:** Select a student to view their complete record.
- **Add Students:** Register new students using a simple form.
- **Input Validation:** Validate required fields and email format.
- **Duplicate Prevention:** Prevent duplicate student IDs and email addresses.
- **Persistent Storage:** Store student records in a JSON file, so data remains available after restarting the server or refreshing the page.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| JavaScript | Frontend functionality |
| Tailwind CSS | Utility-based styling |
| Node.js | Backend runtime |
| Express.js | REST API |
| JSON | Data storage |

---

## 📁 Project Structure

```text
Education api/
│
├── index.html
├── styles.css
├── tailwind.config.js
├── script.js
│
└── backend/
    ├── server.js
    ├── routes/
    │   └── students.js
    ├── utils/
    │   └── fileDB.js
    ├── data/
    │   └── students.json
    ├── .env
    └── package.json
```

### Backend Overview

- `server.js` — Initializes the Express server and registers API routes.
- `routes/students.js` — Handles student-related API requests and validation.
- `utils/fileDB.js` — Reads and writes student records to the JSON file.
- `data/students.json` — Stores student records.
- `.env` — Contains environment configuration, including the server port.

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- A modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/jaafar-jaafar/University-Management-System.git
```

Navigate to the project directory:

```bash
cd University-Management-System
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Start the API Server

```bash
npm start
```

For development mode, use:

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

### 4. Open the Application

Open `index.html` in your browser, or use the **Live Server** extension in Visual Studio Code.

The frontend communicates with the backend through:

```text
http://localhost:3000/students
```

**Note:** The backend server must be running for the application to work. If the API is unavailable, the frontend displays a connection error message.

---

## 🔌 API Documentation

**Base URL:**

```text
http://localhost:3000
```

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns the API welcome message. |
| GET | `/students` | Retrieves all student records. |
| POST | `/students` | Adds a new student. |

### Add a New Student

**Endpoint:**

```http
POST /students
```

**Request Body:**

```json
{
  "id": "OAK-4098",
  "firstName": "Jordan",
  "lastName": "Rivera",
  "email": "jordan.rivera@ikiu.edu",
  "active": true
}
```

The `active` property is optional. If it is not provided, the student is saved with an active status by default.

**Successful Response:**

```json
{
  "success": true,
  "message": "Student added successfully",
  "data": {}
}
```

**Validation Rules:**

- Student ID is required.
- First name is required.
- Last name is required.
- Email is required and must have a valid format.
- Student IDs must be unique.
- Email addresses must be unique.

---

## 💾 Data Storage

Student records are stored in:

```text
backend/data/students.json
```

The JSON file is created automatically when the API first reads or writes student data.

Each student record contains:

| Field | Description |
|---|---|
| `id` | Unique student identifier |
| `firstName` | Student's first name |
| `lastName` | Student's last name |
| `email` | Student's email address |
| `active` | Student's active status |
| `createdAt` | Record creation timestamp |

---

## ⚠️ Current Limitations

This is the first version of the project. Some functionality is not implemented yet:

- **Activate / Deactivate:** Changes are temporary and only affect the browser interface. The status is not saved to the JSON file.
- **Edit Students:** Student records cannot be edited.
- **Delete Students:** Student records cannot be deleted.
- **Authentication:** There is no login system or user authentication.
- **Database:** Student records are stored in a JSON file instead of a database.

---

## 🔮 Future Improvements

Planned features for future versions:

- Save student activation status through the API.
- Add student editing functionality.
- Add student deletion functionality.
- Implement user authentication and authorization.
- Replace JSON file storage with a relational database.
- Add more advanced student management features.

---

## 👨‍💻 Author

**Jaafar Jaafar**

Software Engineering Student  
Imam Khomeini International University (IKIU)

---

⭐ If you find this project interesting, feel free to explore the repository!
