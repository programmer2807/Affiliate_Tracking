const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD || 'postgres',
  host: process.env.PG_HOST || 'localhost',
  port: process.env.PG_PORT || 5432,
  database: process.env.PG_DATABASE || 'postgres',
});

// Initialize database tables
const initDb = async () => {
  try {
    const client = await pool.connect();
    
    await client.query(`
      CREATE TABLE IF NOT EXISTS affiliates (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      );

      CREATE TABLE IF NOT EXISTS campaigns (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      );

      CREATE TABLE IF NOT EXISTS clicks (
        id SERIAL PRIMARY KEY,
        affiliate_id INTEGER REFERENCES affiliates(id),
        campaign_id INTEGER REFERENCES campaigns(id),
        click_id VARCHAR(255) NOT NULL,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(affiliate_id, campaign_id, click_id)
      );

      CREATE TABLE IF NOT EXISTS conversions (
        id SERIAL PRIMARY KEY,
        click_id VARCHAR(255) NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        currency VARCHAR(3) NOT NULL,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Insert sample affiliates if none exist
    const affiliatesExist = await client.query('SELECT COUNT(*) FROM affiliates');
    if (affiliatesExist.rows[0].count === '0') {
      await client.query(`
        INSERT INTO affiliates (name) VALUES 
        ('Affiliate One'),
        ('Affiliate Two'),
        ('Affiliate Three')
      `);
      console.log('Sample affiliates created');
    }

    // Insert sample campaigns if none exist
    const campaignsExist = await client.query('SELECT COUNT(*) FROM campaigns');
    if (campaignsExist.rows[0].count === '0') {
      await client.query(`
        INSERT INTO campaigns (name) VALUES 
        ('Summer Sale'),
        ('Black Friday'),
        ('Holiday Special')
      `);
      console.log('Sample campaigns created');
    }

    // Insert sample clicks and conversions if none exist
    const clicksExist = await client.query('SELECT COUNT(*) FROM clicks');
    if (clicksExist.rows[0].count === '0') {
      // Add sample clicks
      await client.query(`
        INSERT INTO clicks (affiliate_id, campaign_id, click_id) VALUES 
        (1, 1, 'click_123'),
        (1, 2, 'click_456'),
        (2, 1, 'click_789')
      `);
      
      // Add sample conversions
      await client.query(`
        INSERT INTO conversions (click_id, amount, currency) VALUES 
        ('click_123', 99.99, 'USD'),
        ('click_456', 149.99, 'USD')
      `);
      console.log('Sample clicks and conversions created');
    }

    console.log('Database tables created successfully');
    client.release();
  } catch (err) {
    console.error('Error initializing database:', err);
    throw err;
  }
};

module.exports = { pool, initDb };
