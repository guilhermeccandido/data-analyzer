const uploadService = require('../services/uploadService');
const logger = require('../config/logger');

const handleFileUpload = async (req, res) => {
  if (!req.file) {
    logger.warn('Tentativa de upload sem arquivo.');
    return res.status(400).json({ error: 'Nenhum arquivo foi enviado.' });
  }

  try {
    const filePath = req.file.path;
    const userId = req.user.id;

    const result = await uploadService.processAndSaveSales(filePath, userId);

    logger.info(`Arquivo "${req.file.originalname}" processado para o usuário ${userId}. ${result.savedCount} de ${result.totalRows} linhas salvas.`);

    res.status(200).json({
      message: `Arquivo processado com sucesso. ${result.savedCount} de ${result.totalRows} linhas válidas foram salvas no banco de dados.`,
    });

  } catch (error) {
    logger.error(`Erro no controller ao processar o arquivo: ${error.message}`, { stack: error.stack });
    res.status(500).json({ error: 'Falha ao processar e salvar os dados do arquivo.' });
  }
};

module.exports = {
  handleFileUpload,
};
