# 🚀 Enterprise CRM Platform

A full-stack **Multi-Tenant SaaS CRM Platform** designed to help organizations manage leads, customers, sales pipelines, tasks, notifications, reports, and billing from a centralized dashboard.

The application is built using **React, Node.js, Express.js, MongoDB, Redis, Socket.IO, JWT, GraphQL, BullMQ, and Razorpay**.

---

## 📌 Features

### 🔐 Authentication & Authorization

* User registration and login
* JWT-based authentication
* Role-Based Access Control (RBAC)
* Admin, Manager, and Sales roles
* Protected API routes
* Multi-tenant user management

### 👥 Lead Management

* Create and manage leads
* Update lead information
* Lead status management
* Lead assignment
* Lead limit based on subscription plans

### 👤 Customer Management

* Add, edit, and manage customers
* Customer stages
* Customer activity tracking
* Customer-specific data management

### 📊 Sales Pipeline

* Visual sales pipeline
* Lead stage management
* Drag-and-drop pipeline workflow
* Track deals through different stages

### 📈 Dashboard

* Total leads
* Total customers
* Won deals
* Conversion rate
* Lead status analytics
* Customer stage analytics
* Interactive charts and statistics

### ✅ Task Management

* Create tasks
* Assign tasks
* Edit tasks
* Complete tasks
* Task status tracking

### 🔔 Notifications

* Real-time notifications
* Notification management
* Socket.IO integration
* Activity notifications

### 📝 Activity Logs

* Track user activities
* Monitor CRM actions
* Maintain activity history

### 🤖 AI Assistant

* AI-powered CRM assistant
* Google Gemini API integration
* AI-based assistance for CRM operations

### 💳 Subscription & Billing

* Subscription plans
* Billing management
* Razorpay payment integration
* Payment verification
* Plan-based feature limits

### ⚡ Redis & Background Jobs

* Redis caching
* BullMQ job queue
* Background email processing
* Email worker implementation

### 🔌 GraphQL

* GraphQL schema
* GraphQL resolvers
* API data querying

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* React Router
* Axios
* Recharts
* React Icons
* Socket.IO Client

### Backend

* Node.js
* Express.js
* JWT
* Mongoose
* Socket.IO
* GraphQL
* Nodemailer

### Database & Infrastructure

* MongoDB
* MongoDB Atlas
* Redis
* BullMQ

### Integrations

* Google Gemini API
* Razorpay
* SMTP / Nodemailer

---

## 🏗️ Project Structure

```text
Enterprise--CRM/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── queues/
│   ├── routes/
│   ├── server/
│   │   └── graphql/
│   ├── services/
│   ├── utils/
│   ├── workers/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── socket/
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Praveenkumar6382/Enterprise--CRM.git
cd Enterprise--CRM
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

REDIS_URL=your_redis_url

GEMINI_API_KEY=your_gemini_api_key

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

**Never commit your `.env` file to GitHub.**

### 3. Start Backend

```bash
npm start
```

Backend will run on:

```text
http://localhost:5000
```

---

## 💻 Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create your frontend environment file if required:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The application will normally be available at:

```text
http://localhost:5173
```

---

## 🔑 Environment Variables

This project uses environment variables for sensitive configuration.

Examples include:

* MongoDB connection string
* JWT secret
* Redis credentials
* Gemini API key
* Razorpay credentials
* Email credentials

These values should **never be committed to the repository**.

---

## 🔒 Security

The project implements:

* JWT authentication
* Protected routes
* Role-based authorization
* Multi-tenant data isolation
* Environment variable based secrets
* API access control

---

## 📡 Real-Time Communication

The application uses **Socket.IO** for real-time communication.

Real-time functionality includes:

* Notifications
* User activity updates
* CRM events

---

## 🚀 Future Improvements

* Advanced CRM analytics
* Improved AI automation
* Email campaign management
* Advanced subscription management
* File/document management
* Advanced reporting
* CRM mobile application
* Automated workflow management

---

## 👨‍💻 Developer

**Praveenkumar K**

BE Computer Science Engineering

### Technologies

```text
React | Node.js | Express.js | MongoDB | Redis
JWT | Socket.IO | GraphQL | BullMQ | Gemini AI
Razorpay | REST API
```

---

## 📄 License

This project is developed for educational and portfolio purposes.
