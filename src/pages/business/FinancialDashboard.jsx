import React, { useState, useMemo } from 'react';
import { Grid, Column, Heading, Button } from '@carbon/react';
import { ArrowDown, ArrowUp } from '@carbon/icons-react';
import {
  mockProperties,
  mockVehicles,
} from '../../data/businessMockData';
import { formatCurrency } from '../../utils/businessHelpers';
import KPICard from '../../components/financial/KPICard';
import FinancialChart from '../../components/financial/FinancialChart';
import AssetLedger from '../../components/financial/AssetLedger';
import './FinancialDashboard.scss';

/**
 * FinancialDashboard - Insurance Financial Analytics Dashboard (IFAD)
 * Provides centralized financial overview for portfolio managers
 */
export default function FinancialDashboard() {
  const [grossNetFilter, setGrossNetFilter] = useState('gross');
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all', 'auto', 'property'
  const [selectedAsset, setSelectedAsset] = useState(null);

  // Calculate financial metrics
  const metrics = useMemo(() => {
    // Combine property and vehicle data
    const allAssets = [
      ...mockProperties.map(p => ({
        ...p,
        type: 'property',
        categoryName: 'Property',
      })),
      ...mockVehicles.map(v => ({
        ...v,
        type: 'auto',
        categoryName: 'Auto',
      })),
    ];

    // Filter by category if needed
    let filteredAssets = allAssets;
    if (categoryFilter !== 'all') {
      filteredAssets = allAssets.filter(a => a.type === categoryFilter);
    }

    // Calculate totals
    const totalOwed = filteredAssets.reduce((sum, asset) => {
      const premium = asset.monthlyPremium || asset.premium || 0;
      return sum + premium;
    }, 0);

    const totalClaimed = filteredAssets.reduce((sum, asset) => {
      const claims = asset.claimsCount || 0;
      // Mock claim amounts based on claims count
      return sum + (claims * 2500); // $2,500 per claim average
    }, 0);

    // Split by category
    const propertyOwed = mockProperties.reduce((sum, p) => sum + (p.monthlyPremium || 0), 0);
    const autoOwed = mockVehicles.reduce((sum, v) => sum + (v.premium || 0), 0);

    const propertyClaimed = mockProperties.reduce((sum, p) => sum + ((p.claimsCount || 0) * 2500), 0);
    const autoClaimed = mockVehicles.reduce((sum, v) => sum + ((v.claimsCount || 0) * 2500), 0);

    return {
      totalOwed,
      totalClaimed,
      propertyOwed,
      autoOwed,
      propertyClaimed,
      autoClaimed,
      allAssets: filteredAssets,
    };
  }, [categoryFilter]);

  return (
    <Grid fullWidth className="financial-dashboard">
      {/* Header Section */}
      <Column lg={16} md={8} sm={4} className="dashboard-header">
        <Heading className="dashboard-title">Financial Dashboard</Heading>
        <p className="dashboard-subtitle">
          Monitor premium collections, claim payouts, and asset performance
        </p>
      </Column>

      {/* Filters Section */}
      <Column lg={16} md={8} sm={4} className="filters-section">
        <div className="filter-group">
          <label className="filter-label">View Type:</label>
          <div className="filter-buttons">
            <Button
              kind={grossNetFilter === 'gross' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setGrossNetFilter('gross')}
            >
              Gross
            </Button>
            <Button
              kind={grossNetFilter === 'net' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setGrossNetFilter('net')}
            >
              Net
            </Button>
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-label">Category:</label>
          <div className="filter-buttons">
            <Button
              kind={categoryFilter === 'all' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setCategoryFilter('all')}
            >
              All
            </Button>
            <Button
              kind={categoryFilter === 'property' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setCategoryFilter('property')}
            >
              Property
            </Button>
            <Button
              kind={categoryFilter === 'auto' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setCategoryFilter('auto')}
            >
              Auto
            </Button>
          </div>
        </div>
      </Column>

      {/* KPI Cards Section */}
      <Column lg={16} md={8} sm={4} className="kpi-cards-section">
        <KPICard
          title="Total Owed (YTD)"
          value={metrics.totalOwed}
          subtext="Year-to-Date Premiums"
          trend="up"
          trendValue={3.2}
        />
        <KPICard
          title="Total Claimed (YTD)"
          value={metrics.totalClaimed}
          subtext="Year-to-Date Claims"
          trend="up"
          trendValue={5.1}
        />
        <KPICard
          title="Property Breakdown"
          value={metrics.propertyOwed}
          subtext={`${formatCurrency(metrics.propertyClaimed)} in claims`}
          variant="secondary"
        />
        <KPICard
          title="Auto Breakdown"
          value={metrics.autoOwed}
          subtext={`${formatCurrency(metrics.autoClaimed)} in claims`}
          variant="secondary"
        />
      </Column>

      {/* Chart Section */}
      <Column lg={16} md={8} sm={4} className="chart-section">
        <FinancialChart categoryFilter={categoryFilter} />
      </Column>

      {/* Asset Performance Ledger Section */}
      <Column lg={16} md={8} sm={4} className="ledger-section">
        <Heading level={3} className="section-title">Asset Performance Ledger</Heading>
        <p className="section-subtitle">
          View detailed asset-level premium and claim information
        </p>
        <AssetLedger assets={metrics.allAssets} />
      </Column>
    </Grid>
  );
}
