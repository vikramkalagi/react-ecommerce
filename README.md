# React E-Commerce Platform

A production-ready, full-stack e-commerce application built with modern web technologies. This project is designed to demonstrate real-world architecture, scalable code organization, authentication, state management, and cloud-ready deployment practices.

The goal is not just to build an online shopping application, but to follow professional software engineering practices similar to those used in enterprise applications.

---

# Tech Stack

## Frontend

* React 19
* TypeScript
* Vite
* Material UI (MUI)
* React Router
* Redux Toolkit
* React Hook Form
* Axios

## Backend (Coming Soon)

* NestJS
* PostgreSQL
* Prisma ORM
* JWT Authentication
* Refresh Tokens
* Google OAuth

## DevOps

* Git & GitHub
* ESLint
* Prettier
* Husky
* Docker (Planned)
* GitHub Actions (Planned)

---

# Project Structure

```
react-ecommerce/

├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   └── ui/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── products/
│   │   │   ├── cart/
│   │   │   ├── wishlist/
│   │   │   ├── orders/
│   │   │   └── profile/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── store/
│   │   ├── theme/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── server/
│   └── (NestJS Backend - Coming Soon)
│
├── docs/
│
└── README.md
```

---

# Features

## Authentication

* Email & Password Login
* User Registration
* JWT Authentication
* Refresh Tokens
* Google Sign-In
* Guest Login
* Forgot Password
* Remember Me

---

## Products

* Product Listing
* Product Details
* Categories
* Search
* Filtering
* Sorting
* Pagination

---

## Shopping

* Shopping Cart
* Wishlist
* Quantity Management
* Checkout
* Order Summary

---

## User

* Profile Management
* Address Management
* Order History
* Saved Payment Methods

---

## Admin (Future)

* Dashboard
* Product Management
* Inventory
* Orders
* Users
* Analytics

---

# Frontend Architecture

The frontend follows a **feature-based architecture**.

Each feature owns its components, services, hooks, types, and Redux slice.

Example:

```
features/

auth/
    components/
    hooks/
    services/
    types/
    authSlice.ts

products/
    components/
    hooks/
    services/
    types/
    productSlice.ts
```

This structure improves scalability and keeps related code together.

---

# Backend Architecture (Planned)

```
server/

src/

modules/

auth/

user/

product/

cart/

wishlist/

order/

payment/

common/

config/

database/

prisma/
```

The backend will follow NestJS modular architecture and expose REST APIs for the frontend.

---

# Development Workflow

For every new feature:

1. Understand the requirement.
2. Design the UI.
3. Design the component hierarchy.
4. Implement the feature.
5. Refactor for reusability.
6. Add tests (future).
7. Commit using meaningful Git messages.

---

# Git Branch Strategy

```
main

feature/project-setup

feature/auth

feature/products

feature/cart

feature/orders
```

Every feature is developed in its own branch and merged into `main` through pull requests.

---

# Commit Message Convention

```
feat: add login page

fix: resolve authentication bug

refactor: simplify product card component

style: improve dashboard layout

docs: update README

test: add auth service tests

chore: configure eslint
```

---

# Roadmap

## Phase 1

* Project Setup
* Routing
* Material UI
* Login UI
* Registration UI

---

## Phase 2

* Authentication
* JWT
* Protected Routes
* User Session

---

## Phase 3

* Product Catalog
* Categories
* Search
* Filters

---

## Phase 4

* Cart
* Wishlist
* Checkout

---

## Phase 5

* Backend Integration
* PostgreSQL
* Prisma
* NestJS APIs

---

## Phase 6

* Payment Integration
* Order Tracking
* User Dashboard

---

## Phase 7

* Admin Dashboard
* Product Management
* Analytics

---

## Phase 8

* Docker
* CI/CD
* AWS Deployment
* Monitoring

---

# Learning Goals

This project is intended to demonstrate proficiency in:

* Modern React Development
* TypeScript
* State Management
* Routing
* Authentication
* API Integration
* Component Design
* Clean Architecture
* Backend Development with NestJS
* Database Design
* Production Best Practices

---

# Getting Started

## Clone the Repository

```bash
git clone <repository-url>
```

## Install Frontend Dependencies

```bash
cd client
npm install
```

## Start Development Server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

# License

This project is created for learning, portfolio development, and demonstration purposes.
