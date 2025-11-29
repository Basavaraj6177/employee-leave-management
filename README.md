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

## 🚀 Features Implemented

| Feature | Employee | Manager |
|---------|----------|---------|
| Login / Register (Role-based) | ✔ | ✔ |
| Apply for Leave | ✔ | 🚫 |
| View My Requests | ✔ | 🚫 |
| Cancel Pending Leave (History Kept) | ✔ | 🚫 |
| Dashboard with Pie Chart | ✔ | ✔ |
| View Pending Requests | 🚫 | ✔ |
| Approve / Reject Leave | 🚫 | ✔ |
| Email Notifications (All Actions) | ✔ | ✔ |
| PDF Export | ✔ My Requests | ✔ All Requests |
| Search & Filter Requests | 🚫 | ✔ |
| Responsive UI | ✔ | ✔ |

---

## 🏗 Tech Stack (MERN)

| Layer | Technology |
|------|-------------|
| Frontend | React + React Router + Axios + Chart.js + React Hot Toast |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT (JSON Web Token) |
| Email Service | Nodemailer + Gmail SMTP |
| Styling | Responsive CSS (Custom) |

---


---

## ⚙️ Installation & Setup

### 🔹 Clone the Project
```bash
git clone https://github.com/yourusername/employee-leave-management.git
cd employee-leave-management

## Backend setup
cd backend
npm install

Create a file named .env inside backend/ and paste:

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

## Run backend:

npm run dev

## Frontend Setup
cd frontend
npm install
npm install chart.js react-chartjs-2 react-hot-toast
npm run dev


📊 Dashboard Preview
🔹 Employee Dashboard

Total Requests

Approved / Pending / Rejected / Cancelled

Pie Chart (Chart.js)

PDF Export of Leave History

🔹 Manager Dashboard

Pending Approvals

Real-Time Search & Filter

Approve / Reject Requests

Email Notifications

PDF Export of All Requests


📧 Email Notifications (Nodemailer)
Action	Email Sent To
Employee applies	Manager
Manager approves	Employee
Manager rejects	Employee
Employee cancels	Manager


📄 PDF Export Feature

✔ Employee → My Leave Requests
✔ Manager → All Requests
✔ Backend uses pdfkit
✔ Frontend uses Axios Blob to download

📱 Responsive Design

✔ Works on Mobile, Tablet, Desktop
✔ Dashboard adjusts automatically
✔ Table scrolls on small screens
✔ Buttons optimized for touch

🧠 Future Scope (Can Be Added)
Feature	Purpose
HR/Admin Role	Full system control
Reset Password via OTP	Data security
Excel Export	HR reports
Department-wise leaves	Corporate use
Activity Log / Timeline	User tracking
Deployment to Cloud	Public use
Notification Bell	Real-time alerts
📄 Viva / Interview Benefit

This project demonstrates:

✔ JWT Authentication

✔ MERN Stack

✔ REST API (CRUD)

✔ Nodemailer Integration

✔ PDF Generation

✔ Data Modeling (Mongoose)

✔ React Hooks & Context API

✔ Real-Time Search

✔ Responsive Web Design

📸 Suggested Screenshots Folder
/screenshots/
│ login.png
│ register.png
│ employee-dashboard.png
│ apply-leave.png
│ manager-dashboard.png
│ email-notification.png
│ pdf-export.png
│ mobile-view.png

📌 Report / PPT Suggested Topics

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

👨‍💻 Developer Information

Name: Basavaraj
Role: Full Stack Developer
Goal: Build real-world web apps
LinkedIn: (Add after deployment)
GitHub: (Add after upload)

📜 License

This project is open-source and can be used for educational purposes.
