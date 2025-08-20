import { useState, useMemo } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface LineChartData {
  date: string; // ISO string
  value: number;
  label?: string;
}

interface LineChartProps {
  data: LineChartData[];
  title: string;
  subtitle?: string;
  color?: string; // hex color
  showGrid?: boolean;
  showDots?: boolean;
  height?: number; // w pikselach
}

export function LineChart({ 
  data, 
  title, 
  subtitle, 
  color = '#3b82f6', 
  showGrid = true, 
  showDots = true, 
  height = 300 
}: LineChartProps) {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const { points, minValue, maxValue, pathD, trend } = useMemo(() => {
    if (!data || data.length === 0) {
      return { points: [], minValue: 0, maxValue: 0, pathD: '', trend: 0 };
    }

    const sortedData = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const values = sortedData.map(d => d.value);
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const range = maxVal - minVal || 1;

    const chartWidth = 100; // percentage
    const chartHeight = 80; // percentage
    const padding = 10; // percentage

    const calculatedPoints = sortedData.map((item, index) => {
      const x = padding + (index / (sortedData.length - 1)) * (chartWidth - 2 * padding);
      const y = padding + (1 - (item.value - minVal) / range) * (chartHeight - 2 * padding);
      return { x, y, ...item };
    });

    // Create smooth curve path
    let path = '';
    if (calculatedPoints.length > 0) {
      path = `M ${calculatedPoints[0].x} ${calculatedPoints[0].y}`;
      
      for (let i = 1; i < calculatedPoints.length; i++) {
        const prev = calculatedPoints[i - 1];
        const curr = calculatedPoints[i];
        
        if (calculatedPoints.length === 2) {
          path += ` L ${curr.x} ${curr.y}`;
        } else {
          const cp1x = prev.x + (curr.x - prev.x) * 0.5;
          const cp1y = prev.y;
          const cp2x = curr.x - (curr.x - prev.x) * 0.5;
          const cp2y = curr.y;
          
          if (i === 1) {
            path += ` Q ${cp1x} ${cp1y} ${curr.x} ${curr.y}`;
          } else {
            path += ` S ${cp2x} ${cp2y} ${curr.x} ${curr.y}`;
          }
        }
      }
    }

    // Calculate trend
    const firstValue = values[0];
    const lastValue = values[values.length - 1];
    const trendPercentage = firstValue ? ((lastValue - firstValue) / firstValue) * 100 : 0;

    return {
      points: calculatedPoints,
      minValue: minVal,
      maxValue: maxVal,
      pathD: path,
      trend: trendPercentage
    };
  }, [data]);

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100" style={{ height }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            {subtitle && <p className="text-gray-500 text-sm">{subtitle}</p>}
          </div>
        </div>
        <div className="h-full flex items-center justify-center text-gray-500 text-sm bg-gray-50 rounded-lg">
          Brak danych do wyświetlenia
        </div>
      </div>
    );
  }

  const formatValue = (value: number) => {
    return new Intl.NumberFormat('pl-PL').format(Math.round(value));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      day: '2-digit',
      month: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100" style={{ height }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {subtitle && <p className="text-gray-500 text-sm">{subtitle}</p>}
        </div>
        <div className={`flex items-center space-x-2 ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {trend >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="text-sm font-medium">
            {trend >= 0 ? '+' : ''}{trend.toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="relative" style={{ height: height - 120 }}>
        <svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 100 100" 
          preserveAspectRatio="none"
          className="overflow-visible"
        >
          {/* Grid lines */}
          {showGrid && (
            <g className="opacity-20">
              {/* Horizontal grid lines */}
              {[0, 25, 50, 75, 100].map(y => (
                <line
                  key={`h-${y}`}
                  x1="10"
                  y1={y}
                  x2="90"
                  y2={y}
                  stroke="#6b7280"
                  strokeWidth="0.5"
                />
              ))}
              {/* Vertical grid lines */}
              {points.map((_, index) => {
                if (index % Math.ceil(points.length / 5) === 0) {
                  const point = points[index];
                  return (
                    <line
                      key={`v-${index}`}
                      x1={point.x}
                      y1="10"
                      x2={point.x}
                      y2="90"
                      stroke="#6b7280"
                      strokeWidth="0.5"
                    />
                  );
                }
                return null;
              })}
            </g>
          )}

          {/* Gradient definition */}
          <defs>
            <linearGradient id={`gradient-${title}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Area fill */}
          <path
            d={`${pathD} L ${points[points.length - 1]?.x || 0} 90 L ${points[0]?.x || 0} 90 Z`}
            fill={`url(#gradient-${title})`}
            className="animate-pulse"
            style={{
              animation: 'fadeIn 1s ease-out'
            }}
          />

          {/* Line */}
          <path
            d={pathD}
            fill="none"
            stroke={color}
            strokeWidth="2"
            className="drop-shadow-sm"
            style={{
              animation: 'drawLine 1.5s ease-out'
            }}
          />

          {/* Data points */}
          {showDots && points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r={hoveredPoint === index ? "1.5" : "1"}
              fill={color}
              stroke="white"
              strokeWidth="1"
              className="cursor-pointer transition-all duration-200 hover:scale-150"
              onMouseEnter={() => setHoveredPoint(index)}
              onMouseLeave={() => setHoveredPoint(null)}
              style={{
                filter: hoveredPoint === index ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' : 'none'
              }}
            />
          ))}
        </svg>

        {/* Tooltip */}
        {hoveredPoint !== null && (
          <div 
            className="absolute bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg pointer-events-none z-10 whitespace-nowrap"
            style={{
              left: `${points[hoveredPoint].x}%`,
              top: `${points[hoveredPoint].y}%`,
              transform: 'translate(-50%, -120%)'
            }}
          >
            <div className="font-medium">{formatValue(points[hoveredPoint].value)}</div>
            <div className="text-gray-300">{formatDate(points[hoveredPoint].date)}</div>
          </div>
        )}

        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 -ml-12">
          <span>{formatValue(maxValue)}</span>
          <span>{formatValue((maxValue + minValue) / 2)}</span>
          <span>{formatValue(minValue)}</span>
        </div>

        {/* X-axis labels */}
        <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-gray-500 -mb-6">
          {points.filter((_, index) => index % Math.ceil(points.length / 4) === 0).map((point, index) => (
            <span key={index} className="transform -translate-x-1/2" style={{ left: `${point.x}%` }}>
              {formatDate(point.date)}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
