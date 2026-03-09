const Center = require('../models/Center');
const mongoose = require('mongoose');

// @desc    Get all centers
// @route   GET /api/centers
exports.getCenters = async (req, res) => {
    try {
        const { city } = req.query;
        const filter = {};
        if (city) filter.city = { $regex: city, $options: 'i' };

        const centers = await Center.find(filter).populate('courses');
        res.json(centers);
    } catch (error) {
        console.error('Get centers error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get single center
// @route   GET /api/centers/:id
exports.getCenter = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).json({ message: 'Center not found' });
        }
        const center = await Center.findById(req.params.id).populate('courses');
        if (!center) {
            return res.status(404).json({ message: 'Center not found' });
        }
        res.json(center);
    } catch (error) {
        console.error('Get center error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
