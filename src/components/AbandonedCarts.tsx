import React from 'react';
import { ShoppingCart, AlertCircle } from 'lucide-react';
import type { AbandonedCartData } from '../types';

interface AbandonedCartsProps {
  data: AbandonedCartData;
}

export function AbandonedCarts({ data }: AbandonedCartsProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Porzucone koszyki</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Analiza przyczyn rezygnacji</p>
        </div>
        <div className="flex items-center space-x-2 text-orange-600 dark:text-orange-400">
          <AlertCircle className="w-4 h-4" />
          <span className="text-sm font-medium">{data.totalCarts} koszyków</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <ShoppingCart className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Liczba koszyków</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{data.totalCarts}</p>
        </div>
        <div className="bg-red-50 dark:bg-red-900/30 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400" />
            <span className="text-sm font-medium text-red-600 dark:text-red-400">Stracona wartość</span>
          </div>
          <p className="text-2xl font-bold text-red-700 dark:text-red-400">
            {data.totalValue.toLocaleString('pl-PL')} zł
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Główne przyczyny rezygnacji:</h4>
        {data.reasons.map((reason, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: reason.color }}
              ></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">{reason.reason}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-900 dark:text-white">{reason.percentage}%</span>
              <div className="w-20 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-300"
                  style={{ 
                    width: `${reason.percentage}%`,
                    backgroundColor: reason.color 
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
        <p className="text-sm text-blue-700 dark:text-blue-400">
          💡 <strong>Sugestia:</strong> Wprowadź reminder emailowy i kod rabatowy 5% 
          dla koszyków porzuconych po 2h od ostatniej aktywności.
        </p>
      </div>
    </div>
  );
}