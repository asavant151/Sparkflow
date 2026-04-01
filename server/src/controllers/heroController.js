const Hero = require('../models/Hero');

const getHero = async (req, res) => {
    try {
        const hero = await Hero.find().sort({ createdAt: -1 });
        res.status(200).json(hero);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createHero = async (req, res) => {
    try {
        const hero = await Hero.create(req.body);
        res.status(201).json(hero);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteHero = async (req, res) => {
    try {
        await Hero.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Hero deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateHero = async (req, res) => {
    try {
        const hero = await Hero.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(hero);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getHero, createHero, deleteHero, updateHero };
