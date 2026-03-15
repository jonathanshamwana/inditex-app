import React, { useEffect, useRef, useState } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import './DisclosureTimeline.css';

const YEAR_DATA = [
  { year: 2019, count: 541, highlight: true },
  { year: 2020, count: 58 },
  { year: 2021, count: 28 },
  { year: 2022, count: 35 },
  { year: 2023, count: 26 },
  { year: 2024, count: 13 },
  { year: 2025, count: 6 },
];

const MAX = 541;

export default function DisclosureTimeline() {
  const sectionRef = useScrollReveal(0.2);
  const [animated, setAnimated] = useState(false);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          setAnimated(true);
        }
      },
      { threshold: 0.3 }
    );
    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [sectionRef]);

  return (
    <section className="timeline-section section" ref={sectionRef}>
      <div className="container">
        <p className="section-label">Disclosure over time</p>
        <h2 className="timeline-heading fade-up visible">
          541 facilities. One year.
        </h2>
        <p className="timeline-sub fade-up visible">
          76% of all disclosed facilities appeared in a single year, not because Inditex
          suddenly became transparent, but because external pressure made opacity untenable.
        </p>

        <div className="bar-chart">
          {YEAR_DATA.map((d, i) => (
            <div key={d.year} className="bar-group">
              <div className="bar-count">{animated ? d.count : ''}</div>
              <div
                className={`bar-fill ${d.highlight ? 'bar-highlight' : ''}`}
                style={{
                  height: animated ? `${(d.count / MAX) * 320}px` : '0px',
                  transitionDelay: `${i * 80}ms`,
                }}
              />
              <div className="bar-year">{d.year}</div>
            </div>
          ))}
        </div>

        <div className="timeline-annotation">
          <div className="annotation-line" />
          <p>
            The 2019 spike coincides with the UK Environmental Audit Committee's{' '}
            <em>"Fixing Fashion"</em> inquiry and the Fashion Transparency Index:
            external pressure, not internal initiative.
          </p>
        </div>
      </div>
    </section>
  );
}
