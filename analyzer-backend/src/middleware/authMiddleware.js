const jwt = require('jsonwebtoken');
const logger = require('../config/logger');

const authMiddleware = (req, res, next) => {
  const authHeader = req.header('Authorization');

  if (!authHeader) {
    logger.warn('Acesso negado. Nenhum token fornecido.');
    return res.status(401).json({ error: 'Acesso negado. Nenhum token fornecido.' });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    logger.warn('Acesso negado. Formato de token inválido.');
    return res.status(401).json({ error: 'Acesso negado. Formato de token inválido.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded.user;

    next();
  } catch (error) {
    logger.error('Token inválido.', { token, errorMessage: error.message });
    res.status(401).json({ error: 'Token inválido.' });
  }
};

module.exports = authMiddleware;
