import React from 'react';
import { TrendingUp } from 'lucide-react';
import type { SalesChartData } from '../types';

interface SalesChartProps {
  data: SalesChartData[];
}

export function SalesChart({ data }: SalesChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Sprzedaż w czasie</h3>
            <p className="text-gray-500 text-sm">Przychód i liczba zamówień</p>
          </div>
        </div>
        <div className="h-64 flex items-center justify-center text-gray-500 text-sm bg-gray-50 rounded-lg">
          Brak danych do wyświetlenia
        </div>
      </div>
    );
  }

  const maxRevenue = Math.max(...data.map(d => d.revenue));
  const maxOrders = Math.max(...data.map(d => d.orders));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Sprzedaż w czasie</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Przychód i liczba zamówień</p>
        </div>
        <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-medium">+12.5%</span>
        </div>
      </div>

      <div className="relative h-64">
        <div className={`absolute inset-0 flex items-end justify-between ${data.length > 15 ? 'space-x-0' : 'space-x-1'}`}>
          {data.map((item, index) => {
            const revenueHeight = Math.max((item.revenue / maxRevenue) * 200, 8);
            const ordersHeight = Math.max((item.orders / maxOrders) * 200, 4);
            const minWidth = data.length > 20 ? '4px' : data.length > 15 ? '8px' : 'auto';

            return (
              <div key={index} className="flex-1 flex flex-col items-center group" style={{ minWidth }}>
                <div className={`relative w-full flex ${data.length > 15 ? 'space-x-0' : 'space-x-0.5'} items-end h-48`}>
                  <div 
                    className="bg-blue-500 rounded-t-sm flex-1 transition-all duration-300 hover:bg-blue-600 group-hover:scale-105 min-h-[8px]"
                    style={{ height: `${Math.min(revenueHeight, 192)}px` }}
                    title={`Przychód: ${item.revenue.toLocaleString('pl-PL')} zł`}
                  ></div>
                  <div 
                    className="bg-green-500 rounded-t-sm flex-1 transition-all duration-300 hover:bg-green-600 group-hover:scale-105 min-h-[4px]"
                    style={{ height: `${Math.min(ordersHeight, 192)}px` }}
                    title={`Zamówienia: ${item.orders}`}
                  ></div>
                </div>
                {data.length <= 15 && (
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center whitespace-nowrap">
                    {new Date(item.date).toLocaleDateString('pl-PL', { 
                      day: '2-digit',
                      month: '2-digit' 
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        {/* Date labels for dense data */}
        {data.length > 15 && (
          <div className="absolute -bottom-6 left-0 w-full flex justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{new Date(data[0].date).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' })}</span>
            <span>{new Date(data[Math.floor(data.length / 2)].date).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' })}</span>
            <span>{new Date(data[data.length - 1].date).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' })}</span>
          </div>
        )}
      </div>

      <div className="flex justify-center mt-4 space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-sm text-gray-600 dark:text-gray-300">Przychód</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-600 dark:text-gray-300">Zamówienia</span>
        </div>
      </div>
    </div>
  );
}