const express = require('express');
const router = express.Router();
const { 
  getAffiliates, 
  getAffiliateConversions,
  getAffiliateClicks
} = require('../controllers/affiliateController');

// Get all affiliates
router.get('/', getAffiliates);

// Get affiliate clicks
router.get('/:id/clicks', getAffiliateClicks);

// Get affiliate conversions
router.get('/:id/conversions', getAffiliateConversions);

module.exports = router;
