import React, { useState, useMemo } from 'react';
import {
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  Button,
} from '@carbon/react';
import { ArrowUp, ArrowDown, ChevronLeft, ChevronRight } from '@carbon/icons-react';
import { formatCurrency } from '../../utils/businessHelpers';
import './AssetLedger.scss';

/**
 * AssetLedger - Sortable table showing asset-level financial details
 * Displays premiums, claims, and performance metrics for each asset
 */
export default function AssetLedger({ assets }) {
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 10;

  // Sort and paginate data
  const sortedAssets = useMemo(() => {
    let sorted = [...assets];

    if (sortColumn) {
      sorted.sort((a, b) => {
        let aVal, bVal;

        switch (sortColumn) {
          case 'name':
            aVal = a.name || '';
            bVal = b.name || '';
            break;
          case 'category':
            aVal = a.categoryName || '';
            bVal = b.categoryName || '';
            break;
          case 'premium':
            aVal = a.monthlyPremium || a.premium || 0;
            bVal = b.monthlyPremium || b.premium || 0;
            break;
          case 'dueDate':
            aVal = new Date(a.nextInspectionDate || a.renewalDate || 0);
            bVal = new Date(b.nextInspectionDate || b.renewalDate || 0);
            break;
          case 'claims':
            aVal = a.claimsCount || 0;
            bVal = b.claimsCount || 0;
            break;
          default:
            return 0;
        }

        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return sorted;
  }, [assets, sortColumn, sortDirection]);

  // Paginate
  const paginatedAssets = useMemo(() => {
    return sortedAssets.slice(
      currentPage * itemsPerPage,
      (currentPage + 1) * itemsPerPage
    );
  }, [sortedAssets, currentPage]);

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
    setCurrentPage(0); // Reset to first page when sorting
  };

  const SortHeader = ({ column, children }) => (
    <TableHeader
      onClick={() => handleSort(column)}
      className="sortable-header"
    >
      <div className="header-content">
        {children}
        {sortColumn === column && (
          <span className="sort-icon">
            {sortDirection === 'asc' ? (
              <ArrowUp size={16} />
            ) : (
              <ArrowDown size={16} />
            )}
          </span>
        )}
      </div>
    </TableHeader>
  );

  return (
    <div className="asset-ledger">
      <div className="table-wrapper">
        <Table className="asset-table" size="md">
          <TableHead>
            <TableRow>
              <SortHeader column="name">Asset Name</SortHeader>
              <SortHeader column="category">Category</SortHeader>
              <SortHeader column="premium">Premium Due</SortHeader>
              <SortHeader column="dueDate">Due Date</SortHeader>
              <SortHeader column="claims">Total Claims</SortHeader>
              <TableHeader>Claim Amount</TableHeader>
              <TableHeader>Status</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedAssets.length > 0 ? (
              paginatedAssets.map((asset) => {
                const premium = asset.monthlyPremium || asset.premium || 0;
                const claimsCount = asset.claimsCount || 0;
                const claimAmount = claimsCount * 2500; // Mock calculation
                const dueDate = asset.nextInspectionDate || asset.renewalDate || 'N/A';
                const status = asset.status || 'Active';

                return (
                  <TableRow key={asset.id || asset.name}>
                    <TableCell className="cell-name">{asset.name}</TableCell>
                    <TableCell className={`cell-category cell-category--${asset.type}`}>
                      <span className="category-badge">{asset.categoryName}</span>
                    </TableCell>
                    <TableCell className="cell-premium">
                      {formatCurrency(premium)}
                    </TableCell>
                    <TableCell className="cell-due-date">
                      {dueDate !== 'N/A'
                        ? new Date(dueDate).toLocaleDateString()
                        : dueDate}
                    </TableCell>
                    <TableCell className={`cell-claims ${claimsCount > 0 ? 'has-claims' : ''}`}>
                      {claimsCount}
                    </TableCell>
                    <TableCell className={`cell-claim-amount ${claimsCount > 0 ? 'has-claims' : ''}`}>
                      {formatCurrency(claimAmount)}
                    </TableCell>
                    <TableCell className="cell-status">
                      <span className={`status-badge status-badge--${status.toLowerCase()}`}>
                        {status}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan="7" className="empty-state">
                  No assets found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Custom Pagination */}
      {sortedAssets.length > itemsPerPage && (
        <div className="pagination-wrapper">
          <div className="pagination-controls">
            <button
              className="pagination-button"
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="pagination-info">
              Page {currentPage + 1} of {Math.ceil(sortedAssets.length / itemsPerPage)}
            </div>

            <button
              className="pagination-button"
              onClick={() => setCurrentPage(Math.min(Math.ceil(sortedAssets.length / itemsPerPage) - 1, currentPage + 1))}
              disabled={currentPage >= Math.ceil(sortedAssets.length / itemsPerPage) - 1}
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="ledger-summary">
        <div className="summary-stat">
          <span className="summary-label">Total Assets:</span>
          <span className="summary-value">{assets.length}</span>
        </div>
        <div className="summary-stat">
          <span className="summary-label">Total Premium (Monthly):</span>
          <span className="summary-value">
            {formatCurrency(
              assets.reduce((sum, a) => sum + (a.monthlyPremium || a.premium || 0), 0)
            )}
          </span>
        </div>
        <div className="summary-stat">
          <span className="summary-label">Total Claims:</span>
          <span className="summary-value">
            {formatCurrency(
              assets.reduce((sum, a) => sum + ((a.claimsCount || 0) * 2500), 0)
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
