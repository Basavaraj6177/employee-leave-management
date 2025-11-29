

````markdown
# 📋 Employee Leave Management System (MERN Stack)

A fully functional **Employee Leave Management System** built using the **MERN Stack**, featuring:

✔ Role-Based Authentication (Employee / Manager)  
✔ Apply, Approve, Reject, Cancel Leave  
✔ Email Notifications (Apply / Approve / Reject / Cancel)  
✔ PDF Export (Employee & Manager)  
✔ Real-Time Search & Filter  
✔ Dashboard with Analytics (Chart.js)  
✔ Responsive UI (Mobile + Desktop)  
✔ Complete Leave History & Audit Trail  

This project simulates a **real-world HR Leave Management System** suitable for **companies, colleges & organizations**.

---

## 📌 Table of Contents

- [🚀 Features](#-features)
- [🏗 Tech Stack](#-tech-stack)
- [⚙️ Installation & Setup](#️-installation--setup)
- [📊 Dashboard Preview](#-dashboard-preview)
- [📧 Email Notifications](#-email-notifications)
- [📄 PDF Export](#-pdf-export)
- [📱 Responsive Design](#-responsive-design)
- [🧠 Future Scope](#-future-scope)
- [📸 Screenshots](#-screenshots)
- [📄 Report / PPT Topics](#-report--ppt-topics)
- [👨‍💻 Developer Info](#-developer-info)
- [📜 License](#-license)

---

## 🚀 Features

| Feature | Employee | Manager |
|---------|----------|---------|
| Login / Register (Role-based) | ✔ | ✔ |
| Apply for Leave | ✔ | ❌ |
| View My Requests | ✔ | ❌ |
| Cancel Pending Leave (History Kept) | ✔ | ❌ |
| Dashboard with Pie Chart | ✔ | ✔ |
| View Pending Requests | ❌ | ✔ |
| Approve / Reject Leave | ❌ | ✔ |
| Email Notifications (All Actions) | ✔ | ✔ |
| PDF Export | ✔ My Requests | ✔ All Requests |
| Search & Filter Requests | ❌ | ✔ |
| Responsive UI | ✔ | ✔ |

---

## 🏗 Tech Stack

| Layer | Technology |
|------|-------------|
| Frontend | React, React Router, Axios, Chart.js, React Hot Toast |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas + Mongoose |
| Authentication | JWT (JSON Web Token) |
| Email Service | Nodemailer + Gmail SMTP |
| Styling | Custom Responsive CSS |

---

## ⚙️ Installation & Setup

### 🔹 Clone the Project
```bash
git clone https://github.com/YOUR-USERNAME/employee-leave-management.git
cd employee-leave-management
````

---

### 🔹 Backend Setup

```bash
cd backend
npm install
```

Create a file named **`.env`** in `backend/` and paste:

```env
MONGODB_URI=your_mongo_uri_here
JWT_SECRET=supersecretkey
PORT=5000

# Nodemailer Email Config
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=youremail@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM="Leave System <youremail@gmail.com>"
MANAGER_NOTIFY_EMAIL=manager@gmail.com
```

Run backend:

```bash
npm run dev
```

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm install chart.js react-chartjs-2 react-hot-toast
npm run dev
```

---

## 📊 Dashboard Preview

### 🔹 Employee Dashboard

* View All My Leave Requests
* Approved / Pending / Rejected / Cancelled
* Pie Chart (Chart.js)
* PDF Export of Leave History

### 🔹 Manager Dashboard

* View Pending Leave Requests
* Approve / Reject with Comment
* Real-Time Search & Filter
* PDF Export of All Requests
* Auto Email Notifications

---

## 📧 Email Notifications

| Action                   | Email Sent To |
| ------------------------ | ------------- |
| Employee applies         | Manager       |
| Manager approves         | Employee      |
| Manager rejects          | Employee      |
| Employee cancels pending | Manager       |

🚀 Implemented using **Nodemailer + Gmail SMTP**

---

## 📄 PDF Export

✔ Employee → My Leave Requests
✔ Manager → All Requests
✔ Backend → `pdfkit`
✔ Frontend → Axios Blob Download

---

## 📱 Responsive Design

✔ Mobile Friendly
✔ Adjusts Dashboard Layout
✔ Scrollable Tables on Small Screens
✔ Touch-Optimized Buttons

---

## 🧠 Future Scope

| Feature                 | Purpose             |
| ----------------------- | ------------------- |
| HR / Admin Role         | Full system control |
| Reset Password via OTP  | Security feature    |
| Excel Export            | HR reports          |
| Department-wise leaves  | Corporate use       |
| Activity Log / Timeline | Track user actions  |
| Deployment to Cloud     | Public access       |
| Notification Bell       | Real-time alerts    |

---

## 📸 Screenshots

Create a folder `/screenshots` and add:

```
screenshots/
│ login.png
│ register.png
│ employee-dashboard.png
│ apply-leave.png
│ manager-dashboard.png
│ email-notification.png
│ pdf-export.png
│ mobile-view.png
```

---

## 📄 Report / PPT Topics

✔ Problem Statement
✔ Existing System
✔ Proposed System
✔ Tech Stack
✔ Architecture Diagram (MERN)
✔ ER Diagram
✔ Use Case Diagram
✔ Screenshots
✔ Output Screens
✔ Conclusion
✔ Future Scope

---

## 👨‍💻 Developer Info

**Name:** Basavaraj
**Role:** Full Stack Developer
**Goal:** Build real-world web apps
**LinkedIn:** (Add after deployment)
**GitHub:** (Add after upload)

---

## 📜 License

This project is open-source and can be used for educational purposes.
