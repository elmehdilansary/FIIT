const sendEmail = require('../utils/sendEmail');

// @desc    Submit contact form
// @route   POST /api/contact
exports.submitContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Email validation
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Please enter a valid email' });
        }

        // Send notification email
        try {
            await sendEmail({
                to: 'contact@fiit.ma',
                subject: `[Contact Form] ${subject}`,
                html: `
                <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); border-radius: 16px; overflow: hidden;">
                    <div style="background: linear-gradient(135deg, #0d9488 0%, #14b8a6 100%); padding: 30px; text-align: center;">
                        <h1 style="color: white; margin: 0; font-size: 22px;">📩 New Contact Form Submission</h1>
                    </div>
                    <div style="padding: 30px; color: #e2e8f0;">
                        <p><strong>From:</strong> ${name} (${email})</p>
                        <p><strong>Subject:</strong> ${subject}</p>
                        <div style="background: rgba(255,255,255,0.05); border-radius: 12px; padding: 20px; margin: 20px 0;">
                            <p style="color: #94a3b8; line-height: 1.8;">${message}</p>
                        </div>
                    </div>
                </div>
                `
            });
        } catch (emailError) {
            console.log('Contact email failed (non-critical):', emailError.message);
        }

        // Send confirmation to user
        try {
            await sendEmail({
                to: email,
                subject: 'FIIT - Nous avons reçu votre message',
                html: `
                <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); border-radius: 16px; overflow: hidden;">
                    <div style="background: linear-gradient(135deg, #0d9488 0%, #14b8a6 100%); padding: 30px; text-align: center;">
                        <h1 style="color: white; margin: 0; font-size: 22px;">🎓 FIIT</h1>
                    </div>
                    <div style="padding: 30px; color: #e2e8f0;">
                        <h2 style="color: #14b8a6; margin-top: 0;">Merci ${name} ! ✅</h2>
                        <p>Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.</p>
                        <p style="color: #64748b; font-size: 13px; margin-top: 20px;">L'équipe FIIT</p>
                    </div>
                </div>
                `
            });
        } catch (e) {
            // Non-critical
        }

        res.json({ message: 'Message sent successfully' });
    } catch (error) {
        console.error('Contact error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
