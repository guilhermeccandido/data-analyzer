import React from 'react';
import { Remarkable } from 'remarkable';
import './AnalysisReport.css';

const md = new Remarkable();

function AnalysisReport({ report, loading }) {
  if (loading) {
    return <div className="analysis-container loading">Analisando seus dados... 🤖</div>;
  }

  if (!report) {
    return null;
  }

  return (
    <div className="analysis-container">
      <h2>Análise da IA</h2>
      <div
        className="report-content"
        dangerouslySetInnerHTML={{ __html: md.render(report) }}
      />
    </div>
  );
}

export default AnalysisReport;
