import React, { useState } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import './ExploreSection.css';

const COUNTRIES = [
  { name: 'China', count: 189 },
  { name: 'Türkiye', count: 184 },
  { name: 'Bangladesh', count: 97 },
  { name: 'Portugal', count: 67 },
  { name: 'India', count: 47 },
  { name: 'Italy', count: 42 },
  { name: 'Spain', count: 41 },
  { name: 'Morocco', count: 9 },
  { name: 'Cambodia', count: 5 },
  { name: 'Pakistan', count: 5 },
  { name: 'France', count: 4 },
  { name: 'Tunisia', count: 3 },
  { name: 'Korea, Republic of', count: 3 },
  { name: 'Egypt', count: 3 },
  { name: 'Poland', count: 2 },
];

const PROCESSING = [
  { name: 'Component unit', count: 497 },
  { name: 'Dyeing', count: 234 },
  { name: 'Wet Processing', count: 214 },
  { name: 'Component', count: 157 },
  { name: 'Washing', count: 145 },
  { name: 'Processing unit', count: 143 },
  { name: 'Printing', count: 137 },
  { name: 'Textile or Material Production', count: 136 },
  { name: 'Weaving', count: 119 },
  { name: 'Manufacturing', count: 118 },
  { name: 'Final Product Assembly', count: 97 },
  { name: 'Finishing', count: 96 },
];

function HBar({ label, count, max, color, delay }) {
  const [animated, setAnimated] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAnimated(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="hbar-row">
      <div className="hbar-label">{label}</div>
      <div className="hbar-track">
        <div
          className="hbar-fill"
          style={{
            width: animated ? `${(count / max) * 100}%` : '0%',
            background: color,
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
      <div className="hbar-count">{count}</div>
    </div>
  );
}

export default function ExploreSection() {
  const [tab, setTab] = useState('countries');
  const ref = useScrollReveal();
  const data = tab === 'countries' ? COUNTRIES : PROCESSING;
  const max = tab === 'countries' ? 189 : 497;
  const color = tab === 'countries' ? 'var(--teal)' : '#6C63FF';

  return (
    <section className="explore-section section" ref={ref}>
      <div className="container">
        <p className="section-label">Explore the data</p>
        <h2 className="explore-heading fade-up visible">
          Where are the facilities?
        </h2>
        <p className="explore-sub fade-up visible">
          China and Turkey account for over half of all records. But as we'll see,
          the <em>type</em> of work concentrated in each country is telling.
        </p>

        <div className="explore-tabs">
          <button
            className={`explore-tab ${tab === 'countries' ? 'active' : ''}`}
            onClick={() => setTab('countries')}
          >
            By country
          </button>
          <button
            className={`explore-tab ${tab === 'processing' ? 'active' : ''}`}
            onClick={() => setTab('processing')}
          >
            By processing type
          </button>
        </div>

        <div className="explore-chart">
          {data.map((d, i) => (
            <HBar
              key={d.name}
              label={d.name}
              count={d.count}
              max={max}
              color={color}
              delay={i * 40}
            />
          ))}
        </div>

        {tab === 'processing' && (
          <p className="explore-note">
            Processing types skew heavily toward wet processing operations: dyeing, washing,
            finishing. This reflects the dataset's origins: a 2018 wet processing disclosure,
            not a full supply chain map.
          </p>
        )}
      </div>
    </section>
  );
}
