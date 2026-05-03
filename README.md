# Tasks API

A RESTful API built with Node.js and Express for managing tasks. It provides basic CRUD operations and is designed to be used with a React frontend.

## 🚀 Features

* Create tasks
* Retrieve all tasks
* Update tasks
* Delete tasks
* Simple and clean REST structure

## 🛠️ Technologies

* Node.js
* Express
* JavaScript (ES6+)

## 📁 Project Structure

src/
controllers/
routes/
services/
app.js (or index.js)

## ⚙️ Installation

```bash
git clone https://github.com/marconovas/tasks-api.git
cd tasks-api
npm install
npm run dev
```

## 📡 API Endpoints

| Method | Endpoint   | Description   |
| ------ | ---------- | ------------- |
| GET    | /tasks     | Get all tasks |
| POST   | /tasks     | Create a task |
| PUT    | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

## 🧠 What I learned

* Building REST APIs with Express
* Structuring backend with controllers and services
* Handling HTTP requests and responses
* Error handling and validation

## 🔗 Frontend

This API is designed to work with:
https://github.com/marconovas/react-task-tracker

## 📌 Future Improvements

* Add database (PostgreSQL)
* Implement authentication
* Add validation middleware
* Improve error handling

## 📄 License

This project is open-source and available for learning purposes.
