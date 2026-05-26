# Finance Data Processing and Access Control Backend

A structured backend system for managing financial records with role-based access control and dashboard analytics.

This project demonstrates backend architecture design, API development, data modeling, validation, and access control implementation for a finance dashboard scenario.

---
PROJECT LIVE DEMO - https://multi-source-intelligence-dashboard-oazprj55z.vercel.app/

# Project Objective

The objective of this project is to design a maintainable and logically structured backend that supports:

- Role-based user management
- Financial records CRUD operations
- Dashboard analytics
- Secure access control
- Data validation and error handling

The system is designed to simulate a real-world finance dashboard backend where different users interact with financial data based on their assigned roles.

---

# Tech Stack

Backend Framework:
- Node.js
- Express.js

Database:
- MongoDB
- Mongoose ODM

Authentication:
- JSON Web Token (JWT)

Security:
- Role-Based Access Control (RBAC)
- Password hashing using bcrypt

---

# Features

## 1. User and Role Management

The system supports multiple user roles:

Admin
- Can create users
- Can manage financial records
- Full system access

Analyst
- Can view financial records
- Can access dashboard analytics

Viewer
- Can only view dashboard data

User features include:
- User registration
- Secure login authentication
- Role assignment
- User status management
- Restricted access based on roles

---

## 2. Financial Records Management

The system allows users to manage financial entries such as income and expenses.

Each record contains:

- Amount
- Type (Income / Expense)
- Category (Salary, Food, Travel, etc.)
- Date
- Notes / Description
- Created By (User ID)

Supported operations:

- Create financial record
- View records
- Update records
- Delete records
- Filter records by:
  - type
  - category
  - date

---

## 3. Dashboard Summary APIs

Dashboard endpoints provide aggregated financial insights.

Analytics include:

- Total Income
- Total Expense
- Net Balance
- Category wise aggregation
- Financial overview for dashboard visualization

These endpoints demonstrate backend aggregation logic using MongoDB aggregation pipelines.

---

## 4. Access Control Logic

Role based access control ensures that users can only perform actions permitted by their role.

Examples:

Viewer:
- Cannot create or modify records

Analyst:
- Can view financial data
- Can access analytics

Admin:
- Full system permissions

Access control is implemented using middleware.

---

## 5. Validation and Error Handling

The backend ensures reliability through:

- Input validation
- Proper error responses
- Appropriate HTTP status codes
- Protection against invalid operations

Example validations:

- Amount must be numeric
- Type must be income or expense
- Required fields must not be empty

---

## 6. Data Persistence

MongoDB is used as the database to store:

Users collection
Financial Records collection

Mongoose ODM is used for schema modeling.

---

# Folder Structure
finance-data-processing-backend
│
├── config
│ └── db.js
│
├── models
│ ├── User.js
│ └── Record.js
│
├── routes
│ ├── authRoutes.js
│ ├── recordRoutes.js
│ └── dashboardRoutes.js
│
├── controllers
│ ├── authController.js
│ ├── recordController.js
│ └── dashboardController.js
│
├── middleware
│ ├── authMiddleware.js
│ └── roleMiddleware.js
│
├── utils
│ └── validation.js
│
├── server.js
└── package.json


This structure demonstrates separation of concerns and maintainable backend architecture.

---

# API Endpoints

## Authentication

Register User
POST /api/auth/register

Login User
POST /api/auth/login

---

## Financial Records

Create Record
POST /api/records

Get All Records
GET /api/records

Update Record
PUT /api/records/:id

Delete Record
DELETE /api/records/:id

Filtering examples:

GET /api/records?type=income

GET /api/records?category=food

---

## Dashboard

Get Summary
GET /api/dashboard/summary

Returns:

- total income
- total expense
- balance

---

# Installation

Clone repository

git clone <repository-url>

Install dependencies

npm install

Create environment file

.env

Example:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/financeDB
JWT_SECRET=secret123

Start server

npm start

Server runs on:

http://localhost:5000

---

# Assumptions

- Authentication is implemented using JWT tokens
- MongoDB is used as persistent storage
- Roles are predefined as admin, analyst, viewer
- Focus is on backend logic rather than frontend implementation
- Some optional enhancements such as pagination and rate limiting are not included to keep the solution focused and maintainable

---

# Future Improvements

- Pagination support
- Advanced analytics
- Unit tests
- API documentation using Swagger
- Rate limiting
- Soft delete functionality

---

# Evaluation Alignment

This project demonstrates:

- Backend architecture design
- API structuring
- Role-based access control
- Data modeling
- Aggregation logic
- Validation strategy
- Clean code practices

The implementation focuses on clarity, maintainability, and logical organization.

---

# Author

Pawan Kumar

Backend Developer Intern Assignment Submission
