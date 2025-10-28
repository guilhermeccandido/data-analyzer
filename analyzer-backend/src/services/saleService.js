const saleRepository = require('../repositories/saleRepository');
const logger = require('../config/logger');

const getAllSales = async (userId) => {
  try {
    const sales = await saleRepository.findAllSales(userId);
    return sales;
  } catch (error) {
    logger.error(`Erro no serviço ao buscar todas as vendas: ${error.message}`);
    throw error;
  }
};

module.exports = {
  getAllSales,
};
