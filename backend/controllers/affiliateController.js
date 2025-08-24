const { pool } = require('../config/db');

// Get all affiliates
const getAffiliates = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM affiliates');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching affiliates:', err);
    res.status(500).json({ 
      status: 'error', 
      message: 'Error fetching affiliates' 
    });
  }
};

// Get affiliate conversions
const getAffiliateConversions = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        c.click_id,
        cv.amount,
        cv.currency,
        cv.timestamp,
        cm.name as campaign_name
      FROM conversions cv
      JOIN clicks c ON c.click_id = cv.click_id
      JOIN campaigns cm ON cm.id = c.campaign_id
      WHERE c.affiliate_id = $1
      ORDER BY cv.timestamp DESC
    `, [req.params.id]);

    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching conversions:', err);
    res.status(500).json({ 
      status: 'error', 
      message: 'Error fetching conversions' 
    });
  }
};

// Get affiliate clicks
const getAffiliateClicks = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        c.id,
        c.click_id,
        c.timestamp,
        cm.name as campaign_name
      FROM clicks c
      JOIN campaigns cm ON cm.id = c.campaign_id
      WHERE c.affiliate_id = $1
      ORDER BY c.timestamp DESC
    `, [req.params.id]);

    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching clicks:', err);
    res.status(500).json({ 
      status: 'error', 
      message: 'Error fetching clicks' 
    });
  }
};

module.exports = {
  getAffiliates,
  getAffiliateConversions,
  getAffiliateClicks
};
