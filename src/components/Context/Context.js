import React from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import './Context.css';

export default function Context() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();

  return (
    <section className="context-section section">
      <div className="container">
        <p className="section-label">Background</p>

        <div ref={ref1} className="context-block fade-up">
          <p className="context-large">
            Zara is the forefather of fast fashion. It's owned by{' '}
            <mark>Inditex</mark>, a conglomerate that also houses
            Pull&amp;Bear, Bershka, and many more. Zara's "innovation" was
            subverting the two-season calendar with{' '}
            <mark>continuous micro-collections</mark>, training consumers to
            shop constantly and crave novelty.
          </p>
        </div>

        <div ref={ref2} className="context-block fade-up">
          <p className="context-large">
            That model has consequences{' '}
            <mark>all the way down the supply chain</mark>, from cotton farms
            to assembly lines, influencing the livelihoods of millions.
          </p>
        </div>

        <div ref={ref3} className="context-divider fade-up">
          <div className="context-two-col">
            <div>
              <p className="context-body">
                This analysis uses{' '}
                <a
                  href="https://opensupplyhub.org"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Supply Hub
                </a>
                , an open-source nonprofit that aggregates supply chain data
                from brands, auditors, and civil society. OS Hub doesn't verify
                what it receives, and thus, it reflects what contributors{' '}
                <strong>choose to disclose</strong>.
              </p>
            </div>
            <div>
              <p className="context-body">
                So this analysis is as much about the{' '}
                <strong>shape of that disclosure</strong> as it is about
                Inditex's supply chain itself. The data we have is not neutral.
              </p>
              <p className="context-body context-notebook-link">
                The full data analysis is available in the{' '}
                <a
                  href="https://drive.google.com/file/d/1EDYLXC3D4BL3xFpsnKPRb3gU09CmLiKj/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                >
                  original Colab notebook ↗
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
