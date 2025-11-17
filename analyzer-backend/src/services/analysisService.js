const OpenAI = require('openai');
const logger = require('../config/logger');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const analyzeSalesData = async (salesData, userProfile = {}) => {
  if (!salesData || salesData.length === 0) {
    logger.warn('analysisService foi chamado sem dados de vendas.');
    throw new Error('Não há dados de vendas para analisar.');
  }

  const summary = {
    totalRevenue: salesData.reduce((sum, sale) => sum + (sale.price * sale.quantity), 0),
    totalSalesCount: salesData.length,
    distinctProducts: [...new Set(salesData.map(s => s.product))].slice(0, 5),
  };

  const prompt = `
    Você é um analista de dados sênior.
    Analise o seguinte resumo de dados de vendas de uma empresa:
    - Faturamento Total: R$ ${summary.totalRevenue.toFixed(2)}
    - Número Total de Vendas: ${summary.totalSalesCount}
    - Alguns dos produtos vendidos: ${summary.distinctProducts.join(', ')}

    Gere um relatório conciso em formato Markdown com os seguintes pontos:
    1.  **Análise Geral:** Um parágrafo sobre o desempenho geral das vendas.
    2.  **Pontos Fortes:** Destaque dois pontos positivos observados nos dados.
    3.  **Sugestões de Ação:** Forneça duas recomendações práticas para a empresa com base nesta análise.
  `;

  logger.info('Enviando requisição para a API da OpenAI com dados resumidos.');

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Você é um assistente de análise de dados prestativo e profissional.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.5,
    });

    const analysis = response.choices[0].message.content;
    logger.info('Análise da OpenAI recebida com sucesso.');
    return analysis;

  } catch (error) {
    logger.error('Erro ao se comunicar com a API da OpenAI', { errorMessage: error.message });
    throw new Error('Falha ao gerar a análise de IA.');
  }
};

module.exports = {
  analyzeSalesData,
};
