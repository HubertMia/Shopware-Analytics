import React from 'react';
import { Calendar, Filter, Globe, Package } from 'lucide-react';
import type { DateRange, Filters } from '../types';

interface FilterPanelProps {
  dateRange: DateRange;
  filters: Filters;
  onDateRangeChange: (range: DateRange) => void;
  onFiltersChange: (filters: Filters) => void;
}

export function FilterPanel({ dateRange, filters, onDateRangeChange, onFiltersChange }: FilterPanelProps) {
  const dateRangeOptions = [
    { value: '7d', label: 'Ostatnie 7 dni' },
    { value: '30d', label: 'Ostatnie 30 dni' },
    { value: '90d', label: 'Ostatnie 90 dni' }
  ] as const;

  const countries = [
    { value: 'all', label: 'Wszystkie kraje' },
    { value: 'PL', label: 'Polska' },
    { value: 'DE', label: 'Niemcy' },
    { value: 'UK', label: 'Wielka Brytania' },
    { value: 'FR', label: 'Francja' }
  ];

  const statuses = [
    { value: 'all', label: 'Wszystkie statusy' },
    { value: 'completed', label: 'Zakończone' },
    { value: 'processing', label: 'W realizacji' },
    { value: 'cancelled', label: 'Anulowane' }
  ];

  const categories = [
    { value: 'all', label: 'Wszystkie kategorie' },
    { value: 'electronics', label: 'Elektronika' },
    { value: 'clothing', label: 'Odzież' },
    { value: 'home', label: 'Dom i ogród' },
    { value: 'books', label: 'Książki' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-8 transition-colors duration-200">
      <div className="flex items-center space-x-2 mb-4">
        <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Filtry i okres</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Date Range */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Calendar className="w-4 h-4" />
            <span>Okres czasu</span>
          </label>
          <select
            value={dateRange}
            onChange={(e) => onDateRangeChange(e.target.value as DateRange)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            {dateRangeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Country Filter */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Globe className="w-4 h-4" />
            <span>Kraj</span>
          </label>
          <select
            value={filters.country}
            onChange={(e) => onFiltersChange({ ...filters, country: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            {countries.map(country => (
              <option key={country.value} value={country.value}>
                {country.label}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Package className="w-4 h-4" />
            <span>Status zamówienia</span>
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFiltersChange({ ...filters, status: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            {statuses.map(status => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Filter className="w-4 h-4" />
            <span>Kategoria</span>
          </label>
          <select
            value={filters.category}
            onChange={(e) => onFiltersChange({ ...filters, category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            {categories.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}