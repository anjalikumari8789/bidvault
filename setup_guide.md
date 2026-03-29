# BidVault Setup Guide

Repository: https://github.com/anjalikumari8789/bidvault.git

## 1) Clone and open

1. Clone the repository:
   - git clone https://github.com/anjalikumari8789/bidvault.git
2. Move into project:
   - cd bidvault
3. Open in VS Code:
   - code .

## 2) Prerequisites

1. Node.js 18+ (Node.js 20 recommended)
2. npm 9+
3. MongoDB running locally on port 27017

## 3) Environment configuration (Backend)

Create Backend/.env with the following values:

PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/Bidvault
JWT_SECRET=bidvault-local-dev-secret-change-me
CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
GMAIL_PASS=your-app-password

Notes:
- Cloudinary values are required when creating auctions with image upload flow.
- GMAIL_PASS is required for the sendmail endpoint.

## 4) Install dependencies

Run in project root:

1. Backend install:
   - npm --prefix Backend install
2. Frontend install:
   - npm --prefix Frontend install

## 5) Run the project

1. Start backend:
   - npm --prefix Backend exec node server.js
2. Start frontend:
   - npm --prefix Frontend run dev -- --host

Expected URLs:
- Backend: http://localhost:3000
- Frontend: http://localhost:5173

## 6) Quick API checks

All endpoints are mounted under /bidvault.

1. Register customer
   - POST http://localhost:3000/bidvault/register_customer
   - Body:
     {
       "username": "testuser1",
       "contact": "9999999991",
       "email": "testuser1@example.com",
       "password": "password123"
     }

2. Login customer
   - POST http://localhost:3000/bidvault/login_customer
   - Body:
     {
       "email": "testuser1@example.com",
       "password": "password123"
     }

3. Register seller
   - POST http://localhost:3000/bidvault/register_seller
   - Body:
     {
       "username": "sellername",
       "contact": "9999999992",
       "email": "seller1@example.com",
       "password": "password123",
       "company_name": "BidVault Traders"
     }

4. Login seller
   - POST http://localhost:3000/bidvault/login_seller
   - Body:
     {
       "email": "seller1@example.com",
       "password": "password123"
     }
   - Save token from response.

5. Create auction (seller token required)
   - POST http://localhost:3000/bidvault/create-auction
   - Header: Authorization: Bearer <seller_token>
   - Body:
     {
       "title": "Vintage Watch Demo",
       "description": "Demo auction",
       "category": "Electronics",
       "condition": "Used",
       "product_image": "",
       "starting_bid": 100,
       "min_increment": 10,
       "start_time": "2026-03-30T10:00:00.000Z",
       "end_time": "2026-03-30T12:00:00.000Z"
     }

6. List auctions
   - POST http://localhost:3000/bidvault/all
   - Body: {}

## 7) Common issues

1. MONGO_URI missing or MongoDB not running
   - Symptom: DB operations fail, registration/login errors.
   - Fix: start MongoDB and confirm MONGO_URI in Backend/.env.

2. Frontend command fails from root
   - Use:
     - npm --prefix Frontend run dev -- --host

3. Port already in use
   - Change PORT in Backend/.env and update frontend API URLs accordingly.

## 8) Optional production hardening

1. Replace JWT_SECRET with a strong random secret.
2. Restrict CORS origin instead of using wildcard.
3. Use secure cookie/token handling for auth.

## 9) Seed test data

From project root, run:

1. Populate or update seed data:
   - npm --prefix Backend run seed
2. Reset seller/customer/auction/bidder collections and seed fresh:
   - npm --prefix Backend run seed:reset

Seeded login credentials:

1. Seller:
   - email: seller.alpha@bidvault.dev
   - password: password123
2. Customer:
   - email: customer.one@bidvault.dev
   - password: password123
