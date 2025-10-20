const xlsx = require("xlsx");
const fs = require("fs");

/**
 * Processa um arquivo Excel, extraindo os dados da primeira planilha.
 * @param {string} filePath - O caminho para o arquivo Excel.
 * @returns {Array<Object>} Um array de objetos representando as linhas da planilha.
 */
const processExcelFile = (filePath) => {
  try {
    // 1. Ler o arquivo Excel
    const workbook = xlsx.readFile(filePath);

    // 2. Pegar o nome da primeira planilha
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // 3. Converter a planilha em JSON
    const data = xlsx.utils.sheet_to_json(worksheet);

    return data;
  } finally {
    // 4. Garante que o arquivo seja removido mesmo se ocorrer um erro durante o processamento
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};

module.exports = {
  processExcelFile,
};
