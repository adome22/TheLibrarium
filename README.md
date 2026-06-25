# Book Collection App
Full stack Web Application for managing a personal book collection. Built with PostgreSQL, Express, React and Node.js

This project is a part of my vocational qualification in information and communications technology and the scope has been kept to match the requirements of that level, with a bit of more complexity than required, purely to challenge myself.

**Live-demo:** https://the-librarium.vercel.app/ (backend takes some time to fire up due to Render's free version. Sit tight.)

**Database:** PostgreSQL (Neon) https://neon.com/

**Book data:** https://www.kaggle.com/code/fahadmehfoooz/book-recommendation-system/input

## Features
- User authentication with JWT, stored in httpOnly cookies and bcrypt password hashing.
- Full-text search on book titles, authors, publishers, and ISBN using PostgreSQL tsvector.
- Pagination for efficient book loading.
- Personal book collection management (add/remove books to user's collection with ownership verification).
- Internationalization using i18next.
- Security: Helmet, CORS with origin whitelist, rate limiting (stricter for auth routes), parameterized queries, and database transactions (for account/data deletion).

## Tech Stack
- Frontend: React, React Router, Tailwind CSS, Vite
- Backend: Node.js, Express, JWT, bcryptjs, Helmet, express-rate-limit
- Database: PostgreSQL (full-text search, transactions)
- Hosting: Vercel (frontend), Render (backend), Neon (database)

## Local Setup
1. Clone repository.
2. Install dependencies:
  - Backend-folder: `cd backend && npm install`
  - Frontend-folder: `cd frontend && npm install`
3. Create environment files (Create .env file to each folder and add these variables):
  - Backend-folder: `PORT`, `JWT_SECRET`, `DATABASE_URL`, `NODE_ENV`.
  - Frontend-folder: `VITE_API_URL`
4. Initialize the database schema (via https://neon.com/ or locally)
5. Start both servers with `npm run dev`

## Database Schema
```sql
CREATE SCHEMA IF NOT EXISTS "public";

CREATE TABLE "books" (
    "isbn" VARCHAR(20) PRIMARY KEY,
    "book_title" VARCHAR(500) NOT NULL,
    "book_author" VARCHAR(300),
    "year_of_publication" INTEGER,
    "publisher" VARCHAR(300),
    "image_url_s" TEXT,
    "image_url_m" TEXT,
    "image_url_l" TEXT,
    "created_at" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "search_vector" TSVECTOR
);

CREATE TABLE "users" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "username" VARCHAR(50) NOT NULL UNIQUE,
    "password_hash" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE "user_books" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "book_isbn" VARCHAR(20) NOT NULL,
    "added_at" TIMESTAMP WITH TIME ZONE DEFAULT now(),
    CONSTRAINT "user_books_user_id_book_isbn_key" UNIQUE ("user_id", "book_isbn"),
    CONSTRAINT "user_books_book_isbn_fkey" FOREIGN KEY ("book_isbn") REFERENCES "books" ("isbn") ON DELETE CASCADE,
    CONSTRAINT "user_books_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE
);

CREATE INDEX "idx_user_books_user" ON "user_books" ("user_id");
CREATE INDEX "idx_users_username" ON "users" ("username");
CREATE INDEX "idx_books_search" ON "books" USING GIN ("search_vector");
```
## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Create a new account | No |
| POST | /api/auth/login | Log in (sets httpOnly cookie) | No |
| POST | /api/auth/logout | Log out | Yes |
| GET | /api/auth/profile | Get current user info | Yes |
| PUT | /api/user/username | Update username (checks uniqueness) | Yes |
| PUT | /api/user/password | Update password (requires current password) | Yes |
| DELETE | /api/user/account | Delete user and all collection data (atomic transaction) | Yes |
| GET | /api/books | Get all books with pagination and search (?page, ?limit, ?q) | No |
| GET | /api/books/:isbn | Get a single book by ISBN | No |
| GET | /api/user/books | Get user's collection with pagination and search | Yes |
| GET | /api/user/books/:isbn | Check if book is in user's collection | Yes |
| POST | /api/user/books/:isbn | Add book to user's collection | Yes |
| DELETE | /api/user/books/:isbn | Remove book from user's collection | Yes |

## Security measures
- All SQL queries use parameterized placeholders ($1, $2, ...) to prevent SQL injection.
- Passwords are hashed using bcrypt (12 salt rounds)
- JWT tokens are stored in httpOnly cookies (Secure and SameSite configured per environment).
- Rate limiting: stricter limits for authentication routes to prevent brute-force attacks (more relaxed on other routes).
- Account deletion uses a database transaction (BEGIN/COMMIT/ROLLBACK) to ensure data integrity (if one of the actions fails, no harm is done)
# Book Collection App
Full stack Web Application for managing a personal book collection. Built with PostgreSQL, Express, React and Node.js

This project is a part of my vocational qualification in information and communications technology and the scope has been kept to match the requirements of that level, with a bit of more complexity than required, purely to challenge myself.

**Live-demo:** https://the-librarium.vercel.app/ (backend takes some time to fire up due to Render's free version. Sit tight.)

**Database:** PostgreSQL (Neon) https://neon.com/

**Book data:** https://www.kaggle.com/code/fahadmehfoooz/book-recommendation-system/input

## Features
- User authentication with JWT, stored in httpOnly cookies and bcrypt password hashing.
- Full-text search on book titles, authors, publishers, and ISBN using PostgreSQL tsvector.
- Pagination for efficient book loading.
- Personal book collection management (add/remove books to user's collection with ownership verification).
- Internationalization using i18next.
- Security: Helmet, CORS with origin whitelist, rate limiting (stricter for auth routes), parameterized queries, and database transactions (for account/data deletion).

## Tech Stack
- Frontend: React, React Router, Tailwind CSS, Vite
- Backend: Node.js, Express, JWT, bcryptjs, Helmet, express-rate-limit
- Database: PostgreSQL (full-text search, transactions)
- Hosting: Vercel (frontend), Render (backend), Neon (database)

## Local Setup
1. Clone repository.
2. Install dependencies:
  - Backend-folder: `cd backend && npm install`
  - Frontend-folder: `cd frontend && npm install`
3. Create environment files (Create .env file to each folder and add these variables):
  - Backend-folder: `PORT`, `JWT_SECRET`, `DATABASE_URL`, `NODE_ENV`.
  - Frontend-folder: `VITE_API_URL`
4. Initialize the database schema (via https://neon.com/ or locally)
5. Start both servers with `npm run dev`

## Database Schema
```sql
CREATE SCHEMA IF NOT EXISTS "public";

CREATE TABLE "books" (
    "isbn" VARCHAR(20) PRIMARY KEY,
    "book_title" VARCHAR(500) NOT NULL,
    "book_author" VARCHAR(300),
    "year_of_publication" INTEGER,
    "publisher" VARCHAR(300),
    "image_url_s" TEXT,
    "image_url_m" TEXT,
    "image_url_l" TEXT,
    "created_at" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "search_vector" TSVECTOR
);

CREATE TABLE "users" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "username" VARCHAR(50) NOT NULL UNIQUE,
    "password_hash" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE "user_books" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "book_isbn" VARCHAR(20) NOT NULL,
    "added_at" TIMESTAMP WITH TIME ZONE DEFAULT now(),
    CONSTRAINT "user_books_user_id_book_isbn_key" UNIQUE ("user_id", "book_isbn"),
    CONSTRAINT "user_books_book_isbn_fkey" FOREIGN KEY ("book_isbn") REFERENCES "books" ("isbn") ON DELETE CASCADE,
    CONSTRAINT "user_books_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE
);

CREATE INDEX "idx_user_books_user" ON "user_books" ("user_id");
CREATE INDEX "idx_users_username" ON "users" ("username");
CREATE INDEX "idx_books_search" ON "books" USING GIN ("search_vector");
```
## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Create a new account | No |
| POST | /api/auth/login | Log in (sets httpOnly cookie) | No |
| POST | /api/auth/logout | Log out | Yes |
| GET | /api/auth/profile | Get current user info | Yes |
| PUT | /api/user/username | Update username (checks uniqueness) | Yes |
| PUT | /api/user/password | Update password (requires current password) | Yes |
| DELETE | /api/user/account | Delete user and all collection data (atomic transaction) | Yes |
| GET | /api/books | Get all books with pagination and search (?page, ?limit, ?q) | No |
| GET | /api/books/:isbn | Get a single book by ISBN | No |
| GET | /api/user/books | Get user's collection with pagination and search | Yes |
| GET | /api/user/books/:isbn | Check if book is in user's collection | Yes |
| POST | /api/user/books/:isbn | Add book to user's collection | Yes |
| DELETE | /api/user/books/:isbn | Remove book from user's collection | Yes |

## Security measures
- All SQL queries use parameterized placeholders ($1, $2, ...) to prevent SQL injection.
- Passwords are hashed using bcrypt (12 salt rounds)
- JWT tokens are stored in httpOnly cookies (Secure and SameSite configured per environment).
- Rate limiting: stricter limits for authentication routes to prevent brute-force attacks (more relaxed on other routes).
- Account deletion uses a database transaction (BEGIN/COMMIT/ROLLBACK) to ensure data integrity (if one of the actions fails, no harm is done)
