# Store Rating App

## Description
A simple store rating system with:
- Admin API to view all users
- Store Owner API to see average rating
- Frontend to interact with APIs

## Tech Stack
- Node.js + Express
- SQLite (in-memory DB)
- HTML, JS frontend

## Run Locally
1. Clone the repo
2. Run `npm install`
3. Run `npm start`
4. Open `index.html` in browser

## APIs
- `GET /admin/users` → Get all users
- `GET /store/:id/ratings` → Get average rating for store