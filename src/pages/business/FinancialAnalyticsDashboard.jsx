import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Button,
  Select,
  SelectItem,
  DataTable,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
} from '@carbon/react';
import { ChevronRight, ArrowUp, ArrowDown } from '@carbon/icons-react';
import './FinancialAnalyticsDashboard.scss';
import { mockProperties, mockVehicles } from '../../data/businessMockData';
import { formatCurrency, formatDate } from '../../utils/businessHelpers';

const FinancialAnalyticsDashboard = () => {
  const navigate = useNavigate();
  const [grossNetToggle, setGrossNetToggle] = useState('gross');
  const [regionFilter, setRegionFilter] = useState('all');

  // Combine properties and vehicles as assets
  const allAssets = useMemo(() => {
    const assets = [
      ...mockProperties.map(prop => ({
        id: prop.id,
        name: prop.name,
        category: 'Property',
        premiumDue: prop.monthlyPremium,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        totalClaims: prop.claimsCount,
        claimAmount: prop.claimsCount * 5000,
        status: prop.status,
        region: prop.state,
      })),
      ...mockVehicles.map(vehicle => ({
        id: vehicle.id,
        name: vehicle.name,
        category: 'Auto',
        premiumDue: vehicle.monthlyPremium,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        totalClaims: vehicle.claimsCount,
        claimAmount: vehicle.claimsCount * 2000,
        status: vehicle.status,
        region: vehicle.state,
      })),
    ];

    // Filter by region if needed
    if (regionFilter !== 'all') {
      return assets.filter(asset => asset.region === regionFilter);
    }
    return assets;
  }, [regionFilter]);

  // Calculate summary statistics
  const stats = useMemo(() => {
    const propertyAssets = allAssets.filter(a => a.category === 'Property');
    const autoAssets = allAssets.filter(a => a.category === 'Auto');

    const totalOwedProperty = propertyAssets.reduce((sum, a) => sum + a.premiumDue, 0);
    const totalOwedAuto = autoAssets.reduce((sum, a) => sum + a.premiumDue, 0);
    const totalClaimedProperty = propertyAssets.reduce((sum, a) => sum + a.claimAmount, 0);
    const totalClaimedAuto = autoAssets.reduce((sum, a) => sum + a.claimAmount, 0);

    return {
      totalOwed: totalOwedProperty + totalOwedAuto,
      totalClaimed: totalClaimedProperty + totalClaimedAuto,
      propertyOwed: totalOwedProperty,
      autoOwed: totalOwedAuto,
      propertyClaimed: totalClaimedProperty,
      autoClaimed: totalClaimedAuto,
    };
  }, [allAssets]);

  // Prepare chart data (simplified for now)
  const monthlyData = [
    { month: 'Jan', propertyPremium: 35000, propertyClaims: 8000, autoPremium: 28000, autoClaims: 12000 },
    { month: 'Feb', propertyPremium: 36000, propertyClaims: 9500, autoPremium: 29000, autoClaims: 14000 },
    { month: 'Mar', propertyPremium: 37000, propertyClaims: 7200, autoPremium: 30000, autoClaims: 11000 },
    { month: 'Apr', propertyPremium: 38000, propertyClaims: 10200, autoPremium: 31000, autoClaims: 15000 },
    { month: 'May', propertyPremium: 39000, propertyClaims: 8800, autoPremium: 32000, autoClaims: 13000 },
    { month: 'Jun', propertyPremium: 40000, propertyClaims: 11500, autoPremium: 33000, autoClaims: 16000 },
  ];

  const sortedAssets = [...allAssets].sort((a, b) => b.totalClaims - a.totalClaims);

  const uniqueRegions = [...new Set(allAssets.map(a => a.region))];

  return (
    <Grid fullWidth className="financial-analytics-dashboard">
      {/* Header */}
      <Column lg={16} md={8} sm={4} className="dashboard-header">
        <Heading className="dashboard-title">Financial Analytics Dashboard</Heading>
        <p className="dashboard-subtitle">
          Monitor premium collections, claim payouts, and asset performance
        </p>
      </Column>

      {/* Filters Section */}
      <Column lg={16} md={8} sm={4} className="filters-section">
        <div className="filter-controls">
          <div className="filter-group">
            <label className="filter-label">Display:</label>
            <Select 
              value={grossNetToggle}
              onChange={(e) => setGrossNetToggle(e.target.value)}
              className="filter-select"
            >
              <SelectItem value="gross" text="Gross" />
              <SelectItem value="net" text="Net" />
            </Select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Region:</label>
            <Select 
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="filter-select"
            >
              <SelectItem value="all" text="All Regions" />
              {uniqueRegions.map(region => (
                <SelectItem key={region} value={region} text={region} />
              ))}
            </Select>
          </div>
        </div>
      </Column>

      {/* Summary Statistics */}
      <Column lg={4} md={4} sm={4}>
        <Tile className="kpi-tile kpi-total-owed">
          <div className="kpi-header">
            <h3 className="kpi-label">Total Owed (YTD)</h3>
          </div>
          <div className="kpi-value">{formatCurrency(stats.totalOwed)}</div>
          <div className="kpi-breakdown">
            <span className="breakdown-item property">Property: {formatCurrency(stats.propertyOwed, false)}</span>
            <span className="breakdown-item auto">Auto: {formatCurrency(stats.autoOwed, false)}</span>
          </div>
        </Tile>
      </Column>

      <Column lg={4} md={4} sm={4}>
        <Tile className="kpi-tile kpi-total-claimed">
          <div className="kpi-header">
            <h3 className="kpi-label">Total Claimed (YTD)</h3>
          </div>
          <div className="kpi-value">{formatCurrency(stats.totalClaimed)}</div>
          <div className="kpi-breakdown">
            <span className="breakdown-item property">Property: {formatCurrency(stats.propertyClaimed, false)}</span>
            <span className="breakdown-item auto">Auto: {formatCurrency(stats.autoClaimed, false)}</span>
          </div>
        </Tile>
      </Column>

      <Column lg={4} md={4} sm={4}>
        <Tile className="kpi-tile kpi-ratio">
          <div className="kpi-header">
            <h3 className="kpi-label">Loss Ratio</h3>
          </div>
          <div className="kpi-value">
            {stats.totalOwed > 0 ? ((stats.totalClaimed / stats.totalOwed) * 100).toFixed(1) : 0}%
          </div>
          <div className="kpi-status">
            {stats.totalClaimed / stats.totalOwed > 0.5 ? (
              <span className="status-alert">Above threshold</span>
            ) : (
              <span className="status-normal">Normal</span>
            )}
          </div>
        </Tile>
      </Column>

      <Column lg={4} md={4} sm={4}>
        <Tile className="kpi-tile kpi-assets">
          <div className="kpi-header">
            <h3 className="kpi-label">Total Assets</h3>
          </div>
          <div className="kpi-value">{allAssets.length}</div>
          <div className="kpi-breakdown">
            <span className="breakdown-item property">
              {allAssets.filter(a => a.category === 'Property').length} Properties
            </span>
            <span className="breakdown-item auto">
              {allAssets.filter(a => a.category === 'Auto').length} Vehicles
            </span>
          </div>
        </Tile>
      </Column>

      {/* Chart Section */}
      <Column lg={16} md={8} sm={4}>
        <Tile className="chart-tile">
          <div className="chart-header">
            <Heading className="chart-title">Historical Trends</Heading>
            <p className="chart-subtitle">Monthly premiums vs claims (last 6 months)</p>
          </div>
          <div className="chart-container">
            <svg viewBox="0 0 800 300" className="simple-chart">
              {/* Grid lines */}
              {[0, 50, 100, 150, 200, 250].map((y, i) => (
                <line
                  key={`grid-${i}`}
                  x1="60"
                  y1={y + 30}
                  x2="780"
                  y2={y + 30}
                  stroke="var(--border-subtle)"
                  strokeWidth="1"
                />
              ))}

              {/* Y-axis labels */}
              <text x="10" y="35" fontSize="12" fill="var(--text-secondary)">
                $40k
              </text>
              <text x="10" y="155" fontSize="12" fill="var(--text-secondary)">
                $20k
              </text>
              <text x="10" y="280" fontSize="12" fill="var(--text-secondary)">
                $0
              </text>

              {/* X-axis */}
              <line x1="60" y1="280" x2="780" y2="280" stroke="var(--border-strong)" strokeWidth="2" />

              {/* Data series visualization */}
              {monthlyData.map((data, i) => {
                const x = 100 + i * 110;
                const barWidth = 14;
                const scale = 6;

                return (
                  <g key={`month-${i}`}>
                    {/* Property Premiums - Green */}
                    <rect
                      x={x - 30}
                      y={280 - data.propertyPremium / scale}
                      width={barWidth}
                      height={data.propertyPremium / scale}
                      fill="var(--color-success-60)"
                      opacity="0.8"
                    />
                    {/* Property Claims - Red */}
                    <rect
                      x={x - 14}
                      y={280 - data.propertyClaims / scale}
                      width={barWidth}
                      height={data.propertyClaims / scale}
                      fill="var(--color-danger-60)"
                      opacity="0.8"
                    />
                    {/* Auto Premiums - Green Lighter */}
                    <rect
                      x={x + 2}
                      y={280 - data.autoPremium / scale}
                      width={barWidth}
                      height={data.autoPremium / scale}
                      fill="var(--color-success-50)"
                      opacity="0.6"
                    />
                    {/* Auto Claims - Red Lighter */}
                    <rect
                      x={x + 18}
                      y={280 - data.autoClaims / scale}
                      width={barWidth}
                      height={data.autoClaims / scale}
                      fill="var(--color-danger-50)"
                      opacity="0.6"
                    />

                    {/* Month label */}
                    <text x={x - 8} y="300" fontSize="12" fill="var(--text-secondary)">
                      {data.month}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Legend */}
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: 'var(--color-success-60)' }}></span>
                <span>Property Premiums</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: 'var(--color-danger-60)' }}></span>
                <span>Property Claims</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: 'var(--color-success-50)' }}></span>
                <span>Auto Premiums</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: 'var(--color-danger-50)' }}></span>
                <span>Auto Claims</span>
              </div>
            </div>
          </div>
        </Tile>
      </Column>

      {/* Asset Performance Ledger */}
      <Column lg={16} md={8} sm={4}>
        <Tile className="table-tile">
          <div className="table-header">
            <Heading className="table-title">Asset Performance Ledger</Heading>
            <p className="table-subtitle">Sorted by highest claims - click for details</p>
          </div>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Asset ID/Name</TableHeader>
                  <TableHeader>Category</TableHeader>
                  <TableHeader>Premium Due</TableHeader>
                  <TableHeader>Due Date</TableHeader>
                  <TableHeader>Total Claims</TableHeader>
                  <TableHeader>Loss Ratio</TableHeader>
                  <TableHeader>Action</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {sortedAssets.map(asset => {
                  const lossRatio = asset.premiumDue > 0 ? ((asset.claimAmount / asset.premiumDue) * 100).toFixed(1) : '0';
                  return (
                    <TableRow key={asset.id} className="asset-row">
                      <TableCell className="cell-name">{asset.name}</TableCell>
                      <TableCell>
                        <span className={`category-badge category-${asset.category.toLowerCase()}`}>
                          {asset.category}
                        </span>
                      </TableCell>
                      <TableCell>{formatCurrency(asset.premiumDue, false)}</TableCell>
                      <TableCell>{formatDate(asset.dueDate)}</TableCell>
                      <TableCell>
                        <span className="claims-count">
                          {asset.totalClaims} {asset.totalClaims === 1 ? 'claim' : 'claims'}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`loss-ratio ${lossRatio > 50 ? 'loss-ratio-high' : 'loss-ratio-normal'}`}>
                          {lossRatio}%
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button
                          kind="ghost"
                          size="sm"
                          renderIcon={ChevronRight}
                          onClick={() => {
                            const route = asset.category === 'Property'
                              ? `/business/properties/${asset.id}`
                              : `/business/fleet/${asset.id}`;
                            navigate(route);
                          }}
                          aria-label={`View details for ${asset.name}`}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Tile>
      </Column>

      {/* Back Button */}
      <Column lg={16} md={8} sm={4} className="back-button-section">
        <Button
          kind="secondary"
          onClick={() => navigate('/business/dashboard')}
        >
          Back to Dashboard
        </Button>
      </Column>
    </Grid>
  );
};

export default FinancialAnalyticsDashboard;
