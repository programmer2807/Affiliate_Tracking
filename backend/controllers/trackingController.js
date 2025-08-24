const { pool } = require('../config/db');

// Track click
const trackClick = async (req, res) => {
  const { affiliate_id, campaign_id, click_id } = req.query;

  if (!affiliate_id || !campaign_id || !click_id) {
    return res.status(400).json({ 
      status: 'error', 
      message: 'Missing required parameters' 
    });
  }

  try {
    await pool.query(
      'INSERT INTO clicks (affiliate_id, campaign_id, click_id) VALUES ($1, $2, $3)',
      [affiliate_id, campaign_id, click_id]
    );
    res.json({ status: 'success', message: 'Click tracked' });
  } catch (err) {
    console.error('Error tracking click:', err);
    res.status(500).json({ 
      status: 'error', 
      message: 'Error tracking click' 
    });
  }
};

// Track conversion via postback
const trackConversion = async (req, res) => {
  const { affiliate_id, click_id, amount, currency } = req.query;

  if (!affiliate_id || !click_id || !amount || !currency) {
    return res.status(400).json({ 
      status: 'error', 
      message: 'Missing required parameters' 
    });
  }

  try {
    // Verify click exists for this affiliate
    const clickResult = await pool.query(
      'SELECT id FROM clicks WHERE affiliate_id = $1 AND click_id = $2',
      [affiliate_id, click_id]
    );

    if (clickResult.rows.length === 0) {
      return res.status(404).json({ 
        status: 'error', 
        message: 'Invalid click_id or affiliate_id' 
      });
    }

    // Record conversion
    await pool.query(
      'INSERT INTO conversions (click_id, amount, currency) VALUES ($1, $2, $3)',
      [click_id, amount, currency]
    );

    res.json({ status: 'success', message: 'Conversion tracked' });
  } catch (err) {
    console.error('Error tracking conversion:', err);
    res.status(500).json({ 
      status: 'error', 
      message: 'Error tracking conversion' 
    });
  }
};

module.exports = {
  trackClick,
  trackConversion
};
