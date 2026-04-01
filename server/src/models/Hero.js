const mongoose = require('mongoose');

const heroSchema = new mongoose.Schema({
    topTitle: { type: String },
    mainTitle: { type: String, required: true },
    bottomTitle: { type: String },
    backgroundImage: { type: String, required: true },
    buttons: [{
        text: { type: String },
        link: { type: String }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Hero', heroSchema);
