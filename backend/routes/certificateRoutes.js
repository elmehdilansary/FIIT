const express = require('express');
const router = express.Router();
const { downloadCertificate } = require('../controllers/certificateController');
const { protect } = require('../middleware/auth');

router.get('/:enrollmentId', protect, downloadCertificate);

module.exports = router;
