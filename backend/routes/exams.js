const express = require('express');
const router = express.Router();
const { createExam, getAllExams, getExamById, deleteExam, submitExam } = require('../controllers/examController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

router.get('/', authenticateToken, getAllExams);
router.get('/:id', authenticateToken, getExamById);
router.post('/:id/submit', authenticateToken, submitExam);
router.post('/', authenticateToken, authorizeRole(['ADMIN']), createExam);
router.delete('/:id', authenticateToken, authorizeRole(['ADMIN']), deleteExam);

module.exports = router;
