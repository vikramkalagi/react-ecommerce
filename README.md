# ShopEase – Full Stack E-Commerce Platform

### Full Stack E-Commerce Management Platform

A full-stack e-commerce management application built with modern web technologies, featuring a React frontend, NestJS backend, and PostgreSQL database.

ShopEase demonstrates real-world full-stack development practices, including modular architecture, JWT authentication, role-based authorization, API integration, database management, reusable components, and scalable application design.

The project focuses on clean code, maintainability, separation of concerns, and practical implementation of enterprise-style application features.

## Tech Stack

### Frontend
- **React 19** – Component-based UI development
- **TypeScript** – Type safety
- **Vite** – Development and build tooling
- **Material UI (MUI)** – UI components and theming
- **React Router** – Client-side routing
- **Redux Toolkit** – Global state management
- **TanStack React Query** – Server-state management and data fetching
- **Axios** – HTTP client and API integration
- **React Hook Form** – Form management
- **Zod** – Schema validation
- **Recharts** – Data visualization

### Backend
- **NestJS 11** – Modular Node.js backend framework
- **TypeScript** – Type-safe backend development
- **PostgreSQL** – Relational database
- **Prisma ORM 7** – Database access and migrations
- **JWT** – Authentication
- **Passport.js** – Authentication strategy
- **bcrypt** – Password hashing
- **Swagger** – API documentation

### Development Tools
- Git & GitHub
- ESLint
- Prettier
- Postman
- Prisma Studio

## Features

### Authentication & Authorization
- User registration
- Email and password login
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes and API endpoints
- Bearer token authentication
- Current authenticated user endpoint
- Role-based authorization
- Active account validation

### Dashboard
- Dashboard overview
- Summary information and metrics
- Data visualization
- Responsive dashboard layout

### Product Management
- Product listing
- Product creation
- Product editing
- Product deletion
- Search functionality
- Server-side pagination
- Sorting

### Customer Management
- Customer listing
- Customer CRUD operations
- Search and pagination

### Order Management
- Order listing
- Order details and management
- Search and pagination

### UI & User Experience
- Responsive application layout
- Light and dark theme support
- Reusable UI components
- Reusable dialogs
- Loading skeletons
- Toast notifications
- Form validation
- Centralized API integration
- Consistent application theming

## Architecture

The application follows a feature-based frontend architecture and modular backend architecture.

## System Architecture

![ShopEase Architecture](./docs/architecture.png)

### Frontend Architecture

```text
client/
└── src/
    ├── assets/
    ├── components/
    │   ├── common/
    │   ├── layout/
    │   └── ui/
    ├── features/
    │   ├── auth/
    │   ├── products/
    │   ├── customers/
    │   ├── orders/
    │   └── dashboard/
    ├── hooks/
    ├── layouts/
    ├── pages/
    ├── routes/
    ├── services/
    ├── store/
    ├── theme/
    ├── types/
    ├── utils/
    ├── App.tsx
    └── main.tsx
```

Each feature is organized around its own components, hooks, services, and types wherever applicable.

This approach improves:
- Code reusability
- Separation of concerns
- Maintainability
- Feature scalability
- Ease of testing

### Backend Architecture

The backend follows NestJS modular architecture.

```text
server/
└── src/
    ├── auth/
    │   ├── dto/
    │   ├── strategies/
    │   ├── auth.controller.ts
    │   ├── auth.service.ts
    │   └── auth.module.ts
    ├── prisma/
    ├── common/
    │   ├── decorators/
    │   ├── guards/
    │   └── interfaces/
    ├── app.module.ts
    └── main.ts
```

Business functionality is separated into modules, with controllers responsible for HTTP requests and services handling application logic.

### Authentication Flow

```text
React Login Form
       |
       v
Axios API Request
       |
       v
NestJS Auth Controller
       |
       v
Auth Service
       |
       v
Prisma ORM
       |
       v
PostgreSQL
       |
       v
bcrypt Password Verification
       |
       v
JWT Access Token Generation
       |
       v
Authenticated API Requests
```

The backend validates user credentials, verifies hashed passwords, and generates JWT access tokens.

Protected endpoints use Passport JWT authentication and authorization guards.

## Database

PostgreSQL is used as the primary relational database, with Prisma ORM handling database access and schema management.

Prisma provides:
- Type-safe database queries
- Schema-based data modeling
- Database migrations
- Relational data access
- Prisma Studio for database inspection

## API Documentation

Swagger is integrated into the NestJS backend for API documentation and endpoint testing.

Once the backend is running, access:

```text
http://localhost:3000/api/docs
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/vikramkalagi/react-ecommerce.git
cd react-ecommerce
```

### 2. Setup Backend

```bash
cd server
npm install
```

Configure the backend `.env` file:

```env
DATABASE_URL=your_postgresql_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=your_token_expiry
```

Generate the Prisma client and apply the project's database migrations using the configured Prisma setup.

Start the backend:

```bash
npm run start:dev
```

The backend API runs at:

```text
http://localhost:3000/api
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Configure the frontend `.env` file:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

Start the frontend:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## Development Practices

The project follows practical software engineering practices:

- Feature-based frontend organization
- Modular backend architecture
- TypeScript across frontend and backend
- Separation of business logic and presentation
- Reusable components and custom hooks
- Centralized API communication
- Form validation
- Server-side pagination and filtering
- Environment-based configuration
- Consistent error handling
- Git-based version control

## Git Commit Convention

```text
feat: add product management

fix: resolve authentication issue

refactor: improve API service structure

style: update dashboard layout

docs: update README

test: add authentication tests

chore: update dependencies
```

## Learning & Engineering Outcomes

This project demonstrates practical experience in:

- Advanced React development
- TypeScript application development
- Redux Toolkit and server-state management
- REST API integration
- NestJS backend development
- JWT authentication and authorization
- PostgreSQL database design
- Prisma ORM and migrations
- Modular and feature-based architecture
- Reusable component development
- Dashboard development and data visualization
- Full-stack application development

## Future Enhancements

Potential improvements for future iterations:

- Automated unit and integration testing
- End-to-end testing
- Docker-based development and deployment
- GitHub Actions CI/CD pipelines
- Payment gateway integration
- Refresh token authentication
- Google OAuth
- Cloud monitoring and logging

## 📸 Application Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Product Management
![Products](./screenshots/products.png)

### Analytics Management
![Customers](./screenshots/analytics.png)

### Order Management
![Orders](./screenshots/orders.png)

### Authentication
![Login](./screenshots/login.png)

## License

This project is developed for learning, portfolio development, and demonstration of full-stack software engineering practices.
