# Student Record Manager

A beginner-friendly FSD mini project based on the uploaded Review 1 PDF.

## Project details

- **Project title:** Student Record Manager
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js and Express.js
- **Database:** MongoDB with Mongoose
- **API style:** REST API
- **Editor:** Visual Studio Code

The project stores a student's name, roll number, branch and marks. It supports Create, Read, Update, Delete (CRUD), and search by name or roll number.

## 1. Requirements

Install these before running the project:

1. Node.js (LTS version)
2. MongoDB Community Server running locally, OR a MongoDB Atlas connection string
3. Visual Studio Code

## 2. Open in VS Code

1. Extract the ZIP file.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Select the extracted `Student_Record_Manager` folder.
5. Open **Terminal → New Terminal**.

## 3. Install packages

Run:

```bash
npm install
```

## 4. Configure MongoDB

Copy `.env.example` and rename the copy to `.env`.

Default local configuration:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/student_record_manager
```

Make sure MongoDB is installed and its service is running. If using MongoDB Atlas, replace the value of `MONGODB_URI` with your own Atlas connection string. Do not share your database password or commit `.env` to GitHub.

## 5. Start the server

Run:

```bash
npm start
```

Expected terminal messages:

```text
Connected to MongoDB successfully.
Server running at http://localhost:3000
```

Open this address in your browser:

http://localhost:3000

Keep the terminal open while using the website. Press `Ctrl + C` to stop the server.

## 6. Features to demonstrate

1. **Add:** Enter name, roll number, branch and marks; click Add Student.
2. **View:** All saved records appear in the Student Records table.
3. **Search:** Search by student name or roll number.
4. **Update:** Click Edit, change a field, and click Save Changes.
5. **Delete:** Click Delete and confirm.

## 7. REST API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check server status |
| POST | `/api/students` | Add a student |
| GET | `/api/students` | Get all students |
| GET | `/api/students?search=24` | Search by name or roll number |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Example JSON for POST or PUT

```json
{
  "name": "Aarav Sharma",
  "rollNumber": "24",
  "branch": "CSE-DS",
  "marks": 85
}
```

## 8. Folder structure

```text
Student_Record_Manager/
│
├── server.js
├── package.json
├── .env.example
├── .gitignore
├── README.md
│
├── models/
│   └── Student.js
│
├── routes/
│   └── studentRoutes.js
│
└── public/
    ├── index.html
    ├── style.css
    └── app.js
```

## 9. Explanation for teacher

- `server.js`: creates the Express server, applies middleware, serves frontend files and connects MongoDB.
- `models/Student.js`: defines the student schema and validation rules.
- `routes/studentRoutes.js`: contains the REST API routes for CRUD and search.
- `public/index.html`: creates the webpage structure and student form/table.
- `public/style.css`: styles the webpage and makes it responsive.
- `public/app.js`: sends requests to the backend using `fetch()` and updates the webpage.
- `package.json`: lists the dependencies and run commands.
- `.env`: stores configuration such as the MongoDB connection string.

## 10. Important notes

- This is a working starter implementation of the features proposed in the PDF, not a claim that the project has already been run on your computer.
- The app needs a working MongoDB connection before the server starts.
- Use fictional/sample student details during your classroom demonstration.
- Do not put real passwords or secret connection strings in the source code.
