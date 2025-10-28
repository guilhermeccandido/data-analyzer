const saleService = require('../services/saleService');
const logger = require('../config/logger');

const getAllSales = async (req, res) => {
  try {
    const userId = req.user.id;
    const sales = await saleService.getAllSales(userId);
    res.status(200).json(sales);
  } catch (error) {
    logger.error(`Erro no controller ao buscar vendas: ${error.message}`);
    res.status(500).json({ error: 'Falha ao buscar os dados de vendas.' });
  }
};

module.exports = {
  getAllSales,
};
