# Affiliate Tracking System

A modern affiliate tracking system built with Node.js, React, and PostgreSQL that helps track and manage affiliate marketing campaigns through click tracking and postback conversions.

## System Overview

### What is a Postback?

A postback (also known as a webhook or server-to-server callback) is a method used in affiliate marketing to track conversions. Here's how it works:

1. When a user clicks an affiliate link, our system generates a unique `click_id`
2. If the user completes a purchase, the advertiser's system sends a postback request to our system
3. The postback includes the original `click_id`, allowing us to match the conversion to the correct click and affiliate
4. This server-to-server communication ensures reliable conversion tracking

## Features

- **Click Tracking**: Track affiliate clicks with unique click IDs
- **Postback Integration**: Handle conversion tracking via postback URLs
- **Affiliate Dashboard**: View clicks and conversions in real-time
- **Campaign Management**: Track performance across multiple campaigns
- **Secure Authentication**: Affiliate-specific access to dashboard and stats

## Tech Stack

- **Frontend**: React with TypeScript, Tailwind CSS
- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Authentication**: JWT-based authentication

## Database Schema

```sql
-- Affiliates table
CREATE TABLE affiliates (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);

-- Campaigns table
CREATE TABLE campaigns (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);

-- Clicks table
CREATE TABLE clicks (
  id SERIAL PRIMARY KEY,
  affiliate_id INTEGER REFERENCES affiliates(id),
  campaign_id INTEGER REFERENCES campaigns(id),
  click_id VARCHAR(255) NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(affiliate_id, campaign_id, click_id)
);

-- Conversions table
CREATE TABLE conversions (
  id SERIAL PRIMARY KEY,
  click_id VARCHAR(255) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Local Development Setup

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```env
   PG_USER=postgres
   PG_PASSWORD=postgres
   PG_HOST=localhost
   PG_PORT=5432
   PG_DATABASE=affiliate_tracking
   PORT=8080
   ```

4. Start the backend server:
   ```bash
   npm start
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

3. Start the frontend development server:
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`

### PostgreSQL Setup

1. Create a new database:
   ```sql
   CREATE DATABASE affiliate_tracking;
   ```

2. The tables will be automatically created when you start the backend server for the first time.

## API Endpoints

### Click Tracking

```http
GET /api/click
```

Query Parameters:
- `affiliate_id` (required): The ID of the affiliate
- `campaign_id` (required): The ID of the campaign
- `click_id` (required): A unique identifier for the click

Example:
```http
GET http://localhost:8080/api/click?affiliate_id=123&campaign_id=456&click_id=unique_click_789
```

### Conversion Tracking (Postback)

```http
GET /api/postback
```

Query Parameters:
- `affiliate_id` (required): The ID of the affiliate
- `click_id` (required): The click ID from the original click
- `amount` (required): The conversion amount
- `currency` (required): The currency code (e.g., USD)

Example:
```http
GET http://localhost:8080/api/postback?affiliate_id=123&click_id=unique_click_789&amount=99.99&currency=USD
```

### Affiliate Dashboard API

```http
GET /api/affiliate/{affiliateId}/clicks
GET /api/affiliate/{affiliateId}/conversions
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.