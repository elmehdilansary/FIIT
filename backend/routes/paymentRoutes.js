const express = require('express');
const router = express.Router();
const { createCheckoutSession, verifyPayment, getEnrollments, enrollFreeCourse } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

router.post('/checkout/:courseId', protect, createCheckoutSession);
router.post('/enroll-free/:courseId', protect, enrollFreeCourse);
router.get('/verify/:sessionId', protect, verifyPayment);
router.get('/enrollments', protect, getEnrollments);

module.exports = router;
