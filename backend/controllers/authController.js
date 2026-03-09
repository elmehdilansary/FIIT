const jwt = require('jsonwebtoken');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register user
// @route   POST /api/auth/register
exports.register = async (req, res) => {
    try {
        const { name, email, password, language } = req.body;
        const normalizedEmail = (email || '').trim().toLowerCase();

        // Validation
        if (!name || !normalizedEmail || !password) {
            return res.status(400).json({ message: 'Please fill in all fields' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        // Check if user exists
        const userExists = await User.findOne({ email: normalizedEmail });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists with this email' });
        }

        // Create user
        const user = await User.create({
            name,
            email: normalizedEmail,
            password,
            language: language || 'fr'
        });

        // Send confirmation email
        try {
            await sendEmail({
                to: user.email,
                subject: 'Bienvenue sur FIIT - Plateforme E-learning',
                html: `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); border-radius: 16px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #0d9488 0%, #14b8a6 100%); padding: 40px 30px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">🎓 FIIT</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0;">Plateforme E-learning Marocaine</p>
            </div>
            <div style="padding: 30px; color: #e2e8f0;">
              <h2 style="color: #14b8a6; margin-top: 0;">Bienvenue ${user.name} ! 🎉</h2>
              <p>Votre compte a été créé avec succès. Vous pouvez maintenant :</p>
              <ul style="color: #94a3b8; line-height: 2;">
                <li>📚 Explorer nos cours</li>
                <li>❤️ Ajouter des cours à vos favoris</li>
                <li>🎓 Obtenir des certificats</li>
                <li>🗺️ Découvrir nos centres de formation</li>
              </ul>
              <a href="${process.env.CLIENT_URL}/courses" style="display: inline-block; background: linear-gradient(135deg, #0d9488, #14b8a6); color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 15px;">Découvrir les cours</a>
            </div>
            <div style="background: rgba(0,0,0,0.2); padding: 20px 30px; text-align: center; color: #64748b; font-size: 13px;">
              <p>© 2024 FIIT - Plateforme E-learning Marocaine</p>
            </div>
          </div>
        `
            });
        } catch (emailError) {
            console.log('Email sending failed (non-critical):', emailError.message);
        }

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            language: user.language,
            profilePicture: user.profilePicture,
            favorites: user.favorites,
            token: generateToken(user._id)
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Login user
// @route   POST /api/auth/login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const normalizedEmail = (email || '').trim().toLowerCase();

        if (!normalizedEmail || !password) {
            return res.status(400).json({ message: 'Please provide email and password' });
        }

        // Find user with password field
        const user = await User.findOne({ email: normalizedEmail }).select('+password');
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            language: user.language,
            profilePicture: user.profilePicture,
            favorites: user.favorites,
            token: generateToken(user._id)
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get current user
// @route   GET /api/auth/me
exports.getMe = async (req, res) => {
    try {
        res.json(req.user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
exports.updateProfile = async (req, res) => {
    try {
        const { name, language } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (name) user.name = name;
        if (language) user.language = language;

        await user.save();

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            language: user.language,
            profilePicture: user.profilePicture,
            favorites: user.favorites
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
// @desc    Update profile picture
// @route   PUT /api/auth/profile-picture
exports.updateProfilePicture = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload an image' });
        }

        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Save the image path
        const baseUrl = `${req.protocol}://${req.get('host')}`;
        user.profilePicture = `/uploads/${req.file.filename}`;
        await user.save();

        res.json({
            message: 'Profile picture updated successfully',
            profilePicture: user.profilePicture
        });
    } catch (error) {
        console.error('Update profile picture error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
