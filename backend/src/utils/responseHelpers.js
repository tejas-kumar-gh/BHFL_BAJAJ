/**
 * responseHelpers.js - Utility functions for consistent API responses
 */

/**
 * Send a success response
 * @param {object} res - Express response object
 * @param {object} data - Response payload
 * @param {number} statusCode - HTTP status code (default 200)
 */
const sendSuccess = (res, data, statusCode = 200) => {
  res.status(statusCode).json({ success: true, ...data });
};

/**
 * Send an error response
 * @param {object} res - Express response object
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code (default 400)
 */
const sendError = (res, message = 'Invalid request', statusCode = 400) => {
  res.status(statusCode).json({ success: false, message });
};

module.exports = { sendSuccess, sendError };
