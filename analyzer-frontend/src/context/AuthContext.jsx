import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

// 1. Cria o Contexto
const AuthContext = createContext(null);

// 2. Cria o Provedor do Contexto (um componente que vai envolver nossa aplicação)
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token')); // Pega o token do localStorage
  const [loading, setLoading] = useState(true);

  // Efeito para configurar o axios e verificar o usuário no carregamento inicial
  useEffect(() => {
    if (token) {
      // Configura o cabeçalho de autorização padrão para todas as requisições axios
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      // Aqui, em um app real, você faria uma chamada para um endpoint /api/auth/me para validar o token
      // e pegar os dados do usuário. Por enquanto, vamos simplificar.
      // A lógica de login/registro vai definir o usuário.
    }
    setLoading(false);
  }, [token]);

  const login = async (email, password) => {
    const response = await axios.post('http://localhost:3002/api/auth/login', { email, password } );
    const { token } = response.data;
    localStorage.setItem('token', token); // Salva o token no localStorage
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setToken(token);
    // Decodificar o token para pegar dados do usuário seria o próximo passo
  };

  const register = async (name, email, password) => {
    await axios.post('http://localhost:3002/api/auth/register', { name, email, password } );
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    setToken(null);
  };

  const value = {
    token,
    user,
    login,
    register,
    logout,
    isAuthenticated: !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
