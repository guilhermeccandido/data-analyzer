import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1>Transforme Seus Dados em Decisões</h1>
        <p className="subtitle">
          Com o Data Analyzer, você faz o upload de suas planilhas de vendas (Excel/CSV)
          e nossa inteligência artificial gera insights valiosos para o seu negócio em segundos.
        </p>
        <div className="cta-buttons">
          <Link to="/register" className="btn btn-primary">Comece Agora (Grátis)</Link>
          <Link to="/login" className="btn btn-secondary">Já Tenho Conta</Link>
        </div>
      </div>
      <div className="landing-features">
        <h2>Como Funciona?</h2>
        <div className="feature-list">
          <div className="feature-item">
            <h3>1. Upload Simples</h3>
            <p>Envie seus arquivos de vendas com um clique.</p>
          </div>
          <div className="feature-item">
            <h3>2. Análise Instantânea</h3>
            <p>Seus dados são processados e salvos de forma segura.</p>
          </div>
          <div className="feature-item">
            <h3>3. Insights com IA</h3>
            <p>Receba análises sobre performance, tendências e oportunidades.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
