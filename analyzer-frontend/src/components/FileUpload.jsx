import React, { useState } from 'react';
import axios from 'axios';
import './FileUpload.css';

function FileUpload({ onUploadSuccess }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFileChange = async (event) => {
    setSelectedFile(event.target.files[0]);
    setMessage(''); 
  };

  const handleUpload = async (event) => {
    event.preventDefault(); 

    if (!selectedFile) {
      setMessage('Por favor, selecione um arquivo antes de enviar.');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      setMessage('Enviando arquivo...');
      const response = await axios.post('http://localhost:3002/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      } );
      
      setMessage(response.data.message);

      if (onUploadSuccess) {
        onUploadSuccess();
      }

    } catch (error) {
      if (error.response) {
        setMessage(`Erro: ${error.response.data.error || 'Falha no upload.'}`);
      } else {
        setMessage('Erro de conexão. O servidor back-end está rodando?');
      }
    } finally {
        setSelectedFile(null); 
        event.target.reset(); 
    }
  };

  return (
    <div className="upload-container">
      <h2>Upload de Arquivo de Vendas</h2>
      <form onSubmit={handleUpload}>
        <input type="file" accept=".xlsx, .csv" onChange={handleFileChange} />
        <button type="submit">Enviar</button>
      </form>
      {message && <p className="upload-message">{message}</p>}
    </div>
  );
}

export default FileUpload;
