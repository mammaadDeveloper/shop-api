# 🛒 Shop API

A modern and secure e-commerce REST API built with **NestJS**, **PostgreSQL**, and **Drizzle ORM**.

Shop API provides the core functionality of an online store, including product management, shopping carts, order processing, and secure authentication. It focuses on reliable checkout operations, stock consistency, and role-based access control.

## ✨ Features

- **Authentication & Authorization**
  - JWT-based authentication.
  - Access and refresh token management.
  - Role-based access control (Customer & Staff).
  - Protected routes and permission policies.

- **Product Management**
  - Browse and search products.
  - Create and update products (Staff only).
  - Product activation and stock management.
  - Pagination and filtering.

- **Shopping Cart**
  - Individual cart for each customer.
  - Add, update, and remove cart items.
  - Automatic price calculation.
  - Real-time product availability checks.

- **Order Management**
  - Create orders from shopping carts.
  - View personal order history.
  - Cancel unshipped orders.
  - Ship orders (Staff only).

- **Reliable Checkout**
  - Database transactions.
  - Atomic stock updates.
  - Protection against overselling.
  - Safe handling of concurrent checkout requests.
  - Consistent order pricing.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [NestJS](https://nestjs.com/) | Backend Framework |
| [TypeScript](https://www.typescriptlang.org/) | Programming Language |
| [PostgreSQL](https://www.postgresql.org/) | Database |
| [Drizzle ORM](https://orm.drizzle.team/) | Database ORM |
| [Zod](https://zod.dev/) | Schema Validation |
| JWT | Authentication |
| Docker | Database Environment |
| Vitest | Testing |

## 📋 Requirements

Make sure you have the following installed:

- Node.js
- npm
- Docker
- Git

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mammaadDeveloper/shop-api.git

cd shop-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgres://postgres:shop@localhost:5432/shop

JWT_SECRET=your_secure_jwt_secret

OBSERVE_APP_KEY=
OBSERVE_APP_SECRET=
```

Generate a secure JWT secret:

```bash
openssl rand -base64 32
```

### 4. Start PostgreSQL

You can use Docker to run a PostgreSQL container:

```bash
docker run -d \
  --name shop-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=shop \
  -e POSTGRES_DB=shop \
  -p 5432:5432 \
  postgres:17
```

### 5. Run database migrations

Generate and apply database migrations:

```bash
npx drizzle-kit generate --name=shop

npx drizzle-kit migrate
```

### 6. Start the development server

```bash
npm run start:dev
```

The API will be available at:

```text
http://localhost:3000
```

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/sign-up` | Register a new account |
| POST | `/auth/token` | Obtain authentication tokens |
| POST | `/auth/token/refresh` | Refresh access token |
| POST | `/auth/token/revoke` | Revoke refresh token |
| GET | `/me` | Get current user profile |

### Products

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/products` | Public | Get all products |
| GET | `/products/:id` | Public | Get product details |
| POST | `/products` | Staff | Create a product |
| PATCH | `/products/:id` | Staff | Update a product |

### Shopping Cart

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/cart` | Customer | Get shopping cart |
| PUT | `/cart/items/:productId` | Customer | Add or update cart item |
| DELETE | `/cart/items/:productId` | Customer | Remove cart item |

### Orders

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/orders` | Customer | Checkout and create an order |
| GET | `/orders` | Customer | Get personal orders |
| GET | `/orders/:id` | Customer | Get order details |
| POST | `/orders/:id/cancel` | Customer | Cancel an order |
| POST | `/orders/:id/ship` | Staff | Ship an order |

### Health Checks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health/live` | Check application liveness |
| GET | `/health/ready` | Check application readiness |

## 🏗️ Project Structure

```text
src/
├── auth/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
│
├── users/
├── products/
├── cart/
├── orders/
├── health/
├── database/
│   └── schema.ts
│
├── config.ts
├── app.module.ts
└── main.ts

drizzle/
test/
```

## 🔒 Security & Data Integrity

One of the main goals of this project is to ensure reliable order processing.

Some important design decisions include:

- Prices are stored as integers (cents) to avoid floating-point precision issues.
- Product stock is updated atomically during checkout.
- Checkout operations run inside database transactions.
- Failed checkouts roll back all database changes.
- Customers can only access their own carts and orders.
- Staff permissions are enforced through authorization policies.
- Database constraints prevent invalid stock values.

## 🧪 Testing

The project includes end-to-end tests for important business scenarios.

Run the test suite:

```bash
npm run test:e2e
```

The tests cover scenarios such as:

- Role-based access control.
- Concurrent checkout requests.
- Preventing overselling.
- Order cancellation and stock restoration.
- Preventing duplicate orders.

For concurrency tests, use a dedicated PostgreSQL test database.

```bash
docker exec shop-db \
  psql -U postgres \
  -c "CREATE DATABASE shop_test"
```

Then run:

```bash
TEST_DATABASE_URL=postgres://postgres:shop@localhost:5432/shop_test npm run test:e2e
```

## 📚 Reference

This project was developed following the official NestJS e-commerce backend tutorial.

**Original Tutorial:**

[NestJS – Build an E-commerce Backend](https://docs.nestjs.com/tutorials/ecommerce-backend)

## 📄 License

This project is available under the MIT License.
