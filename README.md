# SPARDHA – Student & Career Development Platform

SPARDHA is a web platform designed to bring student opportunities and career-development activities into one place. Students can create an account, explore events and submit applications, while administrators can manage platform activities and review submitted applications.

## Features

### Student
- Register and log in to a student account.
- Access a personal dashboard.
- Browse available events and register for them.
- Submit internship and Campus Ambassador applications.
- View application and event information from the dashboard.
- Verify certificates using a certificate ID.

### Admin
- Access an admin dashboard.
- Review and manage student applications.
- Create and manage events.
- Issue certificates and make them available for verification.
- View dashboard information and application statistics.

### Authentication and data
- JWT-based authentication using an HTTP-only session cookie.
- Password hashing with bcryptjs.
- Role-aware access for student and admin workflows.
- MongoDB data models managed with Mongoose.
- Mock database fallback when a MongoDB connection is unavailable.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Frontend | React 19, JavaScript |
| Styling | Tailwind CSS 4 |
| Backend | Next.js Route Handlers / Node.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Icons | Lucide React |

## Getting Started

### Prerequisites
- Node.js and npm
- MongoDB database (for persistent data)

### 1. Clone the repository

```bash
git clone https://github.com/saargi15/Spardha-website.git
cd Spardha-website
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
```

Keep your real credentials private. Do not commit `.env.local` or share your database connection string or JWT secret.

The application includes a mock database fallback when MongoDB is not configured or a connection cannot be established. The mock store is intended for development; use MongoDB for persistent application data.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint |

## Main Application Areas

- `/register` – Create an account
- `/login` – Sign in
- `/dashboard` – Student or admin dashboard
- `/events` – Browse and register for events
- `/ambassador` – Campus Ambassador application
- `/verify` – Verify a certificate using its ID

API route handlers are organised under `src/app/api`. Reusable UI components, authentication helpers, database connection logic and Mongoose models are organised under `src/components`, `src/context`, `src/lib` and `src/models`.

## Project Structure

```text
src/
├── app/
│   ├── api/          # Backend API route handlers
│   ├── dashboard/    # Student and admin dashboards
│   ├── events/       # Event listing and registration
│   ├── ambassador/   # Campus Ambassador application
│   ├── login/        # Login page
│   ├── register/     # Registration page
│   └── verify/       # Certificate verification
├── components/       # Shared UI components
├── context/          # Authentication context
├── lib/              # Authentication, database and helpers
└── models/           # Mongoose data models
```

## Future Improvements

- Add automated tests for authentication and core user workflows.
- Improve form validation, error handling and accessibility.
- Add deployment and environment-specific configuration documentation.
- Add screenshots and a live demo link when available.

---

**Repository:** [github.com/saargi15/Spardha-website](https://github.com/saargi15/Spardha-website)
