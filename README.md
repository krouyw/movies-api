# Movies API

<p align="center">
  <img src="./docs/swagger.png" width="850"/>
</p>

## Description

**Movies API** is a RESTful backend built with NestJS for managing movies, users, playlists, and statistics.

The project demonstrates authentication, role-based authorization, scheduled reporting, data export, and structured modular architecture.

Designed as a production-style backend application.

---

## Tech Stack

- Node.js
- NestJS
- TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Role & Permission-based Authorization
- Swagger (OpenAPI 3)
- Jest (Unit & E2E testing)

---

## Key Features

- JWT authentication (signin + magic link)
- Role & permission system
- Movies, genres, directors CRUD
- Playlists with visibility & popularity tracking
- Scheduled statistics reports
- JSON & CSV data export
- Email integration (SMTP)
- Swagger documentation
- Global validation & strict DTO handling
- Unit and E2E tests

---

## Architecture

The project follows a modular NestJS architecture:

- Auth module (JWT + Guards)
- User module
- Movie module
- Playlist module
- Genre & Director modules
- Report module (Cron-based statistics)
- Export module (JSON/CSV streaming)

Global guards enforce authentication and role-based access control.

---

## API Documentation

Swagger UI is available at:

```
http://localhost:3000/docs
```

Use the **Authorize** button to provide a Bearer JWT token.

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env`:

```bash
JWT_SECRET=your_secret
PORT=3000
DB_CONNECTION_STRING=mongodb://localhost/movies
CLIENT_URL=http://localhost:3000
MAIL_SERVER=smtp.gmail.com
FROM_EMAIL=you@example.com
MAIL_TOKEN=your_email_token
```

### 3. Run the app

```bash
npm run start:dev
```

Swagger:
`http://localhost:3000/docs`

---

## Testing

```bash
npm run test
npm run test:e2e
npm run test:cov
```

---

## Example Request

```http
POST /movie
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Fast Five",
  "year": 2011,
  "duration": 130
}
```
