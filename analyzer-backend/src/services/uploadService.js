const xlsx = require('xlsx');
const fs = require('fs');
const saleRepository = require('../repositories/saleRepository');
const logger = require('../config/logger');

const processAndSaveSales = async (filePath, userId) => {
  try {
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = xlsx.utils.sheet_to_json(worksheet, { raw: false });

    logger.info(`Dados brutos extraídos do Excel: ${rawData.length} linhas.`);

    const cleanedData = rawData.map(row => {
      const saleDateValue = row.Data;
      if (!saleDateValue) return null;

      const date = new Date(saleDateValue);
      if (isNaN(date.getTime())) return null;

      return {
        product: String(row.Produto || ''),
        quantity: parseInt(row.Quantidade || 0),
        price: parseFloat(String(row.Preço || '0').replace(',', '.')),
        seller: String(row.Vendedor || ''),
        region: String(row.Região || ''),
        saleDate: new Date(Date.UTC(
          date.getUTCFullYear(),
          date.getUTCMonth(),
          date.getUTCDate()
        )),
        userId: userId,
      };
    }).filter(sale => sale && sale.product && sale.quantity > 0);

    if (cleanedData.length === 0) {
      logger.warn('Nenhum dado válido encontrado no arquivo Excel após a limpeza.');
      return { savedCount: 0, totalRows: rawData.length };
    }

    const result = await saleRepository.saveManySales(cleanedData);
    return { savedCount: result.count, totalRows: rawData.length };

  } catch (error) {
    logger.error(`Erro no serviço ao processar e salvar vendas: ${error.message}`, { stack: error.stack });
    throw error;
  } finally {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};

module.exports = {
  processAndSaveSales,
};
