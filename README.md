# E-commerce API
Node.js + Express API for a simple e-commerce backend (auth, products, cart, orders, users).

## Features
- JWT authentication (register/login)
- Product management (admin)
- Cart management (per user)
- Order management (user + admin)
- User profile and role management (admin)

## Tech Stack
- Node.js / Express
- MongoDB / Mongoose
- JWT / bcrypt
- express-validator

## Getting Started

### 1) Install dependencies
```bash path=null start=null
npm install
```

### 2) Configure environment variables
Create a `.env` file in the project root:
```bash path=null start=null
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 3) Run the server
```bash path=null start=null
npm run st
```

Server runs on `http://localhost:5000` by default.

## API Reference
Base URL: `http://localhost:5000`

### Auth
- `POST /auth/register`
- `POST /auth/login`

### Products (public + admin)
- `GET /products`
- `GET /products/:id`
- `POST /products` (admin)
- `PUT /products/:id` (admin)
- `DELETE /products/:id` (admin)

### Cart (auth)
- `GET /cart`
- `POST /cart/items`
- `PUT /cart/items`
- `DELETE /cart/items`

### Orders (auth + admin)
- `GET /orders` (current user)
- `GET /orders/:id` (current user)
- `POST /orders`
- `POST /orders/:id/cancel`
- `GET /orders/admin/all` (admin)
- `PUT /orders/:id` (admin, update status)

### Users (auth + admin)
- `GET /users/me`
- `PUT /users/me`
- `GET /users` (admin)
- `PUT /users/:id` (admin, update role)

## Authentication
For protected routes, include the JWT in the `Authorization` header:
```bash path=null start=null
Authorization: Bearer <token>
```

## Example Requests

### Register
```json path=null start=null
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "secret123"
}
```

### Login
```json path=null start=null
{
  "email": "alice@example.com",
  "password": "secret123"
}
```

### Create Product (admin)
```json path=null start=null
{
  "name": "PS5",
  "description": "PlayStation 5",
  "price": 1250,
  "stock": 10
}
```

### Add to Cart
```json path=null start=null
{
  "productId": "YOUR_PRODUCT_ID",
  "quantity": 2
}
```

### Update Order Status (admin)
```json path=null start=null
{
  "status": "shipped"
}
```

## Project Structure
- `src/app.js` – Express app setup
- `src/server.js` – Server entry point
- `src/routes` – Route definitions
- `src/controllers` – Request handlers
- `src/services` – Business logic
- `src/models` – Mongoose models
- `src/middlewares` – Auth/validation middleware
- `src/validators` – Request validation

## Notes
- There are no automated tests configured yet.
- Make sure your MongoDB user has access to the database in `MONGO_URL`.