# 💳 SwiftPay - Bill Management Website

**Live Site:** [https://swiftpay-tanvir.netlify.app/](https://swiftpay-tanvir.netlify.app/)

SwiftPay is a Bill Management platform that allows users to view and pay various utility bills such as electricity, gas, water, internet, mobile, tuition fees, etc. The platform is designed to be secure, responsive, and easy to use with Firebase authentication and protected routes.

---

## 🚀 Project Purpose

This project was built as part of **Assignment 09 (Category: Marigold)**. The aim is to create a fully functional single-page application for managing and paying utility bills. It also demonstrates the use of Firebase authentication, route protection, JSON-based data handling, and balance deduction features.

---

## 🔑 Features

- 🔐 **Firebase Authentication (Email/Password & Google Login)**
- 🔁 **Forget Password Implementation (Skip Email Verification)**
- 🔒 **Protected Routes for Bills, Profile, and Details Page**
- 🏠 **Responsive Home Page with:**
  - Navbar
  - Hero Section / Banner
  - Organization Icons (DESCO, NESCO, WASA, etc.)
  - Extra 5 Informative Sections
  - Footer
- 🧾 **Bills Page:**
  - Lists all unpaid utility bills
  - Dropdown filter by bill type
  - Pay button that deducts from balance
  - ✅ Green tick mark after successful payment
- 🧍‍♂️ **My Profile Page:**
  - Shows user photo, name, email
  - Update info option (name & photo URL)
- 💳 **Balance Feature:**
  - Default balance: 10,000 BDT
  - Deducted on payment
- 🧠 **Smart Routing:**
  - If a user visits a protected route, redirect to login, and auto return after login
- ⚠️ **Payment Restriction:**
  - User can't pay the same bill twice

---

## 📦 NPM Packages Used

- `react-router`
-`react-icons`
- `firebase`
- `react-toastify`
- `react-countUp`
-`react-counter`
- `swiper` (for custom carousel)
- `tailwindcss`
- `daisyui` (partially)

---

## 🛡️ Environment Variables

Firebase configuration keys are stored in `.env` file for security.

