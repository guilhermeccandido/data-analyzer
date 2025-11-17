import React, { useState } from 'react';
import axios from 'axios';
import FileUpload from '../components/FileUpload';
import SalesTable from '../components/SalesTable';
import AnalysisReport from '../components/AnalysisReport';
import { useAuth } from '../context/AuthContext';

function DashboardPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [analysis, setAnalysis] = useState('');
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const [error, setError] = useState('');
  const { logout } = useAuth();

  const handleUploadSuccess = () => {
    setRefreshKey(oldKey => oldKey + 1);
    setAnalysis('');
  };

  const handleGenerateAnalysis = async () => {
    setIsLoadingAnalysis(true);
    setError('');
    setAnalysis('');
    try {
      const response = await axios.post('http://localhost:3002/api/analysis' );
      setAnalysis(response.data.analysis);
    } catch (err) {
      setError('Falha ao gerar a análise. Verifique se há dados de vendas para analisar.');
    } finally {
      setIsLoadingAnalysis(false);
    }
  };

  return (
    <div className="app-container">
      <header className="dashboard-header">
        <h1>Seu Dashboard</h1>
        <button onClick={logout} className="logout-button">Sair</button>
      </header>
      <main>
        <FileUpload onUploadSuccess={handleUploadSuccess} />
        
        <div className="analysis-section">
          <button 
            onClick={handleGenerateAnalysis} 
            disabled={isLoadingAnalysis}
            className="btn-analyze"
          >
            {isLoadingAnalysis ? 'Analisando...' : 'Analisar com IA'}
          </button>
          {error && <p className="error-message">{error}</p>}
        </div>

        <AnalysisReport report={analysis} loading={isLoadingAnalysis} />

        <SalesTable refreshKey={refreshKey} />
      </main>
    </div>
  );
}

export default DashboardPage;
