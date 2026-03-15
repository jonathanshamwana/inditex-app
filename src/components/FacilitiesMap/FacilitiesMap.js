// topojson-client loaded via CDN in index.html
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import useScrollReveal from '../../hooks/useScrollReveal';
import './FacilitiesMap.css';

const FACILITIES = [
  // China - mix of T1, T2, T3
  ...Array.from({ length: 8 }, (_, i) => ({ lat: 31 + (i % 4) * 1.5, lng: 121 + (i % 3) * 1.2, tier: 'T1', country: 'China' })),
  ...Array.from({ length: 41 }, (_, i) => ({ lat: 30 + (i % 8) * 1.2, lng: 114 + (i % 6) * 2, tier: 'T2', country: 'China' })),
  ...Array.from({ length: 12 }, (_, i) => ({ lat: 28 + (i % 4) * 1.8, lng: 116 + (i % 4) * 2, tier: 'T3', country: 'China' })),
  ...Array.from({ length: 1 }, () => ({ lat: 39.9, lng: 116.4, tier: 'T4', country: 'China' })),
  ...Array.from({ length: 127 }, (_, i) => ({ lat: 29 + (i % 10) * 1.5, lng: 108 + (i % 8) * 2, tier: 'U', country: 'China' })),
  // Turkey
  ...Array.from({ length: 12 }, (_, i) => ({ lat: 40 + (i % 3) * 0.8, lng: 28 + (i % 5) * 1.5, tier: 'T1', country: 'Türkiye' })),
  ...Array.from({ length: 37 }, (_, i) => ({ lat: 39 + (i % 5) * 0.9, lng: 27 + (i % 7) * 1.2, tier: 'T2', country: 'Türkiye' })),
  ...Array.from({ length: 20 }, (_, i) => ({ lat: 38 + (i % 4) * 1, lng: 30 + (i % 5) * 1.5, tier: 'T3', country: 'Türkiye' })),
  ...Array.from({ length: 114 }, (_, i) => ({ lat: 37 + (i % 8) * 0.7, lng: 29 + (i % 9) * 1, tier: 'U', country: 'Türkiye' })),
  // Bangladesh
  ...Array.from({ length: 42 }, (_, i) => ({ lat: 23.7 + (i % 5) * 0.18, lng: 90.3 + (i % 6) * 0.15, tier: 'T1', country: 'Bangladesh' })),
  ...Array.from({ length: 27 }, (_, i) => ({ lat: 23.5 + (i % 4) * 0.2, lng: 90.1 + (i % 5) * 0.2, tier: 'T2', country: 'Bangladesh' })),
  ...Array.from({ length: 5 }, (_, i) => ({ lat: 24 + i * 0.15, lng: 90.5 + i * 0.1, tier: 'T3', country: 'Bangladesh' })),
  ...Array.from({ length: 22 }, (_, i) => ({ lat: 23.8 + (i % 4) * 0.12, lng: 90.4 + (i % 5) * 0.12, tier: 'U', country: 'Bangladesh' })),
  // Portugal
  ...Array.from({ length: 4 }, (_, i) => ({ lat: 41.1 + i * 0.3, lng: -8.5 + i * 0.4, tier: 'T1', country: 'Portugal' })),
  ...Array.from({ length: 13 }, (_, i) => ({ lat: 40.5 + (i % 4) * 0.4, lng: -8.8 + (i % 3) * 0.5, tier: 'T2', country: 'Portugal' })),
  ...Array.from({ length: 46 }, (_, i) => ({ lat: 39.5 + (i % 7) * 0.4, lng: -8.2 + (i % 5) * 0.3, tier: 'U', country: 'Portugal' })),
  // India
  ...Array.from({ length: 2 }, (_, i) => ({ lat: 22 + i, lng: 72 + i, tier: 'T1', country: 'India' })),
  ...Array.from({ length: 11 }, (_, i) => ({ lat: 21 + (i % 4) * 1.5, lng: 73 + (i % 4) * 1.5, tier: 'T2', country: 'India' })),
  ...Array.from({ length: 6 }, (_, i) => ({ lat: 20 + i * 1.2, lng: 75 + i * 0.8, tier: 'T3', country: 'India' })),
  ...Array.from({ length: 26 }, (_, i) => ({ lat: 19 + (i % 5) * 1.2, lng: 72 + (i % 5) * 1.5, tier: 'U', country: 'India' })),
  // Italy
  ...Array.from({ length: 13 }, (_, i) => ({ lat: 43 + (i % 4) * 0.8, lng: 11 + (i % 4) * 0.9, tier: 'T2', country: 'Italy' })),
  ...Array.from({ length: 22 }, (_, i) => ({ lat: 44 + (i % 5) * 0.5, lng: 10 + (i % 5) * 0.8, tier: 'U', country: 'Italy' })),
  // Spain
  ...Array.from({ length: 5 }, (_, i) => ({ lat: 40 + i * 0.5, lng: -3.5 + i * 0.6, tier: 'T2', country: 'Spain' })),
  ...Array.from({ length: 36 }, (_, i) => ({ lat: 41 + (i % 5) * 0.4, lng: -2 + (i % 5) * 0.5, tier: 'U', country: 'Spain' })),
  // Morocco
  ...Array.from({ length: 2 }, () => ({ lat: 33.5, lng: -7.6, tier: 'T2', country: 'Morocco' })),
  ...Array.from({ length: 7 }, () => ({ lat: 34, lng: -6.8, tier: 'U', country: 'Morocco' })),
  // Pakistan
  ...Array.from({ length: 3 }, (_, i) => ({ lat: 31.5 + i * 0.3, lng: 74.3 + i * 0.2, tier: 'T1', country: 'Pakistan' })),
  { lat: 24.8, lng: 67.0, tier: 'T2', country: 'Pakistan' },
  { lat: 31.5, lng: 74.4, tier: 'U', country: 'Pakistan' },
];

const TIER_COLORS = {
  T1: '#E94560',
  T2: '#F5A623',
  T3: '#00827F',
  T4: '#6C63FF',
  U: '#CCCCCC',
};

const TIER_LABELS = {
  T1: 'Tier 1: Final Assembly',
  T2: 'Tier 2: Processing',
  T3: 'Tier 3: Textiles',
  T4: 'Tier 4: Raw Materials',
  U: 'Unclassified',
};

// ISO 3166-1 numeric codes for countries in the dataset
const COUNTRY_ISO = {
  'China': 156,
  'Türkiye': 792,
  'Bangladesh': 50,
  'Portugal': 620,
  'India': 356,
  'Italy': 380,
  'Spain': 724,
  'Morocco': 504,
  'Pakistan': 586,
  'Cambodia': 116,
  'France': 250,
  'Tunisia': 788,
  'Korea, Republic of': 410,
  'Egypt': 818,
  'Poland': 616,
};

const ISO_TO_COUNTRY = Object.fromEntries(
  Object.entries(COUNTRY_ISO).map(([name, code]) => [String(code), name])
);

// Precompute counts per country per tier from FACILITIES
const COUNTRY_TIER_COUNTS = {};
FACILITIES.forEach(({ country, tier }) => {
  if (!COUNTRY_TIER_COUNTS[country]) COUNTRY_TIER_COUNTS[country] = { total: 0 };
  COUNTRY_TIER_COUNTS[country].total += 1;
  COUNTRY_TIER_COUNTS[country][tier] = (COUNTRY_TIER_COUNTS[country][tier] || 0) + 1;
});

const GLOBAL_MAX = Math.max(...Object.values(COUNTRY_TIER_COUNTS).map(c => c.total));

const ALL_COLOR = '#4A6741'; // muted olive-green for the "all" choropleth

function getFill(feature, activeFilter) {
  const countryName = ISO_TO_COUNTRY[String(feature.id)];
  if (!countryName) return '#E8E2D4';
  const counts = COUNTRY_TIER_COUNTS[countryName];
  if (!counts) return '#E8E2D4';
  const count = activeFilter === 'all' ? counts.total : (counts[activeFilter] || 0);
  if (!count) return '#E8E2D4';
  const baseColor = activeFilter === 'all' ? ALL_COLOR : TIER_COLORS[activeFilter];
  // sqrt scale so mid-range countries aren't washed out; min 15% so 1-facility countries still show
  const t = Math.max(Math.sqrt(count / GLOBAL_MAX), 0.15);
  return d3.interpolateRgb('#E8E2D4', baseColor)(t);
}

export default function FacilitiesMap() {
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const sectionRef = useScrollReveal(0.1);
  const [tooltip, setTooltip] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    const width = svgRef.current.clientWidth || 900;
    const height = 480;

    svg.attr('viewBox', `0 0 ${width} ${height}`);

    // Transparent rect so drag/scroll works on empty ocean areas
    svg.append('rect').attr('width', width).attr('height', height).attr('fill', 'transparent');

    const zoomLayer = svg.append('g').attr('class', 'zoom-layer');

    const projection = d3.geoNaturalEarth1()
      .scale(width / 6.5)
      .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then((world) => {
      const topojson = window.topojson;
      if (!topojson) return;
      const countries = topojson.feature(world, world.objects.countries);
      zoomLayer
        .selectAll('path')
        .data(countries.features)
        .enter()
        .append('path')
        .attr('class', 'country-path')
        .attr('d', path)
        .attr('fill', d => getFill(d, 'all'))
        .attr('stroke', '#C8C0B0')
        .attr('stroke-width', 0.4)
        .on('mouseenter', (event, d) => {
          const countryName = ISO_TO_COUNTRY[String(d.id)];
          if (!countryName || !COUNTRY_TIER_COUNTS[countryName]) return;
          const counts = COUNTRY_TIER_COUNTS[countryName];
          const count = activeFilter === 'all' ? counts.total : (counts[activeFilter] || 0);
          if (!count) return;
          const rect = containerRef.current.getBoundingClientRect();
          setTooltip({ x: event.clientX - rect.left, y: event.clientY - rect.top, country: countryName, count });
        })
        .on('mousemove', (event) => {
          const rect = containerRef.current.getBoundingClientRect();
          setTooltip(prev => prev ? { ...prev, x: event.clientX - rect.left, y: event.clientY - rect.top } : null);
        })
        .on('mouseleave', () => setTooltip(null));
    }).catch(() => {
      zoomLayer.append('rect')
        .attr('width', width).attr('height', height)
        .attr('fill', '#D6EEF5');
    });

    const zoom = d3.zoom()
      .scaleExtent([0.8, 10])
      .on('zoom', (event) => {
        zoomLayer.attr('transform', event.transform);
      });

    svg.call(zoom);

    // Auto-fit to the Europe → East Asia band where all facilities cluster
    const nw = projection([-15, 57]);
    const se = projection([128, 10]);
    if (nw && se) {
      const dx = se[0] - nw[0];
      const dy = se[1] - nw[1];
      const scale = Math.min(width / dx, height / dy) * 0.88;
      const tx = width / 2 - scale * ((nw[0] + se[0]) / 2);
      const ty = height / 2 - scale * ((nw[1] + se[1]) / 2);
      svg.call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
    }

    return () => {
      svg.selectAll('*').remove();
    };
  }, []);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('.country-path')
      .attr('fill', d => getFill(d, activeFilter))
      .on('mouseenter', (event, d) => {
        const countryName = ISO_TO_COUNTRY[String(d.id)];
        if (!countryName || !COUNTRY_TIER_COUNTS[countryName]) return;
        const counts = COUNTRY_TIER_COUNTS[countryName];
        const count = activeFilter === 'all' ? counts.total : (counts[activeFilter] || 0);
        if (!count) return;
        const rect = containerRef.current.getBoundingClientRect();
        setTooltip({ x: event.clientX - rect.left, y: event.clientY - rect.top, country: countryName, count });
      });
  }, [activeFilter]);

  return (
    <section className="map-section section" ref={sectionRef}>
      <div className="container">
        <p className="section-label">Geographic distribution</p>
        <h2 className="map-heading fade-up visible">
          Where do the facilities cluster?
        </h2>
        <p className="map-sub fade-up visible">
          Countries shaded by facility count. Filter by tier to see how different types
          of work concentrate in different geographies.
        </p>

        <div className="map-filters">
          {['all', 'T1', 'T2', 'T3', 'T4', 'U'].map(f => (
            <button
              key={f}
              className={`map-filter-btn ${activeFilter === f ? 'active' : ''}`}
              style={activeFilter === f && f !== 'all' ? { borderColor: TIER_COLORS[f], color: TIER_COLORS[f] } : {}}
              onClick={() => setActiveFilter(f)}
            >
              {f === 'all' ? 'All' : TIER_LABELS[f].split(':')[0]}
            </button>
          ))}
        </div>

        <div className="map-legend">
          {Object.entries(TIER_LABELS).map(([k, v]) => (
            <div key={k} className="legend-item">
              <div className="legend-dot" style={{ background: TIER_COLORS[k] }} />
              <span>{v}</span>
            </div>
          ))}
          <div className="legend-item legend-scale-note">
            darker = more facilities
          </div>
        </div>

        <div className="map-container" ref={containerRef}>
          <svg ref={svgRef} className="map-svg" />
          {tooltip && (
            <div
              className="map-tooltip"
              style={{ left: tooltip.x + 12, top: tooltip.y - 8 }}
            >
              <strong>{tooltip.country}</strong>
              <span>{tooltip.count} {tooltip.count === 1 ? 'facility' : 'facilities'}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
