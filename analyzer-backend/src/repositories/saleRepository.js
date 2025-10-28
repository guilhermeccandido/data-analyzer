const prisma = require('../config/prismaClient');
const logger = require('../config/logger');

const saveManySales = async (salesData) => {
  logger.info(`Iniciando a inserção de ${salesData.length} registros de venda no banco de dados.`);
  try {
    const result = await prisma.sale.createMany({
      data: salesData,
      skipDuplicates: true,
    });
    logger.info(`${result.count} registros de venda foram salvos com sucesso.`);
    return result;
  } catch (error) {
    logger.error('Erro ao salvar vendas no repositório.', { 
      message: error.message, 
      stack: error.stack 
    });
    throw new Error('Falha ao salvar dados no banco de dados.');
  }
};

const findAllSales = async (userId) => {
  logger.info(`Buscando registros de venda para o usuário ${userId}.`);
  try {
    const sales = await prisma.sale.findMany({
      where: {
        userId: userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    logger.info(`Encontrados ${sales.length} registros de venda para o usuário ${userId}.`);
    return sales;
  } catch (error) {
    logger.error('Erro ao buscar vendas no repositório.', { 
      message: error.message, 
      stack: error.stack 
    });
    throw new Error('Falha ao buscar dados no banco de dados.');
  }
};

module.exports = {
  saveManySales,
  findAllSales,
};
