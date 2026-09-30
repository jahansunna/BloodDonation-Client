# 🩸 BloodCare – Blood Donation Management System

BloodCare is a responsive web application designed to connect blood donors with people who need blood. It provides separate dashboards for Donors, Volunteers, and Admins.

## ✨ Features

* 🔐 User Registration & Login
* 👤 User Profile Management
* 🩸 Find Blood Donors
* 📋 Blood Request Management
* 🩸 Donor Dashboard
* 🤝 Volunteer Dashboard
* ⚙️ Admin Dashboard
* 🔄 Blood Request Status Management
* 👥 User Management
* 🔑 Role-based Dashboard Access
* 🚫 Block / Unblock User
* 📱 Responsive Design

## 👥 User Roles

### 🩸 Donor

* Access Donor Dashboard
* View blood requests
* Find blood donors
* Manage profile

### 🤝 Volunteer

* View blood requests
* Manage blood requests
* Update request status
* Monitor donation progress

Request statuses:

* Pending
* In-progress
* Done
* Canceled

### ⚙️ Admin

* View total users
* View total donors
* View total blood requests
* Manage users
* Change user roles
* Block users
* Unblock users

## 🛠️ Technologies

* React
* Vite
* React Router DOM
* Tailwind CSS
* DaisyUI
* Axios
* JavaScript

## 📁 Project Structure

```text
src/

├── components/
│   └── common/
│       └── Navbar.jsx
│
├── contexts/
│   └── AuthContext.jsx
│
├── layouts/
│   └── DashboardLayout.jsx
│
├── pages/
│   ├── Dashboard/
│   │   ├── Admin.jsx
│   │   ├── Donor.jsx
│   │   └── Volunteer.jsx
│   │
│   ├── Home.jsx
│   ├── Donors.jsx
│   ├── Requests.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Profile.jsx
│
├── Routes/
│   └── Route.jsx
│
├── App.jsx
└── main.jsx
```

## 🔐 Authentication & Role Protection

The application uses authentication and role-based dashboard protection.

After login, the user's authentication information is stored in `localStorage`.

The dashboard depends on the user's role:

| Role      | Dashboard              |
| --------- | ---------------------- |
| Donor     | `/dashboard/donor`     |
| Volunteer | `/dashboard/volunteer` |
| Admin     | `/dashboard/admin`     |

Users cannot access another role's dashboard.

Unauthenticated users are redirected to the Login page.

## 📱 Responsive Design

BloodCare supports:

* Desktop
* Laptop
* Tablet
* Mobile

The dashboard provides a sidebar on larger screens and bottom navigation on mobile devices.

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/jahansunna/BloodDonation-Client.git
```

### Go to Project

```bash
cd BloodDonation-Client
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

## 🔗 Backend

The frontend communicates with the BloodCare backend API.

Backend Repository:

https://github.com/jahansunna/BloodDonation-Server

## 🚀 Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🎯 Project Goal

The goal of BloodCare is to make blood donation management easier by connecting donors, volunteers, administrators, and blood requesters through one platform.

## 👨‍💻 Author

**Samia Jahan**

## 🔗 Repository

Frontend:

https://github.com/jahansunna/BloodDonation-Client

Backend:

https://github.com/jahansunna/BloodDonation-Server

### 🌐 Live Website

https://blood-donation-client-chi.vercel.app

---

### ❤️ BloodCare

**Donate Blood • Save Lives 🩸**
