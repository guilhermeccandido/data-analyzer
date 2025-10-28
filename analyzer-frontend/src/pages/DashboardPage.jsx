import React, { useState } from 'react';
import FileUpload from '../components/FileUpload';
import SalesTable from '../components/SalesTable';
import { useAuth } from '../context/AuthContext';

function DashboardPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const { logout } = useAuth();

  const handleUploadSuccess = () => {
    setRefreshKey(oldKey => oldKey + 1);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Data Analyzer</h1>
        <button onClick={logout} className="logout-button">Sair</button>
      </header>
      <main>
        <FileUpload onUploadSuccess={handleUploadSuccess} />
        <SalesTable refreshKey={refreshKey} />
      </main>
    </div>
  );
}

export default DashboardPage;
