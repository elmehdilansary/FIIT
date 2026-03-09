const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, html }) => {
    // Create Ethereal test account for development
    let transporter;

    try {
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        });
    } catch (err) {
        // Fallback: just log the email
        console.log('Email would be sent to:', to);
        console.log('Subject:', subject);
        return;
    }

    const info = await transporter.sendMail({
        from: '"TaalimPro E-learning" <noreply@taalimpro.ma>',
        to,
        subject,
        html,
    });

    console.log('Email sent:', info.messageId);
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
};

module.exports = sendEmail;
