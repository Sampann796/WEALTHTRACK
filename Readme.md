# Full Stack WealthTrack Application

A full-stack web application designed to manager your digital wealth in one place, where a user registers, records their investments, and sees their total wealth, profit/loss and asset allocation on one dashboard.

## Tech Stack

### Frontend
- Next.js
- JavaScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- JavaScript
- REST API

### Database
- PostgreSQL
- pgAdmin 4

<!-- ### Development Tools
- Visual Studio Code
- Git & GitHub
- Postman
- npm -->

## Project Structure
#### (For Now!)
```text
WealthTrack/
│
├── frontend/               # Next.js application
│
├── backend/
│ ├── src/
│ │ ├── config/             # db config, env loading
│ │ ├── models/             # Sequelize models + associations
│ │ ├── migrations/         # table creation scripts
│ │ ├── seeders/            # seed investment_products
│ │ ├── routes/             # auth, investments, transactions...
│ │ ├── controllers/        # read req, call service, send res
│ │ ├── services/           # business logic + calculations
│ │ ├── middlewares/        # auth (JWT), validate, errorHandler
│ │ ├── validators/         # joi schemas
│ │ ├── docs/               # swagger definitions
│ │ └── app.js
│ ├── tests/ # jest unit + api tests
│ ├── .env.example
│ └── package.json
│
├── docs/                  # Project documentation
│
└── README.md
```

## Backend Architecture

The backend follows a modular, layered structure to separate responsibilities.

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Controllers | Handle HTTP requests and responses |
| Services | Implement business logic |
| Models | Handle database entities and operations |
| Middleware | Process and validate incoming requests |
| Config | Manage application configurations |
| Utils | Provide reusable helper functions |
| Validators | Validate request data |

<!-- ## Development Approach

Development is being carried out in stages:

1. Development environment setup.
2. Backend project initialization.
3. Backend architecture and folder organization.
4. Database configuration and integration.
5. API development.
6. Authentication and authorization.
7. Frontend development using Next.js.
8. Frontend and backend integration.
9. Testing and debugging.
10. Deployment. -->

## Project Status

**Current Phase:** Initial Backend Setup (Soon)
<!-- 
- [x] Development tools installation
- [x] Backend project initialization
- [x] Initial folder structure
- [ ] Database connection
- [ ] API development
- [ ] Authentication
- [ ] Frontend development
- [ ] Integration and testing
- [ ] Deployment -->

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL
- Git

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```
Create an `.env` file with:
```bash
PORT=5000

DB_USER=<username>
DB_HOST=<localhost>
DB_NAME=WealthTrack
DB_PASSWORD=<dbpassword>
DB_PORT=5432

JWT_SECRET=string
```

```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```
Start the backend development server:

```bash
npm run dev
```
### ONGOING WORK

- ✅ setup
- ✅ intalls
- ✅ Database setup
- ✅ Database connectivity
- ✅ setup sequelize
- ✅ 4 models creation `/src/models`
- ✅ 4 migration file creation `/src/migrations`
- ✅ 1 seeder file creation `/src/seeder`
- ✅ `/register`
- ✅ `/login`
- ✅ `/profile`
- ✅ `/products`

### ERD 
![alt text](ERD.pgerd.png)


### Test

#### `/register`
```json
{
    "name": "test",
    "email" : "test@gmail.com",
    "mobile": "1234567891",
    "password": "testpassword"   
}
```
Expected Output:
```json
{"message":"User Registered!","user":{"id":4,"name":"test","email":"test@gmail.com","mobile":"1234567891","password":"$2b$...","updatedAt":"2026-12-15T07:13:34.828Z","createdAt":"2026-12-15T07:13:34.828Z"}}
```

#### `/login`
```json
{
    "email" : "test@gmail.com",
    "password": "testpassword"   
}
```
Expected Output:
```json
{"message":"Logged IN!","user":{"id":4,"name":"test","email":"test@gmail.com","mobile":"1234567891"},"token":"eyt...","expiresIn":"1h"}
```

#### `/profile`
Authorization : Token

Expected Output:
```json
{"message":"You are in Profile!!","user":{"id":4,"email":"test@gmail.com","iat":1797318863,"exp":1797322463}}
```

#### `/products`

Expected Output:
```json
{"messages":"All products fetched!!","products":[{"id":1,"code":"MF","name":"Mutual Funds","description":"Professionally managed investment funds pooling money from multiple investors.","is_active":true,"createdAt":"2026-12-11T10:07:19.667Z","updatedAt":"2026-12-11T10:07:19.667Z"},{"id":2,"code":"STOCK","name":"Stocks / Equities"....}
```

#### `/investments`
```json
{
    "product_id": 1,
    "investment_name": "Parag",
    "invested_amount": 50000.00,
    "current_value": 56450.75,
    "investment_date": "2025-06-15",
    "maturity_date": "2025-06-19",
    "details": {
      "folio_number": "1029384756",
      "units": 684.52,
      "nav_at_purchase": 73.04,
      "mode": "Lumpsum"
    },
    "notes": "Long-term core equity portfolio allocation"
  }
```

Expected Output:
```json
{"success":true,"message":"Investment created!!","data":{"investment":{"id":5,"userId":6,"investmentProductId":1,"investment_name":"Parag","invested_amount":"50000.00","current_value":"56450.75","investment_date":"2025-06-15","maturity_date":"2025-06-19","details":{"mode":"Lumpsum","units":684.52,"folio_number":"1029384756","nav_at_purchase":73.04},"notes":"Long-term core equity portfolio allocation","updatedAt":"2026-12-17T10:22:38.032Z","createdAt":"2026-12-17T10:22:38.032Z","deletedAt":null},"transaction":{"id":5,"userId":6,"investment_id":5,"transaction_type":"INVEST","amount":"50000.00","transaction_date":"2025-06-15","remarks":"Initial investment","updatedAt":"2026-12-17T10:22:38.061Z","createdAt":"2026-12-17T10:22:38.061Z"}}}
```