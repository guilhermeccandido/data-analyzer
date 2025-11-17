const analysisService = require('../services/analysisService');
const saleRepository = require('../repositories/saleRepository');
const logger = require('../config/logger');

const generateAnalysis = async (req, res) => {
  const userId = req.user.id;

  try {
    const sales = await saleRepository.findAllSales(userId);
    if (sales.length === 0) {
      return res.status(404).json({ error: 'Nenhum dado de venda encontrado para análise.' });
    }

    const userProfile = {}; 

    const analysisResult = await analysisService.analyzeSalesData(sales, userProfile);

    res.status(200).json({ analysis: analysisResult });

  } catch (error) {
    logger.error(`Erro no controller de análise: ${error.message}`);
    res.status(500).json({ error: 'Falha ao gerar a análise.' });
  }
};

module.exports = {
  generateAnalysis,
};
