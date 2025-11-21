interface AnalysisPanelProps {
  onCitationClick: (page: number, searchText: string) => void;
}

const AnalysisPanel = ({ onCitationClick }: AnalysisPanelProps) => {
  return (
    <div className="analysis-section">
      <div className="analysis-content">
        <h1>Analysis</h1>
        
        <p>
          No extraordinary or one-off items affecting EBITDA were reported in Maersk's Q2 2025 results. 
          The report explicitly notes that EBITDA improvements stemmed from operational performance— 
          including volume growth, cost control, and margin improvement across Ocean, Logistics & Services, 
          and Terminals segments{' '}
          <span className="citation" onClick={() => onCitationClick(3, 'EBITDA')}>
            [1]
          </span>
          <span className="citation" onClick={() => onCitationClick(5, 'EBITDA')}>
            [2]
          </span>
          . Gains or losses from asset sales, which could qualify as extraordinary items, are shown 
          separately under EBIT and not included in EBITDA. The gain on sale of non-current assets 
          was USD 25 m in Q2 2025, significantly lower than USD 208 m in Q2 2024, but these affect 
          EBIT, not EBITDA{' '}
          <span className="citation" onClick={() => onCitationClick(15, 'Gain on sale of non-current assets')}>
            [3]
          </span>
          . Hence, Q2 2025 EBITDA reflects core operating activities without one-off extraordinary adjustments.
        </p>

        <h2>Findings</h2>
        
        <ul>
          <li>
            <strong>Page 3 — Highlights Q2 2025</strong>
            <br />
            EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed to operational improvements; 
            no mention of extraordinary or one-off items.{' '}
            <span className="citation" onClick={() => onCitationClick(3, 'EBITDA')}>
              [1]
            </span>
          </li>
          
          <li>
            <strong>Page 5 — Review Q2 2025</strong>
            <br />
            EBITDA rise driven by higher revenue and cost control across all segments; 
            no extraordinary gains or losses included.{' '}
            <span className="citation" onClick={() => onCitationClick(5, 'EBITDA')}>
              [2]
            </span>
          </li>
          
          <li>
            <strong>Page 15 — Condensed Income Statement</strong>
            <br />
            Gain on sale of non-current assets USD 25 m (vs USD 208 m prior year) reported 
            separately below EBITDA; therefore, not part of EBITDA.{' '}
            <span className="citation" onClick={() => onCitationClick(15, 'Gain on sale of non-current assets')}>
              [3]
            </span>
          </li>
        </ul>

        <h2>Supporting Evidence</h2>
        
        <p>
          <span className="citation" onClick={() => onCitationClick(3, 'EBITDA')}>
            [1]
          </span>{' '}
          A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 3
        </p>
        
        <p>
          <span className="citation" onClick={() => onCitationClick(5, 'EBITDA')}>
            [2]
          </span>{' '}
          A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 5
        </p>
        
        <p>
          <span className="citation" onClick={() => onCitationClick(15, 'Gain on sale of non-current assets')}>
            [3]
          </span>{' '}
          A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 15
        </p>
      </div>
    </div>
  );
};

export default AnalysisPanel;
