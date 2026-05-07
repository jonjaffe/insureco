import React, { useState, useMemo } from 'react';
import { Tile, Heading, Button } from '@carbon/react';
import './FinancialChart.scss';

/**
 * FinancialChart - Multi-series line/bar chart showing financial trends
 * Displays Property and Auto premiums and claims over time
 */
export default function FinancialChart({ categoryFilter }) {
  const [visibleSeries, setVisibleSeries] = useState({
    propertyPremiums: true,
    propertyClaims: true,
    autoPremiums: true,
    autoClaims: true,
  });

  // Mock historical data for the past 12 months
  const chartData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map((month, index) => {
      const variance = Math.sin(index / 3) * 0.1; // Create some variation
      return {
        month,
        propertyPremiums: 15000 * (1 + variance),
        propertyClaims: 8000 * (1 + variance * 0.8),
        autoPremiums: 12000 * (1 + variance),
        autoClaims: 6500 * (1 + variance * 0.7),
      };
    });
  }, []);

  const toggleSeries = (series) => {
    setVisibleSeries(prev => ({
      ...prev,
      [series]: !prev[series],
    }));
  };

  // Calculate max value for scaling
  const maxValue = Math.max(
    ...chartData.flatMap(d => [
      visibleSeries.propertyPremiums ? d.propertyPremiums : 0,
      visibleSeries.propertyClaims ? d.propertyClaims : 0,
      visibleSeries.autoPremiums ? d.autoPremiums : 0,
      visibleSeries.autoClaims ? d.autoClaims : 0,
    ])
  );

  return (
    <Tile className="financial-chart">
      <div className="chart-header">
        <Heading level={3} className="chart-title">Historical Financial Trends</Heading>
        <p className="chart-subtitle">Monthly premium and claim data</p>
      </div>

      {/* Series Toggle Buttons */}
      <div className="chart-controls">
        <div className="series-toggles">
          <button
            className={`series-toggle ${visibleSeries.propertyPremiums ? 'active' : ''}`}
            onClick={() => toggleSeries('propertyPremiums')}
            style={{ '--series-color': 'var(--interactive-primary)' }}
          >
            <span className="toggle-indicator"></span>
            Property Premiums
          </button>
          <button
            className={`series-toggle ${visibleSeries.propertyClaims ? 'active' : ''}`}
            onClick={() => toggleSeries('propertyClaims')}
            style={{ '--series-color': 'var(--color-error)' }}
          >
            <span className="toggle-indicator"></span>
            Property Claims
          </button>
          <button
            className={`series-toggle ${visibleSeries.autoPremiums ? 'active' : ''}`}
            onClick={() => toggleSeries('autoPremiums')}
            style={{ '--series-color': 'var(--color-success)' }}
          >
            <span className="toggle-indicator"></span>
            Auto Premiums
          </button>
          <button
            className={`series-toggle ${visibleSeries.autoClaims ? 'active' : ''}`}
            onClick={() => toggleSeries('autoClaims')}
            style={{ '--series-color': 'var(--color-warning)' }}
          >
            <span className="toggle-indicator"></span>
            Auto Claims
          </button>
        </div>
      </div>

      {/* Simple Bar Chart Visualization */}
      <div className="chart-container">
        <div className="chart-y-axis">
          <div className="axis-label">$20K</div>
          <div className="axis-label">$15K</div>
          <div className="axis-label">$10K</div>
          <div className="axis-label">$5K</div>
          <div className="axis-label">$0</div>
        </div>

        <div className="chart-bars">
          {chartData.map((data, index) => (
            <div key={index} className="bar-group">
              <div className="bar-set">
                {visibleSeries.propertyPremiums && (
                  <div
                    className="bar bar--property-premium"
                    style={{ height: `${(data.propertyPremiums / maxValue) * 100}%` }}
                    title={`Property Premiums: $${data.propertyPremiums.toFixed(0)}`}
                  ></div>
                )}
                {visibleSeries.propertyClaims && (
                  <div
                    className="bar bar--property-claim"
                    style={{ height: `${(data.propertyClaims / maxValue) * 100}%` }}
                    title={`Property Claims: $${data.propertyClaims.toFixed(0)}`}
                  ></div>
                )}
                {visibleSeries.autoPremiums && (
                  <div
                    className="bar bar--auto-premium"
                    style={{ height: `${(data.autoPremiums / maxValue) * 100}%` }}
                    title={`Auto Premiums: $${data.autoPremiums.toFixed(0)}`}
                  ></div>
                )}
                {visibleSeries.autoClaims && (
                  <div
                    className="bar bar--auto-claim"
                    style={{ height: `${(data.autoClaims / maxValue) * 100}%` }}
                    title={`Auto Claims: $${data.autoClaims.toFixed(0)}`}
                  ></div>
                )}
              </div>
              <div className="bar-label">{data.month}</div>
            </div>
          ))}
        </div>
      </div>
    </Tile>
  );
}
