const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        fr: { type: String, required: true },
        ar: { type: String, required: true },
        en: { type: String, required: true }
    },
    description: {
        fr: { type: String, required: true },
        ar: { type: String, required: true },
        en: { type: String, required: true }
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: 0
    },
    instructor: {
        type: String,
        required: [true, 'Instructor name is required']
    },
    duration: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['development', 'design', 'marketing', 'business', 'data-science', 'languages']
    },
    image: {
        type: String,
        default: '/images/course-default.jpg'
    },
    level: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        default: 'beginner'
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    studentsCount: {
        type: Number,
        default: 0
    },
    curriculum: [{
        title: {
            fr: String,
            ar: String,
            en: String
        },
        duration: String,
        video: String,
        content: String,
        preview: { type: Boolean, default: false }
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);
