import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

// Set up the worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PdfViewerProps {
  currentPage: number;
  onPageChange: (page: number) => void;
  highlightText?: string;
}

const PdfViewer = ({ currentPage, onPageChange, highlightText }: PdfViewerProps) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageWidth, setPageWidth] = useState<number>(600);

  useEffect(() => {
    const updateWidth = () => {
      const container = document.querySelector('.pdf-content');
      if (container) {
        const width = Math.min(container.clientWidth - 40, 800);
        setPageWidth(width);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  useEffect(() => {
    if (highlightText) {
      // Trigger highlight animation
      setTimeout(() => {
        const textLayer = document.querySelector('.react-pdf__Page__textContent');
        if (textLayer) {
          const spans = textLayer.querySelectorAll('span');
          spans.forEach((span) => {
            if (span.textContent?.toLowerCase().includes(highlightText.toLowerCase())) {
              span.style.backgroundColor = 'rgba(255, 255, 0, 0.5)';
              span.style.transition = 'background-color 0.3s ease';
              
              // Scroll to highlighted text
              span.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          });
        }
      }, 500);
    }
  }, [currentPage, highlightText]);

  const goToPrevPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < numPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="pdf-viewer-section">
      <div className="pdf-controls">
        <button onClick={goToPrevPage} disabled={currentPage <= 1}>
          Previous
        </button>
        <span className="page-info">
          Page {currentPage} of {numPages}
        </span>
        <button onClick={goToNextPage} disabled={currentPage >= numPages}>
          Next
        </button>
      </div>
      <div className="pdf-content">
        <Document
          file="/Maersk_Q2_2025_Interim_Report.pdf"
          onLoadSuccess={onDocumentLoadSuccess}
          loading={<div className="loading">Loading PDF...</div>}
          error={<div className="error">Failed to load PDF. Please ensure the file is in the public folder.</div>}
        >
          <Page
            pageNumber={currentPage}
            width={pageWidth}
            className="pdf-page"
            renderTextLayer={true}
            renderAnnotationLayer={true}
          />
        </Document>
      </div>
    </div>
  );
};

export default PdfViewer;
