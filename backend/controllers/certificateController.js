const PDFDocument = require('pdfkit');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Download certificate PDF
// @route   GET /api/certificates/:enrollmentId
exports.downloadCertificate = async (req, res) => {
    try {
        const enrollment = await Enrollment.findById(req.params.enrollmentId);

        if (!enrollment) {
            return res.status(404).json({ message: 'Enrollment not found' });
        }

        if (enrollment.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        if (enrollment.paymentStatus !== 'completed') {
            return res.status(400).json({ message: 'Payment not completed' });
        }

        const course = await Course.findById(enrollment.course);
        const user = await User.findById(enrollment.user);

        // Generate PDF
        const doc = new PDFDocument({
            layout: 'landscape',
            size: 'A4',
            margins: { top: 0, bottom: 0, left: 0, right: 0 }
        });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=certificate-${enrollment._id}.pdf`);
        doc.pipe(res);

        const width = 841.89;
        const height = 595.28;

        // Background
        doc.rect(0, 0, width, height).fill('#0f172a');

        // Border decoration
        doc.rect(20, 20, width - 40, height - 40)
            .lineWidth(2)
            .stroke('#14b8a6');

        doc.rect(30, 30, width - 60, height - 60)
            .lineWidth(1)
            .stroke('#0d9488');

        // Corner decorations
        const cornerSize = 40;
        const corners = [
            [35, 35], [width - 35 - cornerSize, 35],
            [35, height - 35 - cornerSize], [width - 35 - cornerSize, height - 35 - cornerSize]
        ];
        corners.forEach(([x, y]) => {
            doc.rect(x, y, cornerSize, cornerSize).lineWidth(1).stroke('#14b8a6');
        });

        // Top decorative line
        const gradient1Start = '#0d9488';
        doc.moveTo(100, 80).lineTo(width - 100, 80).lineWidth(2).stroke(gradient1Start);
        doc.moveTo(150, 85).lineTo(width - 150, 85).lineWidth(1).stroke('#14b8a6');

        // Logo / Title
        const path = require('path');
        const logoPath = path.join(__dirname, '../../frontend/public/logo.png');
        try {
            // Draw a small elegant logo icon at the top center
            doc.image(logoPath, width / 2 - 25, 55, { width: 50 });
            // Add company name below it
            doc.fontSize(16).fillColor('#2dd4bf').text('TAALIMPRO', 0, 115, { align: 'center', characterSpacing: 2 });
        } catch (e) {
            doc.fontSize(24).fillColor('#2dd4bf').text('TAALIMPRO', 0, 100, { align: 'center', characterSpacing: 2 });
        }

        // Certificate title
        doc.fontSize(42).fillColor('#e2e8f0').text('CERTIFICAT', 0, 160, { align: 'center', characterSpacing: 3 });
        doc.fontSize(16).fillColor('#94a3b8').text("D'ACCOMPLISSEMENT PROFESSIONNEL", 0, 210, { align: 'center', characterSpacing: 1 });

        // Divider
        doc.moveTo(width / 2 - 150, 240).lineTo(width / 2 + 150, 240).lineWidth(1.5).stroke('#2dd4bf');

        // "Décerné à"
        doc.fontSize(14).fillColor('#94a3b8').text('Ce certificat est fièrement décerné à', 0, 265, { align: 'center' });

        // Student name
        doc.fontSize(36).fillColor('#14b8a6').text(user.name.toUpperCase(), 0, 290, { align: 'center' });

        // Course description
        doc.fontSize(14).fillColor('#94a3b8').text('Pour avoir complété avec succès et excellence le cours de', 0, 345, { align: 'center' });

        // Course title
        doc.fontSize(26).fillColor('#e2e8f0').text(`"${course.title.fr || course.title.en}"`, 50, 375, {
            align: 'center',
            width: width - 100
        });

        // Details Grid
        const detailY = 440;
        doc.fontSize(11).fillColor('#64748b');

        doc.text('CATÉGORIE', 180, detailY, { width: 100, align: 'center' });
        doc.fontSize(12).fillColor('#e2e8f0').text(course.category.toUpperCase(), 180, detailY + 15, { width: 100, align: 'center' });

        doc.fontSize(11).fillColor('#64748b').text('DATE', 370, detailY, { width: 100, align: 'center' });
        doc.fontSize(12).fillColor('#e2e8f0').text(new Date(enrollment.createdAt).toLocaleDateString('fr-FR'), 370, detailY + 15, { width: 100, align: 'center' });

        doc.fontSize(11).fillColor('#64748b').text('INSTRUCTEUR', 560, detailY, { width: 100, align: 'center' });
        doc.fontSize(12).fillColor('#e2e8f0').text("TAYEB ABAIL", 560, detailY + 15, { width: 100, align: 'center' });

        // Seal Simulation
        const sealX = width - 140;
        const sealY = height - 130;
        doc.save();
        doc.circle(sealX, sealY, 45).lineWidth(2).stroke('#fbbf24');
        doc.circle(sealX, sealY, 40).dash(2, { space: 2 }).stroke('#fbbf24');
        doc.fontSize(7).fillColor('#fbbf24').text('OFFICIAL VERIFIED', sealX - 35, sealY - 15, { width: 70, align: 'center' });
        doc.fontSize(9).text('TAALIMPRO', sealX - 35, sealY, { width: 70, align: 'center' });
        doc.fontSize(7).text('CERTIFIED 2024', sealX - 35, sealY + 15, { width: 70, align: 'center' });
        doc.restore();

        // Footer
        doc.fontSize(10).fillColor('#475569').text(
            `Certificat ID: ${enrollment._id} | Plateforme TaalimPro | casablanca, Maroc`,
            0, height - 50, { align: 'center' }
        );

        // Mark certificate as generated
        enrollment.certificateGenerated = true;
        await enrollment.save();

        doc.end();
    } catch (error) {
        console.error('Certificate error:', error);
        res.status(500).json({ message: 'Error generating certificate' });
    }
};
