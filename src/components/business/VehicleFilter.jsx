import React, { useState, useMemo } from 'react';
import { Checkbox } from '@carbon/react';
import { Filter, ChevronDown, ChevronRight } from '@carbon/icons-react';
import './VehicleFilter.scss';

const FILTER_CATEGORIES = [
  { key: 'status', label: 'Status' },
  { key: 'vehicleType', label: 'Vehicle Type' },
  { key: 'department', label: 'Department' },
];

/**
 * VehicleFilter - Cascading filter panel for fleet vehicles on the map.
 * Displays a "Filter Vehicles" trigger button that expands into a two-panel
 * cascading filter: left nav for category selection, right panel for options.
 */
export default function VehicleFilter({ vehicles = [], onFilterChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('vehicleType');
  const [selectedFilters, setSelectedFilters] = useState({
    status: [],
    vehicleType: [],
    department: [],
  });

  // Compute available options and counts for each category from vehicle data
  const categoryOptions = useMemo(() => {
    const counts = { status: {}, vehicleType: {}, department: {} };

    vehicles.forEach((v) => {
      if (v.status) counts.status[v.status] = (counts.status[v.status] || 0) + 1;
      if (v.vehicleType) counts.vehicleType[v.vehicleType] = (counts.vehicleType[v.vehicleType] || 0) + 1;
      if (v.department) counts.department[v.department] = (counts.department[v.department] || 0) + 1;
    });

    const toSorted = (obj) =>
      Object.entries(obj)
        .map(([value, count]) => ({ value, count }))
        .sort((a, b) => a.value.localeCompare(b.value));

    return {
      status: toSorted(counts.status),
      vehicleType: toSorted(counts.vehicleType),
      department: toSorted(counts.department),
    };
  }, [vehicles]);

  const handleCheckboxChange = (category, value, checked) => {
    setSelectedFilters((prev) => {
      const updated = {
        ...prev,
        [category]: checked
          ? [...prev[category], value]
          : prev[category].filter((v) => v !== value),
      };
      onFilterChange?.(updated);
      return updated;
    });
  };

  const handleClearAll = () => {
    const cleared = { status: [], vehicleType: [], department: [] };
    setSelectedFilters(cleared);
    onFilterChange?.(cleared);
  };

  const hasActiveFilters = Object.values(selectedFilters).some((arr) => arr.length > 0);
  const activeOptions = categoryOptions[activeCategory] || [];

  return (
    <div className="vehicle-filter">
      {/* Trigger button */}
      <button
        className={`vehicle-filter__trigger${isOpen ? ' vehicle-filter__trigger--open' : ''}${hasActiveFilters ? ' vehicle-filter__trigger--active' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="vehicle-filter-panel"
      >
        <Filter size={16} className="vehicle-filter__trigger-icon" />
        <span className="vehicle-filter__trigger-label">Filter Vehicles</span>
        <ChevronDown
          size={16}
          className={`vehicle-filter__trigger-chevron${isOpen ? ' vehicle-filter__trigger-chevron--rotated' : ''}`}
        />
      </button>

      {/* Cascading filter panel */}
      {isOpen && (
        <div className="vehicle-filter__panel" id="vehicle-filter-panel">
          {/* Left: category navigation */}
          <div className="vehicle-filter__categories">
            <div className="vehicle-filter__filter-by-label">FILTER BY</div>

            {FILTER_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  className={`vehicle-filter__category-btn${isActive ? ' vehicle-filter__category-btn--active' : ''}`}
                  onClick={() => setActiveCategory(cat.key)}
                >
                  <span className="vehicle-filter__category-name">{cat.label}</span>
                  {isActive ? (
                    <ChevronRight size={16} className="vehicle-filter__category-chevron" />
                  ) : (
                    <ChevronDown size={16} className="vehicle-filter__category-chevron" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: filter options */}
          <div className="vehicle-filter__options">
            <div className="vehicle-filter__options-header">
              {FILTER_CATEGORIES.find((c) => c.key === activeCategory)?.label}
            </div>

            <div className="vehicle-filter__options-list">
              {activeOptions.length > 0 ? (
                activeOptions.map((option) => (
                  <div key={option.value} className="vehicle-filter__option-row">
                    <Checkbox
                      id={`vf-${activeCategory}-${option.value.replace(/\s+/g, '-')}`}
                      labelText={option.value}
                      checked={selectedFilters[activeCategory].includes(option.value)}
                      onChange={(_, { checked }) =>
                        handleCheckboxChange(activeCategory, option.value, checked)
                      }
                    />
                    <span className="vehicle-filter__option-count">({option.count})</span>
                  </div>
                ))
              ) : (
                <p className="vehicle-filter__no-options">No options available</p>
              )}
            </div>
          </div>

          {/* Clear All */}
          <div className="vehicle-filter__clear-col">
            <button
              className="vehicle-filter__clear-btn"
              onClick={handleClearAll}
              disabled={!hasActiveFilters}
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
