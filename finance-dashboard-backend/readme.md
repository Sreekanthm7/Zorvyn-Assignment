# Finance Dashboard Backend API

A role-based finance dashboard backend built using Node.js, Express, PostgreSQL, and Prisma ORM.


# Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Prisma ORM
* JWT Authentication
* Role-Based Access Control


# Project Structure

finance-dashboard-backend
│
├── prisma
│   └── schema.prisma
│
├── src
│   ├── controllers
│   │   ├── auth.controller.js
│   │   ├── record.controller.js
│   │   ├── dashboard.controller.js
│   │   └── analytics.controller.js
│   │
│   ├── middleware
│   │   ├── auth.middleware.js
│   │   └── role.middleware.js
│   │
│   ├── routes
│   │   ├── auth.routes.js
│   │   ├── record.routes.js
│   │   ├── dashboard.routes.js
│   │   └── analytics.routes.js
│   │
│   └── config
│       └── prisma.js
│
├── server.js
├── .env
└── package.json


# Setup Instructions

## 1 Install dependencies

npm install

## 2 Setup .env

DATABASE_URL="postgresql://postgres:postgres@localhost:5432/finance_dashboard"
JWT_SECRET="mysecretkey"

## 3 Run Prisma

npx prisma generate
npx prisma db push

## 4 Start Server

npm run dev

Server runs on:

http://localhost:5000


# Authentication APIs

## Register

POST /auth/register

{
"name": "Admin",
"email": "admin@gmail.com",
"password": "123456",
"role": "ADMIN"
}


## Login

POST /auth/login

{
"email": "admin@gmail.com",
"password": "123456"
}

Response:

{
"token": "JWT_TOKEN"
}


# Record APIs

## Create Record (ADMIN)

POST /records

{
"title": "Laptop",
"amount": 50000,
"type": "expense",
"category": "IT"
}


## Get Records

GET /records


## Update Record

PUT /records/:id


## Delete Record

DELETE /records/:id


# Dashboard API

GET /dashboard

Response

{
"totalRecords": 5,
"totalAmount": 120000
}


# Analytics API

GET /analytics

Response

{
"byCategory": [],
"byType": []
}


# Roles

ADMIN

* Full access

ANALYST

* View records
* View analytics

VIEWER

* View dashboard only


# Features

* JWT Authentication
* Role Based Authorization
* Finance Record CRUD
* Dashboard Summary
* Analytics Aggregation
* PostgreSQL Database
* Prisma ORM


# Author

Sreekanth M
