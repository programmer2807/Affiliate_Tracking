const express = require('express');
const router = express.Router();
const { 
  trackClick, 
  trackConversion 
} = require('../controllers/trackingController');

// Track click
router.get('/click', trackClick);

// Track conversion (postback)
router.get('/postback', trackConversion);

module.exports = router;
