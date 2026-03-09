const User = require('../models/User');

// @desc    Toggle course favorite
// @route   POST /api/favorites/:courseId
exports.toggleFavorite = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const courseId = req.params.courseId;
        const index = user.favorites.indexOf(courseId);

        if (index > -1) {
            user.favorites.splice(index, 1);
            await user.save();
            res.json({ message: 'Removed from favorites', favorites: user.favorites, isFavorite: false });
        } else {
            user.favorites.push(courseId);
            await user.save();
            res.json({ message: 'Added to favorites', favorites: user.favorites, isFavorite: true });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get user favorites
// @route   GET /api/favorites
exports.getFavorites = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('favorites');
        res.json(user.favorites);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
