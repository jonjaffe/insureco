import React from 'react';
import { Tile } from '@carbon/react';
import { ArrowUp, ArrowDown } from '@carbon/icons-react';
import { formatCurrency } from '../../utils/businessHelpers';
import './KPICard.scss';

/**
 * KPICard - Key Performance Indicator card for financial metrics
 * Displays a metric value with optional trend indicator
 */
export default function KPICard({
  title,
  value,
  subtext,
  trend,
  trendValue,
  variant = 'primary',
}) {
  return (
    <Tile className={`kpi-card kpi-card--${variant}`}>
      <div className="kpi-header">
        <h3 className="kpi-title">{title}</h3>
        {trend && trendValue && (
          <div className={`kpi-trend kpi-trend--${trend}`}>
            {trend === 'up' ? (
              <ArrowUp size={16} className="kpi-trend-icon" />
            ) : (
              <ArrowDown size={16} className="kpi-trend-icon" />
            )}
            <span className="kpi-trend-value">{trendValue}%</span>
          </div>
        )}
      </div>
      <div className="kpi-value">
        {typeof value === 'number' ? formatCurrency(value) : value}
      </div>
      {subtext && <p className="kpi-subtext">{subtext}</p>}
    </Tile>
  );
}
