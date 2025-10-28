const authService = require('../services/authService');
const logger = require('../config/logger');


const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
  }

  try {
    const user = await authService.registerUser(name, email, password);
    res.status(201).json({ message: 'Usuário registrado com sucesso!', user });
  } catch (error) {
    if (error.message === 'Este email já está em uso.') {
      return res.status(409).json({ error: error.message });
    }
    
    logger.error(`Erro no controller de registro: ${error.message}`);
    res.status(500).json({ error: 'Falha ao registrar o usuário.' });
  }
};


const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email e senha são obrigatórios.' });
  }

  try {
    const token = await authService.loginUser(email, password);
    res.status(200).json({ message: 'Login bem-sucedido!', token });
  } catch (error) {
    if (error.message === 'Credenciais inválidas.') {
      return res.status(401).json({ error: error.message });
    }
    
    logger.error(`Erro no controller de login: ${error.message}`);
    res.status(500).json({ error: 'Falha ao fazer login.' });
  }
};

module.exports = {
  register,
  login,
};
