import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './MainLayout.css';

function MainLayout() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="layout-container">
      <nav className="main-nav">
        <Link to="/" className="nav-logo">Data Analyzer</Link>
        <div className="nav-links">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <button onClick={logout} className="nav-button">Sair</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="nav-button-primary">Cadastre-se</Link>
            </>
          )}
        </div>
      </nav>
      <main className="content-container">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
