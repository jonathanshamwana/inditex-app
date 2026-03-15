import React, { useState } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import './TierExplorer.css';

const TIER_COLORS = {
  'Tier 1: Final Assembly': '#E94560',
  'Tier 2: Processing & Finishing': '#F5A623',
  'Tier 3: Textile Production': '#00827F',
  'Tier 4: Raw Materials': '#6C63FF',
  'Unclassified': '#CCCCCC',
};

const TIER_ORDER = [
  'Tier 1: Final Assembly',
  'Tier 2: Processing & Finishing',
  'Tier 3: Textile Production',
  'Tier 4: Raw Materials',
  'Unclassified',
];

const TIER_DETAILS = {
  'Tier 1: Final Assembly': {
    count: 76,
    pct: 10.7,
    medianWorkers: 1650,
    topCountries: [['Bangladesh', 42], ['Türkiye', 12], ['China', 8]],
    insight: 'Bangladesh dominates Tier 1 with 42 of 76 facilities. These are the most labour-intensive sites, employing a median of 1,650 workers, concentrated in one of the lowest-wage garment economies in the world.',
  },
  'Tier 2: Processing & Finishing': {
    count: 152,
    pct: 21.5,
    medianWorkers: 350,
    topCountries: [['China', 41], ['Türkiye', 37], ['Bangladesh', 27]],
    insight: 'Tier 2 is the most-disclosed tier, not by accident. The 2018 wet processing disclosure created a fingerprint in this data: dyeing, printing, and laundry facilities from China and Turkey appear in bulk.',
  },
  'Tier 3: Textile Production': {
    count: 55,
    pct: 7.8,
    medianWorkers: 270,
    topCountries: [['Türkiye', 20], ['China', 12], ['India', 6]],
    insight: 'Only 55 fabric mills and weaving facilities are visible. The near-absence of South Asian spinning mills, despite Bangladesh\'s dominance in Tier 1, suggests a systematic gap in upstream disclosure.',
  },
  'Tier 4: Raw Materials': {
    count: 6,
    pct: 0.8,
    medianWorkers: 550,
    topCountries: [['India', 2], ['Bangladesh', 1], ['China', 1]],
    insight: 'Six facilities. At Inditex\'s scale, raw material sourcing spans thousands of sites across Central Asia, South Asia, and West Africa. Six records is less a data point than a statement about what the industry considers auditable.',
  },
  'Unclassified': {
    count: 418,
    pct: 59.1,
    medianWorkers: 250,
    topCountries: [['China', 127], ['Türkiye', 114], ['Portugal', 46]],
    insight: '418 facilities (59% of the dataset) cannot be placed in the supply chain due to missing metadata. This isn\'t random. It reflects what Inditex chose to include when submitting records. The absence is itself data.',
  },
};

const COUNTRY_DATA = [
  {
    name: 'China', total: 189,
    tiers: { 'Tier 1: Final Assembly': 8, 'Tier 2: Processing & Finishing': 41, 'Tier 3: Textile Production': 12, 'Tier 4: Raw Materials': 1, 'Unclassified': 127 },
  },
  {
    name: 'Türkiye', total: 184,
    tiers: { 'Tier 1: Final Assembly': 12, 'Tier 2: Processing & Finishing': 37, 'Tier 3: Textile Production': 20, 'Tier 4: Raw Materials': 1, 'Unclassified': 114 },
  },
  {
    name: 'Bangladesh', total: 97,
    tiers: { 'Tier 1: Final Assembly': 42, 'Tier 2: Processing & Finishing': 27, 'Tier 3: Textile Production': 5, 'Tier 4: Raw Materials': 1, 'Unclassified': 22 },
  },
  {
    name: 'Portugal', total: 67,
    tiers: { 'Tier 1: Final Assembly': 4, 'Tier 2: Processing & Finishing': 13, 'Tier 3: Textile Production': 4, 'Tier 4: Raw Materials': 0, 'Unclassified': 46 },
  },
  {
    name: 'India', total: 47,
    tiers: { 'Tier 1: Final Assembly': 2, 'Tier 2: Processing & Finishing': 11, 'Tier 3: Textile Production': 6, 'Tier 4: Raw Materials': 2, 'Unclassified': 26 },
  },
  {
    name: 'Italy', total: 42,
    tiers: { 'Tier 1: Final Assembly': 1, 'Tier 2: Processing & Finishing': 13, 'Tier 3: Textile Production': 5, 'Tier 4: Raw Materials': 1, 'Unclassified': 22 },
  },
  {
    name: 'Spain', total: 41,
    tiers: { 'Tier 1: Final Assembly': 0, 'Tier 2: Processing & Finishing': 5, 'Tier 3: Textile Production': 0, 'Tier 4: Raw Materials': 0, 'Unclassified': 36 },
  },
  {
    name: 'Morocco', total: 9,
    tiers: { 'Tier 1: Final Assembly': 0, 'Tier 2: Processing & Finishing': 2, 'Tier 3: Textile Production': 0, 'Tier 4: Raw Materials': 0, 'Unclassified': 7 },
  },
  {
    name: 'Cambodia', total: 5,
    tiers: { 'Tier 1: Final Assembly': 1, 'Tier 2: Processing & Finishing': 0, 'Tier 3: Textile Production': 0, 'Tier 4: Raw Materials': 0, 'Unclassified': 4 },
  },
  {
    name: 'Pakistan', total: 5,
    tiers: { 'Tier 1: Final Assembly': 3, 'Tier 2: Processing & Finishing': 1, 'Tier 3: Textile Production': 0, 'Tier 4: Raw Materials': 0, 'Unclassified': 1 },
  },
  {
    name: 'France', total: 4,
    tiers: { 'Tier 1: Final Assembly': 0, 'Tier 2: Processing & Finishing': 1, 'Tier 3: Textile Production': 1, 'Tier 4: Raw Materials': 0, 'Unclassified': 2 },
  },
  {
    name: 'Tunisia', total: 3,
    tiers: { 'Tier 1: Final Assembly': 0, 'Tier 2: Processing & Finishing': 0, 'Tier 3: Textile Production': 0, 'Tier 4: Raw Materials': 0, 'Unclassified': 3 },
  },
];

const MAX_TOTAL = 189;

function FunnelPanel({ activeTier, onSelect }) {
  const total = 707;
  return (
    <div className="funnel-panel">
      <p className="panel-label">Supply chain depth</p>
      <div className="funnel-bars">
        {['Tier 4: Raw Materials', 'Tier 3: Textile Production', 'Tier 2: Processing & Finishing', 'Tier 1: Final Assembly'].map((tier) => {
          const d = TIER_DETAILS[tier];
          const widthPct = (d.count / 152) * 100;
          const isActive = activeTier === tier;
          return (
            <button
              key={tier}
              className={`funnel-bar-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(tier === activeTier ? null : tier)}
            >
              <div
                className="funnel-bar-inner"
                style={{
                  width: `${Math.max(widthPct, 8)}%`,
                  background: TIER_COLORS[tier],
                  opacity: activeTier && !isActive ? 0.25 : 1,
                }}
              >
                <span className="funnel-bar-label">{tier.split(':')[0]}</span>
              </div>
              <span className="funnel-bar-count">{d.count} · {d.pct}%</span>
            </button>
          );
        })}
        <button
          className={`funnel-bar-btn ${activeTier === 'Unclassified' ? 'active' : ''}`}
          onClick={() => onSelect(activeTier === 'Unclassified' ? null : 'Unclassified')}
        >
          <div
            className="funnel-bar-inner"
            style={{
              width: '100%',
              background: TIER_COLORS['Unclassified'],
              opacity: activeTier && activeTier !== 'Unclassified' ? 0.25 : 1,
            }}
          >
            <span className="funnel-bar-label" style={{ color: '#888' }}>Unclassified</span>
          </div>
          <span className="funnel-bar-count">418 · 59.1%</span>
        </button>
      </div>
      <p className="funnel-note">
        ⚠ Inditex discloses ~8% of its ~8,756 factories
      </p>
    </div>
  );
}

function DetailPanel({ tier }) {
  if (!tier) {
    return (
      <div className="detail-panel detail-panel--empty">
        <p>Select a tier to explore it.</p>
      </div>
    );
  }
  const d = TIER_DETAILS[tier];
  return (
    <div className="detail-panel" style={{ borderColor: TIER_COLORS[tier] }}>
      <div className="detail-header">
        <div className="detail-dot" style={{ background: TIER_COLORS[tier] }} />
        <h3 className="detail-title">{tier}</h3>
      </div>
      <div className="detail-stats">
        <div className="detail-stat">
          <span className="detail-stat-value">{d.count}</span>
          <span className="detail-stat-label">facilities</span>
        </div>
        <div className="detail-stat">
          <span className="detail-stat-value">{d.pct}%</span>
          <span className="detail-stat-label">of dataset</span>
        </div>
        {d.medianWorkers && (
          <div className="detail-stat">
            <span className="detail-stat-value">{d.medianWorkers.toLocaleString()}</span>
            <span className="detail-stat-label">median workers</span>
          </div>
        )}
      </div>
      <div className="detail-countries">
        <p className="detail-sublabel">Top countries</p>
        {d.topCountries.map(([country, count]) => (
          <div key={country} className="detail-country-row">
            <span>{country}</span>
            <span className="detail-country-count">{count}</span>
          </div>
        ))}
      </div>
      <p className="detail-insight">{d.insight}</p>
    </div>
  );
}

function StackedCountryBar({ country, activeTier }) {
  const max = MAX_TOTAL;
  return (
    <div className="stacked-row">
      <div className="stacked-country">{country.name}</div>
      <div className="stacked-track">
        {TIER_ORDER.map((tier) => {
          const val = country.tiers[tier] || 0;
          if (val === 0) return null;
          const widthPct = (val / max) * 100;
          const dimmed = activeTier && activeTier !== tier;
          return (
            <div
              key={tier}
              className="stacked-segment"
              style={{
                width: `${widthPct}%`,
                background: TIER_COLORS[tier],
                opacity: dimmed ? 0.12 : 0.9,
              }}
              title={`${tier}: ${val}`}
            />
          );
        })}
      </div>
      <div className="stacked-total">{country.total}</div>
    </div>
  );
}

export default function TierExplorer() {
  const [activeTier, setActiveTier] = useState(null);
  const ref = useScrollReveal(0.1);

  return (
    <section className="tier-section section" ref={ref}>
      <div className="container">
        <p className="section-label">Tier analysis</p>
        <h2 className="tier-heading fade-up visible">
          What can we actually see?
        </h2>
        <p className="tier-sub fade-up visible">
          59% of facilities can't be placed in the supply chain due to missing metadata.
          Of the 41% that can be classified, the picture is uneven, and telling.
          Click a tier to explore it.
        </p>

        <div className="tier-explorer-grid">
          <div className="tier-left">
            <FunnelPanel activeTier={activeTier} onSelect={setActiveTier} />
          </div>
          <div className="tier-right">
            <DetailPanel tier={activeTier} />
          </div>
        </div>

        <div className="country-breakdown">
          <p className="panel-label" style={{ marginBottom: 20 }}>
            Tier composition by country: top 12
            {activeTier && (
              <span className="filter-tag" style={{ borderColor: TIER_COLORS[activeTier], color: TIER_COLORS[activeTier] }}>
                highlighting {activeTier.split(':')[0]}
              </span>
            )}
          </p>
          <div className="stacked-chart">
            {COUNTRY_DATA.map((c) => (
              <StackedCountryBar key={c.name} country={c} activeTier={activeTier} />
            ))}
          </div>
          <div className="stacked-legend">
            {TIER_ORDER.map((t) => (
              <div key={t} className="stacked-legend-item">
                <div className="legend-dot" style={{ background: TIER_COLORS[t] }} />
                <span>{t.split(':')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="tier-caveat">
          <div className="caveat-line" />
          <div>
            <p className="caveat-title">What this shows, and what it doesn't</p>
            <p className="caveat-body">
              This classification is based on <code>facility_type</code> and keyword matching
              on <code>processing_type</code>. 59% of records had insufficient metadata to
              classify. The tiers that are hardest to regulate: raw materials and upstream
              textiles, are also the least visible here. That isn't a coincidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
