const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: 'c:/Users/el mehdi/Desktop/FIIT/backend/.env' });
const Enrollment = require('./models/Enrollment');

async function checkEnrollments() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Checking enrollments...');
        const enrollments = await Enrollment.find({});
        console.log(`Found ${enrollments.length} enrollments.`);
        enrollments.forEach(e => {
            console.log(`User: ${e.user}, Course: ${e.course}, Status: ${e.paymentStatus}`);
        });
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

checkEnrollments();
