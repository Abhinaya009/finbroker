import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import SectionCard from '../common/SectionCard';
import { BarChart3 } from 'lucide-react';

/**
 * UserGrowthChart Component
 * Displays user growth trends over time
 */
const UserGrowthChart = ({ data }) => {
  return (
    <SectionCard
      title="Platform Growth Trends"
      icon={<BarChart3 size={24} />}
    >
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '16px', 
                border: 'none', 
                boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)',
                backgroundColor: '#ffffff'
              }}
              formatter={(value) => value.toLocaleString()}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="users" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            <Bar dataKey="services" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            <Bar dataKey="complaints" fill="#f59e0b" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
};

export default UserGrowthChart;
