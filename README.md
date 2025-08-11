# Backend API for Wheel Web Leads

This is the backend API for the Wheel Web Leads application, built with Node.js, Express, and PostgreSQL.

## Features

- **Leads Management**: Create, read, and manage leads with JSONB data storage
- **Disbursements Management**: Track and manage loan disbursements
- **RESTful API**: Clean REST endpoints for all operations
- **PostgreSQL with JSONB**: Flexible data storage using PostgreSQL's JSONB format

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. Clone the repository and navigate to the backend directory:

   ```bash
   cd Backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file based on `env.template`:

   ```bash
   cp env.template .env
   ```

4. Update the `.env` file with your database credentials:
   ```env
   DB_USER=your_username
   DB_HOST=localhost
   DB_NAME=wheel_web_leads
   DB_PASSWORD=your_password
   DB_PORT=5432
   PORT=5000
   NODE_ENV=development
   ```

## Database Setup

1. Create a PostgreSQL database:

   ```sql
   CREATE DATABASE wheel_web_leads;
   ```

2. Run the schema file to create tables:
   ```bash
   psql -U your_username -d wheel_web_leads -f schema.sql
   ```

## Data Structure

### Leads Table

The leads table stores lead information in JSONB format with the following structure:

```json
{
	"lead_id": "8855",
	"name": "John Doe",
	"stage": "Qualified",
	"type": "Vehicle Loan",
	"source": "Website",
	"mobile_no": "9876543210",
	"email": "john@example.com",
	"loan_amount": "500000",
	"vehicle_variant": "SUV",
	"rc_no": "MH12AB1234",
	"date_time": "2025-01-20T10:00:00"
}
```

### Disbursements Table

The disbursements table stores disbursement information in JSONB format:

```json
{
	"lead_id": "8855",
	"customer_name": "John Doe",
	"disbursement_id": "D001",
	"disbursement_amount": "500000",
	"disbursement_type": "Vehicle Loan",
	"disbursement_method": "Bank Transfer",
	"bank_name": "HDFC Bank",
	"account_number": "1234567890",
	"ifsc_code": "HDFC0001234",
	"vehicle_details": "SUV Model X",
	"rc_number": "MH12AB1234",
	"insurance_details": "Comprehensive",
	"documents_submitted": "All Required",
	"pending_documents": "None",
	"verification_status": "Completed",
	"executive_name": "Jane Smith",
	"branch_name": "Mumbai Central",
	"remarks": "Loan disbursed successfully",
	"date_time": "2025-01-20T10:00:00"
}
```

## API Endpoints

### Leads

- `POST /api/leads` - Create a new lead
- `GET /api/leads` - Get all leads
- `GET /api/leads/:id` - Get a specific lead by ID

### Disbursements

- `POST /api/disbursements` - Create a new disbursement
- `GET /api/disbursements` - Get all disbursements
- `GET /api/disbursements/:id` - Get a specific disbursement by ID

## Running the Application

1. Start the server:

   ```bash
   npm start
   ```

2. The server will start on port 5000 (or the port specified in your .env file)

3. Test the API:
   ```bash
   curl http://localhost:5000/
   ```

## Development

- The server runs in development mode by default
- Database connection is tested on startup
- CORS is enabled for frontend integration
- JSONB queries are optimized with proper field extraction

## Troubleshooting

- **Database Connection Issues**: Check your `.env` file and ensure PostgreSQL is running
- **JSONB Data Issues**: Ensure your data follows the expected JSON structure
- **Port Conflicts**: Change the PORT in your `.env` file if port 5000 is already in use
