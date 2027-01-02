# 🩸 BloodCare – Blood Donation Management System

BloodCare is a responsive web application designed to connect blood donors with people who need blood. It provides separate dashboards for Donors, Recipients, Volunteers, and Admins.

## ✨ Features

* 🔐 User Registration & Login
* 👤 User Profile Management
* 🩸 Find Blood Donors
* 📋 Blood Request Management
* 🩸 Donor Dashboard
* 🤝 Volunteer Dashboard
* 👤 Recipient Dashboard
* ⚙️ Admin Dashboard
* 🔄 Blood Request Status Management
* 👥 User Management
* 🔑 Role-based Dashboard Access
* 🚫 Block / Unblock User
* 📄 PDF Download for Donor and Blood Request Information
* 📊 Analytics Dashboard with Charts
* 📧 Automated Email Notifications for Urgent Blood Requests
* 📱 Responsive Design

## 🏠 Home Page

* Displays the main introduction and purpose of BloodCare.
* Provides a Find Blood Donors option to navigate to the donor searching page.
* Provides a Blood Requests option to navigate to the blood requests page.
* Includes a Get Started option for user login and registration.
* Explains the basic blood donation process.

## 🔐 Registration & Login Pages

* New user registration with name, email, password, blood group, district, and upazila.
* Supports Donor, Recipient, and Volunteer roles.
* Secure user login using email and password.
* JWT-based authentication.
* Password hashing using bcryptjs.
* Role-based redirection after successful login.

## 🩸 Find Blood Donors Page

* Search donors by blood group, district, and upazila.
* Display matching donor information.
* View donor name, email, blood group, and location.
* Reset search filters.
* Contact donor through available email information.
* Download donor information as a PDF file using jsPDF and jsPDF-AutoTable.

## 📋 Blood Requests Page

* Display available blood requests.
* Search and filter blood requests.
* View patient name, blood group, location, hospital, required date, urgency, and request status.
* Create new blood requests.
* Edit and delete blood requests according to user permissions.
* Allow donors to respond using the I Can Donate option.
* Manage blood request statuses.
* Download blood request information as a PDF file using jsPDF and jsPDF-AutoTable.

## 👤 Profile Page

* View personal account information.
* Display name, email, blood group, and location.
* Update profile information.
* Save updated profile information to the database.

## 👥 User Roles

### 🩸 Donor

* Access Donor Dashboard.
* View available blood requests.
* Find blood donors.
* Respond to suitable blood requests using the I Can Donate option.
* Manage profile information.
* Receive automated email notifications for matching urgent blood requests when eligible.

### 👤 Recipient

* Access Recipient Dashboard.
* Create blood requests.
* Provide patient and hospital information.
* Select required blood group and location.
* Specify required date and urgency.
* Manage their blood requests through available options.

### 🤝 Volunteer

* Access Volunteer Dashboard.
* View available blood requests.
* Access available request management features.
* Monitor blood request information and donation progress.
* Update request status through available features.

Request statuses:

* Pending
* In-progress
* Done
* Canceled

### ⚙️ Admin

* Access Admin Dashboard.
* View total users.
* View total donors.
* View total blood requests.
* Manage registered users.
* Change user roles.
* Block users.
* Unblock users.
* Access the Analytics Dashboard.

## 📊 Analytics Dashboard

* Display project information through charts and visualizations.
* Visualize available user and blood request data.
* Use Recharts for chart implementation.
* Help the Admin understand platform information.

## 📧 Automated Email Notification

* Integrated the Brevo Transactional Email API.
* Automatically checks for matching active donors when an urgent blood request is created.
* Matches donors using required blood group and district.
* Sends email notifications to eligible matching donors.
* Helps inform potential donors about urgent blood requirements.

## 🛠️ Technologies

### Frontend

* React.js
* Vite
* React Router DOM
* Tailwind CSS
* DaisyUI
* Axios
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Authentication & Security

* JSON Web Token (JWT)
* bcryptjs

### Additional Libraries & Services

* jsPDF
* jsPDF-AutoTable
* Recharts
* Brevo Transactional Email API

### Version Control & Deployment

* Git
* GitHub
* Vercel
* Render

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
│   │   ├── Recipient.jsx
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

| Role | Dashboard |
|---|---|
| Donor | `/dashboard/donor` |
| Recipient | `/dashboard/recipient` |
| Volunteer | `/dashboard/volunteer` |
| Admin | `/dashboard/admin` |

Users cannot access another role's restricted dashboard.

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

The goal of BloodCare is to make blood donation management easier by connecting donors, recipients, volunteers, and administrators through one platform.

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