const Portfolio = require('../models/Portfolio');

const getPortfolios = async (req, res) => {
    try {
        const portfolios = await Portfolio.find().sort({ createdAt: -1 });
        res.status(200).json(portfolios);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createPortfolio = async (req, res) => {
    try {
        const portfolio = await Portfolio.create(req.body);
        res.status(201).json(portfolio);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updatePortfolio = async (req, res) => {
    try {
        const portfolio = await Portfolio.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(portfolio);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deletePortfolio = async (req, res) => {
    try {
        await Portfolio.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Portfolio deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getPortfolios, createPortfolio, updatePortfolio, deletePortfolio };
