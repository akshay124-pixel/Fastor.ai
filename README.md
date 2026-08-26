# CRM Lead Management REST API

A production-ready REST API backend for a Customer Relationship Management (CRM) system built with Node.js, Express, PostgreSQL, and Prisma ORM. This system allows employees to manage and claim leads submitted through public enquiry forms.

## Features

- **Employee Authentication**: Secure JWT-based authentication for employees
- **Public Lead Creation**: Prospective students can submit enquiries without authentication
- **Lead Claiming System**: Employees can claim unclaimed leads with race-condition protection
- **Private Lead Management**: Claimed leads become private and visible only to the claiming employee
- **Atomic Operations**: Database-level protection against concurrent claim attempts

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **Prisma ORM** - Type-safe database client
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Zod** - Request validation
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

## Project Structure

```
crm-lead-management/
├── prisma/
│   └── schema.prisma           # Database schema with models and relations
├── src/
│   ├── config/
│   │   └── env.js              # Environment configuration
│   ├── controllers/
│   │   ├── auth.controller.js  # Authentication handlers
│   │   └── lead.controller.js  # Lead management handlers
│   ├── middlewares/
│   │   ├── auth.middleware.js  # JWT authentication
│   │   ├── error.middleware.js # Centralized error handling
│   │   └── validate.middleware.js # Request validation
│   ├── routes/
│   │   ├── auth.routes.js      # Auth endpoints
│   │   └── lead.routes.js      # Lead endpoints
│   ├── services/
│   │   ├── auth.service.js     # Authentication business logic
│   │   └── lead.service.js     # Lead management business logic
│   ├── validators/
│   │   ├── auth.validator.js   # Auth request schemas
│   │   └── lead.validator.js   # Lead request schemas
│   ├── utils/
│   │   ├── apiError.js         # Custom error class
│   │   └── jwt.js              # JWT utilities
│   ├── app.js                  # Express app setup
│   └── server.js               # Server entry point
├── .env.example                # Environment variables template
├── .gitignore
├── package.json
├── postman_collection.json     # API testing collection
└── README.md
```

## Prerequisites

- **Node.js** (v14 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn**

## Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd crm-lead-management
```

2. **Install dependencies**

```bash
npm install
```

3. **Environment Setup**

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=5000
NODE_ENV=development

DATABASE_URL="postgresql://username:password@localhost:5432/crm_db"

JWT_SECRET="your_secure_secret_key_here"
JWT_EXPIRES_IN="1d"
```

**Important**: Replace the following in DATABASE_URL:
- `username` - Your PostgreSQL username
- `password` - Your PostgreSQL password
- `crm_db` - Your database name (create it first)

4. **Create PostgreSQL Database**

```sql
CREATE DATABASE crm_db;
```

5. **Generate Prisma Client**

```bash
npm run prisma:generate
```

6. **Run Database Migrations**

```bash
npm run prisma:migrate
```

This will create the `employees` and `leads` tables with proper relationships and indexes.

## Running the Application

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:5000`

## Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

## API Documentation

Base URL: `http://localhost:5000/api/v1`

### Authentication APIs

#### 1. Register Employee

**POST** `/auth/register`

Register a new employee account.

**Request Body:**
```json
{
  "name": "Akshay Kumar",
  "email": "akshay@example.com",
  "password": "Password123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Employee registered successfully",
  "data": {
    "id": 1,
    "name": "Akshay Kumar",
    "email": "akshay@example.com",
    "createdAt": "2026-08-26T10:00:00.000Z"
  }
}
```

**Error Response (409):**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

#### 2. Login Employee

**POST** `/auth/login`

Authenticate an employee and receive a JWT token.

**Request Body:**
```json
{
  "email": "akshay@example.com",
  "password": "Password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "employee": {
      "id": 1,
      "name": "Akshay Kumar",
      "email": "akshay@example.com"
    }
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Lead Management APIs

#### 3. Create Public Enquiry

**POST** `/leads`

**No Authentication Required** - Public endpoint for lead submission.

**Request Body:**
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "courseInterest": "Full Stack Development"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Lead created successfully",
  "data": {
    "id": 1,
    "name": "Rahul Sharma",
    "email": "rahul@example.com",
    "courseInterest": "Full Stack Development",
    "status": "UNCLAIMED",
    "claimedById": null,
    "claimedAt": null,
    "createdAt": "2026-08-26T10:30:00.000Z",
    "updatedAt": "2026-08-26T10:30:00.000Z"
  }
}
```

#### 4. Get Unclaimed Leads

**GET** `/leads/unclaimed`

**Authentication Required** - Fetch all unclaimed leads visible to employees.

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Unclaimed leads fetched successfully",
  "data": [
    {
      "id": 1,
      "name": "Rahul Sharma",
      "email": "rahul@example.com",
      "courseInterest": "Full Stack Development",
      "status": "UNCLAIMED",
      "claimedById": null,
      "claimedAt": null,
      "createdAt": "2026-08-26T10:30:00.000Z",
      "updatedAt": "2026-08-26T10:30:00.000Z"
    }
  ]
}
```

#### 5. Claim Lead

**PATCH** `/leads/:id/claim`

**Authentication Required** - Claim an unclaimed lead.

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**URL Parameters:**
- `id` - Lead ID (integer)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Lead claimed successfully",
  "data": {
    "id": 1,
    "name": "Rahul Sharma",
    "email": "rahul@example.com",
    "courseInterest": "Full Stack Development",
    "status": "CLAIMED",
    "claimedById": 1,
    "claimedAt": "2026-08-26T10:45:00.000Z",
    "createdAt": "2026-08-26T10:30:00.000Z",
    "updatedAt": "2026-08-26T10:45:00.000Z",
    "claimedBy": {
      "id": 1,
      "name": "Akshay Kumar",
      "email": "akshay@example.com"
    }
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Lead not found"
}
```

**Error Response (409):**
```json
{
  "success": false,
  "message": "Lead has already been claimed by another employee"
}
```

#### 6. Get My Claimed Leads

**GET** `/leads/my-leads`

**Authentication Required** - Fetch leads claimed by the authenticated employee.

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Your claimed leads fetched successfully",
  "data": [
    {
      "id": 1,
      "name": "Rahul Sharma",
      "email": "rahul@example.com",
      "courseInterest": "Full Stack Development",
      "status": "CLAIMED",
      "claimedById": 1,
      "claimedAt": "2026-08-26T10:45:00.000Z",
      "createdAt": "2026-08-26T10:30:00.000Z",
      "updatedAt": "2026-08-26T10:45:00.000Z"
    }
  ]
}
```

### Health Check

**GET** `/health`

Check if the API is running.

**Success Response (200):**
```json
{
  "status": "OK",
  "message": "CRM API is running"
}
```

## Authentication

Protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

After successful login, include the token in all protected API requests.

## Lead Claiming Logic

### How It Works

1. **Initial State**: When a lead is created, it has:
   - `status = UNCLAIMED`
   - `claimedById = null`
   - `claimedAt = null`

2. **Visibility**: All authenticated employees can see unclaimed leads via `/leads/unclaimed`

3. **Claiming**: When an employee claims a lead:
   - `status` changes to `CLAIMED`
   - `claimedById` is set to the employee's ID
   - `claimedAt` is set to the current timestamp
   - The lead disappears from the unclaimed list
   - The lead becomes visible only to the claiming employee

4. **Privacy**: Other employees cannot see claimed leads

### Race Condition Handling

The system uses **Prisma's atomic update with conditions** to prevent race conditions:

```javascript
await prisma.lead.update({
  where: {
    id: leadId,
    status: 'UNCLAIMED',
    claimedById: null,
  },
  data: {
    status: 'CLAIMED',
    claimedById: employeeId,
    claimedAt: new Date(),
  },
});
```

**How it prevents race conditions:**

- The `where` clause includes conditions that must be true for the update to succeed
- If two employees try to claim the same lead simultaneously, only ONE will succeed
- The database-level constraint ensures atomicity
- The second employee receives a clear error: "Lead has already been claimed by another employee"

This is a **safe, transactional approach** that doesn't require manual locking or additional read operations.

## Database Schema

### Employee Model

```prisma
model Employee {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  leads     Lead[]
}
```

### Lead Model

```prisma
model Lead {
  id             Int        @id @default(autoincrement())
  name           String
  email          String
  courseInterest String
  status         LeadStatus @default(UNCLAIMED)
  claimedById    Int?
  claimedAt      DateTime?
  createdAt      DateTime   @default(now())
  updatedAt      DateTime   @updatedAt
  claimedBy      Employee?  @relation(fields: [claimedById], references: [id])
  
  @@index([status])
  @@index([claimedById])
}
```

### Relationships

- One Employee can claim many Leads
- One Lead can be claimed by only one Employee
- The relationship is optional (nullable) since leads start unclaimed

## Error Handling

The API uses centralized error handling with consistent response formats:

### Error Response Format

```json
{
  "success": false,
  "message": "Error description"
}
```

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required or failed)
- `404` - Not Found
- `409` - Conflict (duplicate email, already claimed lead)
- `500` - Internal Server Error

## Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Environment Variables**: Sensitive data in .env
- **Helmet**: Security headers
- **CORS**: Configurable cross-origin requests
- **Input Validation**: Zod schemas for all inputs
- **No Password Exposure**: Passwords never returned in responses

## Testing with Postman

Import the `postman_collection.json` file into Postman to test all endpoints.

### Collection Variables

The collection uses these variables:
- `baseUrl` - API base URL (default: `http://localhost:5000/api/v1`)
- `token` - JWT token (auto-set after login)
- `leadId` - Lead ID for claim operation

### Testing Workflow

1. **Register** a new employee
2. **Login** with credentials (token saved automatically)
3. **Create** a public lead
4. **Get Unclaimed Leads** (requires token)
5. **Claim Lead** using a lead ID
6. **Get My Leads** to see claimed leads

## Important Assumptions

1. **Email Uniqueness**: Employee emails must be unique
2. **Lead Visibility**: Unclaimed leads are visible to all employees
3. **Claim Permanence**: Once claimed, a lead cannot be unclaimed or transferred
4. **No Lead Deletion**: The API doesn't include lead deletion (can be added if needed)
5. **Single Database**: Uses a single PostgreSQL database instance

## Development Notes

- Uses CommonJS modules (require/module.exports)
- Database indexes on `status` and `claimedById` for query performance
- Atomic updates prevent race conditions at the database level
- Error messages are user-friendly but don't expose internal details
- Passwords are hashed before storage, never returned in responses

## Troubleshooting

### Database Connection Error

If you see `P1001: Can't reach database server`:
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Ensure the database exists
- Verify credentials

### Prisma Client Error

If you see `@prisma/client did not initialize yet`:
```bash
npm run prisma:generate
```

### Migration Errors

If migrations fail:
```bash
npx prisma migrate reset
npm run prisma:migrate
```

**Warning**: This will delete all data.

## Future Enhancements

Potential features for future versions:
- Lead status updates (contacted, converted, etc.)
- Lead assignment/transfer between employees
- Lead search and filtering
- Employee roles and permissions
- Lead activity history
- Email notifications
- Pagination for lead lists
- Lead analytics and reporting

## License

ISC

---

**Built with ❤️ using Node.js, Express, PostgreSQL, and Prisma**
