const uploadService = require("../services/uploadService");
const logger = require("../config/logger"); // <-- 1. Importe o logger

const handleFileUpload = (req, res) => {
  if (!req.file) {
    logger.warn("Tentativa de upload sem arquivo."); // <-- Log de aviso
    return res.status(400).json({ error: "Nenhum arquivo foi enviado." });
  }

  try {
    const filePath = req.file.path;
    const data = uploadService.processExcelFile(filePath);

    logger.info(`Arquivo "${req.file.originalname}" processado com sucesso.`); // <-- Log de informação

    res.status(200).json({
      message: "Arquivo processado com sucesso!",
      filename: req.file.originalname,
      data: data,
    });
  } catch (error) {
    // 2. Substitua o console.error pelo logger.error
    logger.error(`Erro ao processar o arquivo: ${error.message}`, {
      stack: error.stack,
    });
    res.status(500).json({ error: "Falha ao processar o arquivo Excel." });
  }
};

module.exports = {
  handleFileUpload,
};
