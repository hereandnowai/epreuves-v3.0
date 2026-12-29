const express = require('express');
const router = express.Router();
const { getMyResults, getAllResults } = require('../controllers/resultController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

router.get('/my-results', authenticateToken, getMyResults);
router.get('/all', authenticateToken, authorizeRole(['ADMIN']), getAllResults);

module.exports = router;
