import { useState } from 'react';
import PdfViewer from '../components/PdfViewer';
import AnalysisPanel from '../components/AnalysisPanel';
import '../styles/app.css';
import '../styles/pdf-custom.css';

const Index = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [highlightText, setHighlightText] = useState<string>('');

  const handleCitationClick = (page: number, searchText: string) => {
    setCurrentPage(page);
    setHighlightText(searchText);
    
    // Scroll to top of PDF viewer
    setTimeout(() => {
      const pdfContent = document.querySelector('.pdf-content');
      if (pdfContent) {
        pdfContent.scrollTop = 0;
      }
    }, 100);
  };

  return (
    <div className="main-container">
      <header className="app-header">
        <div className="header-info">
          <h1>Maersk Q2 2025 Financial Analysis</h1>
          <div className="subtitle">Interactive PDF Report Viewer</div>
        </div>
      </header>
      <div className="app-container">
        <PdfViewer 
          currentPage={currentPage} 
          onPageChange={setCurrentPage}
          highlightText={highlightText}
        />
        <AnalysisPanel onCitationClick={handleCitationClick} />
      </div>
    </div>
  );
};

export default Index;
