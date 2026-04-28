# Stareast Commerce API

## Description

A REST API for an e-commerce platform built with Node.js and Express. It supports user registration and login via JWT, and an authenticated checkout flow with cash and credit card payment options. All data is kept in memory — no database required.

---

## Installation

```bash
npm install
```

---

## How to Run

```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

The server starts on **http://localhost:3000** by default.  
Set the `PORT` environment variable to change the port.  
Set `JWT_SECRET` to override the default signing secret.

---

## Swagger Docs

Interactive API documentation is available at:

```
http://localhost:3000/docs
```

---

## Rules

- Only authenticated users can perform a checkout.
- Accepted payment methods: `cash` and `credit_card`.
- Paying with **cash** gives a **10% discount** on the order total.
- Paying with **credit card** has no discount.

---

## Data Already Existent

### Users

| ID | Name        | Email             | Password    |
|----|-------------|-------------------|-------------|
| 1  | Alice Smith | alice@example.com | password123 |
| 2  | Bob Jones   | bob@example.com   | password123 |
| 3  | Carol White | carol@example.com | password123 |

### Products

| ID | Name               | Price    |
|----|--------------------|----------|
| 1  | Laptop             | $999.99  |
| 2  | Wireless Mouse     | $29.99   |
| 3  | Mechanical Keyboard| $79.99   |

---

## How to Use the REST API

### 1. Healthcheck

```
GET /health
```

**Response:**
```json
{ "status": "ok", "timestamp": "2026-04-28T12:00:00.000Z" }
```

---

### 2. Register

```
POST /auth/register
Content-Type: application/json
```

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "mypassword"
}
```

**Response (201):**
```json
{
  "token": "<jwt>",
  "user": { "id": 4, "name": "John Doe", "email": "john@example.com" }
}
```

---

### 3. Login

```
POST /auth/login
Content-Type: application/json
```

**Body:**
```json
{
  "email": "alice@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "<jwt>",
  "user": { "id": 1, "name": "Alice Smith", "email": "alice@example.com" }
}
```

---

### 4. Checkout

Requires the JWT token in the `Authorization` header.

```
POST /checkout
Authorization: Bearer <jwt>
Content-Type: application/json
```

**Body:**
```json
{
  "items": [
    { "productId": 1, "quantity": 1 },
    { "productId": 2, "quantity": 2 }
  ],
  "paymentMethod": "cash"
}
```

**Response (200) — cash gives 10% discount:**
```json
{
  "userId": 1,
  "items": [
    { "productId": 1, "name": "Laptop", "unitPrice": 999.99, "quantity": 1, "subtotal": 999.99 },
    { "productId": 2, "name": "Wireless Mouse", "unitPrice": 29.99, "quantity": 2, "subtotal": 59.98 }
  ],
  "paymentMethod": "cash",
  "subtotal": 1059.97,
  "discount": 106.00,
  "total": 953.97
}
```

**Error (401) — missing or invalid token:**
```json
{ "error": "Missing or invalid Authorization header" }
```

**Error (400) — invalid payment method:**
```json
{ "error": "Invalid payment method. Accepted: cash, credit_card" }
```
