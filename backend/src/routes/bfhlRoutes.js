/**
 * bfhlRoutes.js - Route definitions for the BFHL API
 */

const express = require('express');
const router = express.Router();
const { handleBfhl } = require('../controllers/bfhlController');

// POST /bfhl - Process hierarchy data
router.post('/bfhl', handleBfhl);

module.exports = router;
