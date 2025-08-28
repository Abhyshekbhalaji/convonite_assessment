

Project Structure
convonite/
├── index.js                 # Server setup and configuration
├── db/
│   └── connect.js          # Database connection setup
├── models/
│   ├── User.js             # User database operations
│   ├── Product.js          # Product database operations  
│   └── Order.js            # Order database operations
├── controllers/
│   ├── authController.js   # Authentication business logic
│   ├── userController.js   # User management business logic
│   └── productController.js # Product management business logic
├── routes/
│   ├── auth.js             # Authentication routes
│   ├── users.js            # User management routes
│   └── products.js         # Product management routes
├── middleware/
│   └── auth.js             # JWT authentication middleware
└── package.json            # Project dependencies and scripts




User Sign Up

POST /signup
Body:
json{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "securepassword"
}

Response: JWT token and user information

User Sign In

POST /signin
Body:
json{
  "email": "user@example.com",
  "password": "securepassword"
}

Response: JWT token and user information

Product Routes (/products)
Create Product

POST /products
Authentication: Required
Body:
json{
  "product_name": "Sample Product",
  "description": "Product description",
  "current_price": 29.99
}


Get Product by ID

GET /products/:id
Parameters:

id - Product ID


Response: Product details

Order Routes (/orders)
Create Order

POST /orders
Authentication: Required
Body:
json{
  "shipping_address": "123 Main St, City, State 12345",
  "payment_method": "credit_card",
  "items": [
    {
      "quantity": 2,
      "product_id": "product_id_here"
    },
    {
      "quantity": 1,
      "product_id": "another_product_id"
    }
  ]
}


Get User Orders

GET /orders
Authentication: Required
Response: List of user's orders

Database Models
User Model

id - Unique identifier
email - User email (unique)
name - User full name
password - Hashed password
created_at - Account creation timestamp
updated_at - Last update timestamp

Product Model

id - Unique identifier
product_name - Product name
description - Product description
current_price - Current selling price
created_at - Product creation timestamp
updated_at - Last update timestamp

Order Model

id - Unique identifier
user_id - Reference to User
shipping_address - Delivery address
payment_method - Payment method used
total_amount - Order total
status - Order status
items - Array of ordered items
created_at - Order creation timestamp
updated_at - Last update timestamp

