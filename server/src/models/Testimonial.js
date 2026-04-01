const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, required: true },
    rating: { type: Number, default: 5 },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
