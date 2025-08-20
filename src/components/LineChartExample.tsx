import { LineChart } from './LineChart';
import type { LineChartData } from '../types';

// Example usage of LineChart component
export function LineChartExample() {
  // Sample data for revenue over time
  const revenueData: LineChartData[] = [
    { date: '2024-01-01', value: 12500, label: 'Styczeń' },
    { date: '2024-01-02', value: 13200, label: 'Luty' },
    { date: '2024-01-03', value: 11800, label: 'Marzec' },
    { date: '2024-01-04', value: 14500, label: 'Kwiecień' },
    { date: '2024-01-05', value: 16200, label: 'Maj' },
    { date: '2024-01-06', value: 15800, label: 'Czerwiec' },
    { date: '2024-01-07', value: 17500, label: 'Lipiec' },
    { date: '2024-01-08', value: 18200, label: 'Sierpień' },
    { date: '2024-01-09', value: 16900, label: 'Wrzesień' },
    { date: '2024-01-10', value: 19500, label: 'Październik' },
    { date: '2024-01-11', value: 21200, label: 'Listopad' },
    { date: '2024-01-12', value: 23800, label: 'Grudzień' }
  ];

  // Sample data for user activity
  const userActivityData: LineChartData[] = [
    { date: '2024-01-01', value: 1250 },
    { date: '2024-01-02', value: 1320 },
    { date: '2024-01-03', value: 1180 },
    { date: '2024-01-04', value: 1450 },
    { date: '2024-01-05', value: 1620 },
    { date: '2024-01-06', value: 1580 },
    { date: '2024-01-07', value: 1750 }
  ];

  return (
    <div className="space-y-8">
      {/* Revenue Line Chart */}
      <LineChart
        data={revenueData}
        title="Przychód miesięczny"
        subtitle="Wartość sprzedaży w PLN"
        color="#3b82f6"
        showGrid={true}
        showDots={true}
        height={350}
      />

      {/* User Activity Chart */}
      <LineChart
        data={userActivityData}
        title="Aktywność użytkowników"
        subtitle="Liczba aktywnych użytkowników dziennie"
        color="#10b981"
        showGrid={true}
        showDots={true}
        height={300}
      />

      {/* Conversion Rate Chart */}
      <LineChart
        data={[
          { date: '2024-01-01', value: 2.1 },
          { date: '2024-01-02', value: 2.3 },
          { date: '2024-01-03', value: 1.9 },
          { date: '2024-01-04', value: 2.7 },
          { date: '2024-01-05', value: 3.1 },
          { date: '2024-01-06', value: 2.8 },
          { date: '2024-01-07', value: 3.4 }
        ]}
        title="Współczynnik konwersji"
        subtitle="Procent konwersji odwiedzin na zakupy"
        color="#8b5cf6"
        showGrid={false}
        showDots={true}
        height={280}
      />
    </div>
  );
}
