const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');
const logger = require('../config/logger');


const registerUser = async (name, email, password) => {
  const existingUser = await userRepository.findUserByEmail(email);
  if (existingUser) {
    logger.warn(`Tentativa de registro com email já existente: ${email}`);
    throw new Error('Este email já está em uso.');
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = await userRepository.createUser({
    name,
    email,
    password: hashedPassword,
  });

  logger.info(`Novo usuário registrado com sucesso: ${email}`);
  
  const { password: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

const loginUser = async (email, password) => {
  const user = await userRepository.findUserByEmail(email);
  if (!user) {
    logger.warn(`Tentativa de login com email não encontrado: ${email}`);
    throw new Error('Credenciais inválidas.');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    logger.warn(`Tentativa de login com senha incorreta para o email: ${email}`);
    throw new Error('Credenciais inválidas.');
  }

  const payload = {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };

  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  logger.info(`Usuário logado com sucesso: ${email}`);
  return token;
};

module.exports = {
  registerUser,
  loginUser,
};
