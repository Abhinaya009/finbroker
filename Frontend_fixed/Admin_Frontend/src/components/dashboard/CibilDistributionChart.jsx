import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import SectionCard from '../common/SectionCard';
import { PieChart as PieChartIcon } from 'lucide-react';

/**
 * CibilDistributionChart Component
 * Displays CIBIL score distribution across users
 */
const CibilDistributionChart = ({ data }) => {
  // Transform data for pie chart
  const chartData = data.map(item => ({
    name: `${item.range}`,
    value: item.count,
    percentage: item.percentage
  }));

  const colors = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <SectionCard
      title="CIBIL Score Distribution"
      icon={<PieChartIcon size={24} />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: 'none', 
                  boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)',
                  backgroundColor: '#ffffff'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {data.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div 
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: colors[idx] }}
                ></div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-semibold text-slate-900">{item.range}</p>
                    <p className="text-sm font-bold text-slate-600">{item.percentage}%</p>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${item.percentage}%`,
                        backgroundColor: colors[idx]
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{item.count.toLocaleString()} users</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
};

export default CibilDistributionChart;
