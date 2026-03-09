const express = require('express');
const router = express.Router();
const { register, login, getMe, updateProfile, updateProfilePicture } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/profile-picture', protect, upload.single('profilePicture'), updateProfilePicture);

module.exports = router;
