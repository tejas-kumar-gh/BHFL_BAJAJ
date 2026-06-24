/**
 * bfhlController.js - Controller for the /bfhl endpoint
 * Validates the request, delegates to hierarchyService, and returns the response.
 */

const { processHierarchy } = require('../services/hierarchyService');
const { sendError } = require('../utils/responseHelpers');

/**
 * POST /bfhl
 * Accepts: { "data": ["A->B", "A->C", ...] }
 * Returns: full hierarchy analysis including trees, cycles, invalids, duplicates, and summary
 */
const handleBfhl = (req, res) => {
  try {
    const { data } = req.body;

    // ── Validate incoming payload ──────────────────────────────────────────
    if (!req.body || typeof req.body !== 'object') {
      return sendError(res, 'Invalid request: body must be a JSON object');
    }

    if (data === undefined || data === null) {
      return sendError(res, 'Invalid request: "data" field is required');
    }

    if (!Array.isArray(data)) {
      return sendError(res, 'Invalid request: "data" must be an array');
    }

    // ── Process hierarchy ──────────────────────────────────────────────────
    const result = processHierarchy(data);

    // ── Build response ─────────────────────────────────────────────────────
    return res.status(200).json({
      user_id: 'tejas_kumar_04112005',
      email_id: 'tejas1537.be23@chitkarauniversity.edu.in',
      college_roll_number: '2311981537',
      hierarchies: result.hierarchies,
      invalid_entries: result.invalid_entries,
      duplicate_edges: result.duplicate_edges,
      summary: result.summary,
    });
  } catch (err) {
    console.error('Error in handleBfhl:', err);
    return sendError(res, 'Internal server error', 500);
  }
};

module.exports = { handleBfhl };
