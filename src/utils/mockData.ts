import type { DashboardData, DateRange, Filters, SalesChartData, Product, AbandonedCartData, KPIData } from '../types';

export function generateMockData(dateRange: DateRange, filters: Filters): DashboardData {
  const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90;
  
  // Generate base multiplier based on filters
  const countryMultiplier = filters.country === 'all' ? 1 : 0.7;
  const statusMultiplier = filters.status === 'all' ? 1 : 0.8;
  const categoryMultiplier = filters.category === 'all' ? 1 : 0.6;
  
  const baseMultiplier = countryMultiplier * statusMultiplier * categoryMultiplier;

  // Generate KPIs
  const baseRevenue = 125000 * baseMultiplier;
  const baseOrders = 1250 * baseMultiplier;
  const baseConversion = 3.2;
  
  const kpis: KPIData = {
    revenue: Math.round(baseRevenue * (days / 30)),
    revenueChange: Math.random() * 20 - 5,
    orders: Math.round(baseOrders * (days / 30)),
    ordersChange: Math.random() * 15 - 2,
    conversion: baseConversion + (Math.random() * 2 - 1),
    conversionChange: Math.random() * 1.5 - 0.5,
    avgOrderValue: Math.round(baseRevenue / baseOrders),
    avgOrderValueChange: Math.random() * 10 - 3
  };

  // Generate sales chart data with appropriate grouping
  const salesChart: SalesChartData[] = [];
  const today = new Date();
  
  // Determine grouping based on date range
  const groupSize = days <= 7 ? 1 : days <= 30 ? 2 : 7; // 1 day, 2 days, or 1 week
  const dataPoints = Math.ceil(days / groupSize);
  
  for (let i = 0; i < dataPoints; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - (dataPoints - 1 - i) * groupSize);
    
    // Aggregate data for the group period
    const groupRevenue = Math.round((baseRevenue / dataPoints) * (0.8 + Math.random() * 0.4) * groupSize);
    const groupOrders = Math.round((baseOrders / dataPoints) * (0.8 + Math.random() * 0.4) * groupSize);
    
    salesChart.push({
      date: date.toISOString(),
      revenue: groupRevenue,
      orders: groupOrders
    });
  }

  // Generate top products
  const productNames = [
    'iPhone 15 Pro Max',
    'Samsung Galaxy S24',
    'MacBook Pro M3',
    'PlayStation 5',
    'AirPods Pro 3',
    'Dell XPS 13',
    'Nintendo Switch OLED',
    'iPad Air M2',
    'Sony WH-1000XM5',
    'Surface Laptop Studio'
  ];

  const categories = ['Elektronika', 'Smartfony', 'Laptopy', 'Gaming', 'Audio', 'Tablety'];

  const topProducts: Product[] = productNames.map((name, index) => ({
    id: `PROD${String(index + 1).padStart(3, '0')}`,
    name,
    category: categories[Math.floor(Math.random() * categories.length)],
    revenue: Math.round((15000 - index * 1200) * baseMultiplier),
    quantity: Math.round((150 - index * 12) * baseMultiplier),
    avgRating: 3.5 + Math.random() * 1.5,
    stock: Math.floor(Math.random() * 200) + 10
  }));

  // Generate abandoned carts data
  const abandonedCarts: AbandonedCartData = {
    totalCarts: Math.round(350 * baseMultiplier),
    totalValue: Math.round(87500 * baseMultiplier),
    reasons: [
      { reason: 'Wysokie koszty dostawy', percentage: 35, color: '#ef4444' },
      { reason: 'Długi proces płatności', percentage: 22, color: '#f97316' },
      { reason: 'Brak zaufanej metody płatności', percentage: 18, color: '#eab308' },
      { reason: 'Nieoczekiwane koszty', percentage: 15, color: '#6366f1' },
      { reason: 'Problemy techniczne', percentage: 10, color: '#8b5cf6' }
    ]
  };

  return {
    kpis,
    salesChart,
    topProducts,
    abandonedCarts
  };
}