import React from 'react';
import { TrendingUp, TrendingDown, Euro, ShoppingCart, Target, CreditCard } from 'lucide-react';
import type { KPIData } from '../types';

interface KPICardsProps {
  data: KPIData;
}

export function KPICards({ data }: KPICardsProps) {
  const cards = [
    {
      title: 'Przychód',
      value: `${data.revenue.toLocaleString('pl-PL')} zł`,
      change: data.revenueChange,
      icon: Euro,
      color: 'bg-blue-500'
    },
    {
      title: 'Zamówienia',
      value: data.orders.toLocaleString('pl-PL'),
      change: data.ordersChange,
      icon: ShoppingCart,
      color: 'bg-green-500'
    },
    {
      title: 'Konwersja',
      value: `${data.conversion.toFixed(1)}%`,
      change: data.conversionChange,
      icon: Target,
      color: 'bg-purple-500'
    },
    {
      title: 'Średnia wartość',
      value: `${data.avgOrderValue.toLocaleString('pl-PL')} zł`,
      change: data.avgOrderValueChange,
      icon: CreditCard,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const isPositive = card.change >= 0;
        const TrendIcon = isPositive ? TrendingUp : TrendingDown;

        return (
          <div 
            key={index} 
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-300">{card.title}</h3>
              </div>
              <span className={`text-sm font-medium ${
                card.change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {card.change >= 0 ? '+' : ''}{card.change.toFixed(1)}%
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {card.value}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">w wybranym okresie</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}