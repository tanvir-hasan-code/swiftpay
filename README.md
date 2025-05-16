# 💸 SwiftPay - Bill Management Web App

**Live Site:** [https://swiftpay-tanvir.netlify.app](https://swiftpay-tanvir.netlify.app)

## 📌 Project Purpose

**SwiftPay** is a modern and responsive bill management web application that allows users to pay various utility bills online.  
Users can view and pay bills such as electricity, gas, water, internet, credit card, and tuition fees using their balance.

---

## 🚀 Key Features

- 🔐 **User Authentication**  
  Secure login and registration using Firebase Authentication (Email/Password & Google Sign-In).

- 🛡️ **Protected Routes**  
  Only authenticated users can access main features like Bills, Bill Details, and Profile.

- 💰 **Virtual Wallet System**  
  Each user starts with a default balance of 10,000 BDT, which is used for bill payments.

- 📄 **Bill Management**  
  - View all available bills
  - Pay bills with virtual balance
  - Prevent duplicate payments
  - Filter bills by type (Electricity, Gas, etc.)

- 🧾 **Bill Details Page**  
  View full bill details and pay using selected payment method.

- 🧑‍💼 **My Profile Page**  
  View and update profile information including name and photo.

- ✅ **Payment Status**  
  Paid bills are marked with a green tick for easy identification.

- 🌐 **Responsive Design**  
  Mobile-first, fully responsive UI compatible with all screen sizes.

- 📊 **Dynamic Home Page**  
  Includes:
  - Image carousel using SwiperJS
  - Organization icons (DESCO, WASA, NESCO, etc.)
  - Additional informative sections inspired by financial websites

---

## 🛠️ Tech Stack

- **Frontend:** React.js, React Router DOM, Tailwind CSS
- **Authentication:** Firebase Auth
- **Routing & State:** React Router, useContext, useState
- **Animation / Slider:** SwiperJS
- **Icons:** React Icons
- **Deployment:** Netlify

---
## 📦 NPM Packages Used

- `react-router-dom` – For routing and protected routes
- `react-icons` – For using icon libraries
- `firebase` – For authentication and backend services
- `react-toastify` – For toast notifications
- `react-countup` – For animated number counters
- `react-counter` – For simple counting functionality
- `swiper` – For implementing custom carousels/sliders
- `tailwindcss` – For utility-first CSS styling
- `daisyui` – For pre-built Tailwind components (used partially)

## 🔒 Environment Variables

Sensitive Firebase configuration keys are secured using `.env` file:
