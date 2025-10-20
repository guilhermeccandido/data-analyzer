const winston = require("winston");
const path = require("path");

// Define o formato do log para o console, com cores
const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.printf(({ timestamp, level, message }) => {
    return `[${timestamp}] ${level}: ${message}`;
  })
);

// Define o formato do log para arquivos, em JSON
const fileFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json()
);

const logger = winston.createLogger({
  // Nível mínimo de log a ser registrado (info, warn, error)
  level: "info",

  // Formato padrão para os transports
  format: fileFormat,

  // Lista de "transports" (saídas) para os logs
  transports: [
    // Transport para salvar logs de erro em um arquivo
    new winston.transports.File({
      filename: path.join(__dirname, "../../logs/error.log"), // Salva em logs/error.log
      level: "error", // Apenas logs de nível 'error'
    }),

    // Transport para salvar todos os logs em outro arquivo
    new winston.transports.File({
      filename: path.join(__dirname, "../../logs/combined.log"), // Salva em logs/combined.log
    }),
  ],
});

// Se não estivermos em produção, também adiciona o log no console com cores
if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: consoleFormat,
    })
  );
}

module.exports = logger;
