const express = require('express');
const multer = require('multer');
const cors = require('cors');
const logger = require('./config/logger');
const uploadController = require('./controllers/uploadController');
const saleController = require('./controllers/saleController');
const authController = require('./controllers/authController');
const analysisController = require('./controllers/analysisController');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();
const port = 3002;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);

app.post('/api/upload', authMiddleware, upload.single('file'), uploadController.handleFileUpload);
app.get('/api/sales', authMiddleware, saleController.getAllSales);
app.post('/api/analysis', authMiddleware, analysisController.generateAnalysis);

app.listen(port, () => {
  logger.info(`Servidor rodando na porta ${port}`);
});
