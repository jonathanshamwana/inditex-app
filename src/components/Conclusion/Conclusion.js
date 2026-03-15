import React, { useState } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import './Conclusion.css';

const BIBLIOGRAPHY = [
  {
    n: 1,
    text: "D'Ignazio, Catherine, and Lauren Klein.",
    title: "Data Feminism.",
    rest: "Cambridge, MA: MIT Press, 2020.",
    url: null,
  },
  {
    n: 2,
    text: 'Open Supply Hub.',
    title: '"Facilities Data — Inditex."',
    rest: 'Accessed February 2026.',
    url: 'https://opensupplyhub.org',
    urlLabel: 'opensupplyhub.org',
  },
  {
    n: 3,
    text: 'Fashion Revolution.',
    title: '"Fashion Transparency Index 2023."',
    rest: 'London: Fashion Revolution, July 2023.',
    url: 'https://www.fashionrevolution.org/fashion-transparency-index-2023/',
    urlLabel: 'fashionrevolution.org',
  },
  {
    n: 4,
    text: 'German Federal Ministry for Economic Cooperation and Development (BMZ).',
    title: '"The Green Button — Our Label of Responsibility."',
    rest: 'Launched September 9, 2019.',
    url: 'https://gruener-knopf.de/en/press/green-button-our-label-responsibility',
    urlLabel: 'gruener-knopf.de',
  },
  {
    n: 5,
    text: 'Inditex.',
    title: '"Our Suppliers."',
    rest: '2021 Annual Report. Accessed February 2026.',
    url: 'https://static.inditex.com/annual_report_2021/en/positive-impact/our-suppliers.html',
    urlLabel: 'inditex.com',
  },
];

export default function Conclusion() {
  const [aiOpen, setAiOpen] = useState(false);
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();

  return (
    <footer className="conclusion-section">
      <div className="container">
        <div ref={ref1} className="conclusion-block fade-up">
          <p className="section-label">Conclusion</p>
          <h2 className="conclusion-heading">
            A portrait of selective transparency.
          </h2>
          <p className="conclusion-body">
            The 707 facilities visible here are shaped more by disclosure incentives than by the
            actual geography of Inditex's supply chain. The tiers hardest to regulate (raw
            materials, upstream textiles) are almost entirely absent. The workers most exposed
            to labour risk appear as a number field that's missing more often than not.
          </p>
          <p className="conclusion-body">
            Further research could cross-reference this data with labour violation records by
            country and tier, or track how disclosure has changed since the EU's Corporate
            Sustainability Due Diligence Directive came into force. The more interesting question
            isn't what Inditex has disclosed. It's what the shape of that disclosure tells us
            about what the industry considers auditable.
          </p>
          <div className="wip-badge">
            This site is a work in progress. Data sourced from Open Supply Hub, February 2026.
          </div>
        </div>

        <div ref={ref2} className="bibliography-block fade-up">
          <p className="section-label">Bibliography</p>
          <ol className="bibliography-list">
            {BIBLIOGRAPHY.map((b) => (
              <li key={b.n} className="bibliography-item">
                <span>{b.text} </span>
                <em>{b.title} </em>
                <span>{b.rest} </span>
                {b.url && (
                  <a href={b.url} target="_blank" rel="noreferrer">{b.urlLabel}</a>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div ref={ref3} className="ai-block fade-up">
          <button className="ai-toggle" onClick={() => setAiOpen(o => !o)}>
            <span>AI Statement</span>
            <span className="ai-toggle-icon">{aiOpen ? '−' : '+'}</span>
          </button>
          {aiOpen && (
            <div className="ai-content">
              <p>
                This site was built with the assistance of{' '}
                <a href="https://claude.ai" target="_blank" rel="noreferrer">Claude</a>{' '}
                (Anthropic). The underlying data analysis, visualizations, and written
                interpretation were developed independently in a Python notebook.{' '}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="notebook-link"
                >
                  View the original analysis notebook ↗
                </a>
              </p>
              <p>
                Claude was used to transform the notebook into this web application,
                structuring the React codebase, implementing the animations and
                interactive charts, and adapting the written commentary for a web format.
                All analytical claims, data figures, and editorial framing reflect the
                author's own work.
              </p>
            </div>
          )}
        </div>

        <div className="footer-bar">
          <span>Inditex Supply Chain Analysis · 2026</span>
          <span>Data: Open Supply Hub</span>
        </div>
      </div>
    </footer>
  );
}
