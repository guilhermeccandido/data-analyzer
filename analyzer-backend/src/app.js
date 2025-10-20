const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const uploadController = require("./controllers/uploadController");
const logger = require("./config/logger"); // Importa o logger

const app = express();
const PORT = process.env.PORT || 3002;

// --- Configuração de Diretórios ---
// Garante que a pasta de uploads exista na raiz do projeto
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// --- Middlewares ---
app.use(cors());
app.use(express.json());

// --- Configuração do Multer (Upload de Arquivos) ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage: storage });

// --- Definição de Rotas ---
const apiRouter = express.Router();
apiRouter.post(
  "/upload",
  upload.single("file"),
  uploadController.handleFileUpload
);

// --- Rotas Principais ---
app.use("/api", apiRouter);

app.get("/", (req, res) => {
  res
    .status(200)
    .send("API do Analisador de Dados está no ar! (v2 - Refatorado)");
});

app.listen(PORT, () => {
  // Usa o logger para registrar o início do servidor
  logger.info(`Servidor rodando na porta ${PORT}`);
});
