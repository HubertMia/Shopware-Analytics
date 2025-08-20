export interface KPIData {
  revenue: number;
  revenueChange: number;
  orders: number;
  ordersChange: number;
  conversion: number;
  conversionChange: number;
  avgOrderValue: number;
  avgOrderValueChange: number;
}

export interface SalesChartData {
  date: string;
  revenue: number;
  orders: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  revenue: number;
  quantity: number;
  avgRating: number;
  stock: number;
}

export interface AbandonedCartData {
  totalCarts: number;
  totalValue: number;
  reasons: {
    reason: string;
    percentage: number;
    color: string;
  }[];
}

export interface DashboardData {
  kpis: KPIData;
  salesChart: SalesChartData[];
  topProducts: Product[];
  abandonedCarts: AbandonedCartData;
}

export type DateRange = '7d' | '30d' | '90d';

export interface LineChartData {
  date: string; // ISO string
  value: number;
  label?: string;
}

export interface Filters {
  country: string;
  status: string;
  category: string;
}