import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { KPICards } from './components/KPICards';
import { SalesChart } from './components/SalesChart';
import { ProductsTable } from './components/ProductsTable';
import { AbandonedCarts } from './components/AbandonedCarts';
import { FilterPanel } from './components/FilterPanel';
import { AIAssistant } from './components/AIAssistant';
import { ThemeProvider } from './contexts/ThemeContext';
import { generateMockData } from './utils/mockData';
import type { DashboardData, DateRange, Filters } from './types';

function App() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const [filters, setFilters] = useState<Filters>({
    country: 'all',
    status: 'all',
    category: 'all'
  });
  const [loading, setLoading] = useState(true);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockData = generateMockData(dateRange, filters);
      setData(mockData);
      setLoading(false);
    };

    fetchData();
  }, [dateRange, filters]);

  const handleDateRangeChange = (newRange: DateRange) => {
    setDateRange(newRange);
  };

  const handleFiltersChange = (newFilters: Filters) => {
    setFilters(newFilters);
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 font-medium">Ładowanie danych analitycznych...</p>
        </div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <Header />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Dashboard Analytics
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Przegląd kluczowych wskaźników sprzedażowych z ostatnich {dateRange === '7d' ? '7 dni' : dateRange === '30d' ? '30 dni' : '90 dni'}
            </p>
          </div>

          <FilterPanel 
            dateRange={dateRange}
            filters={filters}
            onDateRangeChange={handleDateRangeChange}
            onFiltersChange={handleFiltersChange}
          />

          <div className="space-y-8">
            <KPICards data={data.kpis} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <SalesChart data={data.salesChart} />
              <AbandonedCarts data={data.abandonedCarts} />
            </div>

            <ProductsTable products={data.topProducts} />
          </div>
        </main>

        <AIAssistant 
          data={data}
          isOpen={isAssistantOpen}
          onToggle={() => setIsAssistantOpen(!isAssistantOpen)}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;