# Inventory Management System API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication
Most endpoints require JWT authentication. Include the token in the Authorization header:
`Authorization: Bearer <your_token>`

## Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user

### Users
- `GET /users` - Get all users (Admin only)
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user (Admin only)

### Categories
- `GET /categories` - Get all categories
- `GET /categories/:id` - Get category by ID
- `POST /categories` - Create category (Admin only)
- `PUT /categories/:id` - Update category (Admin only)
- `DELETE /categories/:id` - Delete category (Admin only)

### Items
- `GET /items` - Get all active items
- `GET /items/:id` - Get item by ID
- `POST /items` - Create item (Admin only)
- `PUT /items/:id` - Update item (Admin only)
- `DELETE /items/:id` - Delete item (Admin only)

### Orders
- `GET /orders` - Get orders (Users see only their own)
- `GET /orders/:id` - Get order by ID
- `POST /orders` - Create new order
- `PUT /orders/:id/approve` - Approve/reject order (Admin only)
- `PUT /orders/:id` - Update order
- `DELETE /orders/:id` - Delete order