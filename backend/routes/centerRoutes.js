const express = require('express');
const router = express.Router();
const { getCenters, getCenter } = require('../controllers/centerController');

router.get('/', getCenters);
router.get('/:id', getCenter);

module.exports = router;
