# Affiliate Tracking System

A Server-to-Server (S2S) postback system for tracking affiliate marketing conversions. This system allows advertisers to notify affiliates of successful conversions through server-side communication, eliminating the need for browser-based tracking methods.

## System Overview

### What is a Postback?

In affiliate marketing, a postback (also known as Server-to-Server or S2S tracking) is a server-side notification that occurs when a conversion takes place. Instead of using browser-based tracking methods (like cookies or pixels), the advertiser's server directly communicates with the affiliate's server to report successful conversions.

### Flow

1. User clicks an affiliate link:
   ```
   http://localhost:5000/api/click?affiliate_id=1&campaign_id=10&click_id=abc123
   ```

2. The system stores the click information in the database.

3. When a conversion occurs, the advertiser sends a postback:
   ```
   http://localhost:5000/api/postback?affiliate_id=1&click_id=abc123&amount=100&currency=USD
   ```

4. The system validates the conversion and records it in the database.

## Features

- Click Tracking Endpoint
- Postback Endpoint for Conversion Tracking
- Affiliate Dashboard
- Unique Postback URL Generation
- PostgreSQL Database Storage

## Tech Stack

- Backend: Node.js + Express
- Frontend: React.js + Tailwind CSS
- Database: PostgreSQL

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Database Setup

1. Create a PostgreSQL database:
   ```sql
   CREATE DATABASE affiliate_system;
   ```

2. The tables will be automatically created when you start the backend server.

### Backend Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a .env file in the root directory:
   ```
   PORT=5000
   PG_USER=your_postgres_user
   PG_PASSWORD=your_postgres_password
   PG_HOST=localhost
   PG_PORT=5432
   PG_DATABASE=affiliate_system
   NODE_ENV=development
   ```

3. Start the server:
   ```bash
   npm run server
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

## API Endpoints

### Click Tracking
```
GET /api/click
Parameters:
- affiliate_id: Affiliate's ID
- campaign_id: Campaign ID
- click_id: Unique click identifier
```

### Postback
```
GET /api/postback
Parameters:
- affiliate_id: Affiliate's ID
- click_id: Click ID from the original click
- amount: Conversion amount
- currency: Currency code (e.g., USD)
```

### Get Affiliate Conversions
```
GET /api/affiliate/:id/conversions
Returns all conversions for the specified affiliate
```

## Testing the System

1. Generate a click:
   ```
   http://localhost:5000/api/click?affiliate_id=1&campaign_id=10&click_id=test123
   ```

2. Simulate a conversion:
   ```
   http://localhost:5000/api/postback?affiliate_id=1&click_id=test123&amount=100&currency=USD
   ```

3. View the conversion in the affiliate dashboard at:
   ```
   http://localhost:3000/dashboard
   ```

## Security Considerations

- Implement proper authentication for affiliates
- Add rate limiting for API endpoints
- Use HTTPS in production
- Validate all input parameters
- Implement fraud detection mechanisms
