const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

router.post('/', (req, res, next) => {
    upload.single('image')(req, res, (err) => {
        if (err) {
            return res.status(500).json({ 
                message: 'Upload failed', 
                error: err.message || err.toString() 
            });
        }
        
        try {
            if (!req.file) {
                return res.status(400).json({ message: 'Please upload a file' });
            }
            res.json({ url: req.file.path });
        } catch (error) {
            console.error('Processing Error:', error);
            res.status(500).json({ message: 'Internal Server Error', error: error.message });
        }
    });
});

module.exports = router;
