// Project Structure:

convonite/
├── index.js                 # Server setup
├──db/
│   └── connect.js          # DB connection
├── models/
│   ├── User.js             # User database operations
│   ├── Product.js          # Product database operations  
│   └── Order.js            # Order database operations
├── controllers/
│   ├── authController.js   # Auth business logic
│   ├── userController.js   # User business logic
│   └── productController.js # Product business logic
├── routes/
│   ├── auth.js             # Auth routes
│   ├── users.js            # User routes
│   └── products.js         # Product routes
├── middleware/
│   └── auth.js             # JWT middleware
└── package.json





expected data to be given
user sign up :
email 
name 
password

user sign in 
email 
password

/orders 
create-> post
shipping_address
payment_method
items -> [
    {
        quantity:
        product_id
    }
]

/orders
get -> nill;

/products
create ->
 product_name
    description
current_price

get -> expecting an id from params

