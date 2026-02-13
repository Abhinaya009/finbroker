import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import SectionCard from '../common/SectionCard';
import { LayoutGrid } from 'lucide-react';

/**
 * EcosystemMixChart Component
 * Displays service distribution across the platform
 */
const EcosystemMixChart = ({ data }) => {
  return (
    <SectionCard
      title="Ecosystem Mix"
      icon={<LayoutGrid size={24} />}
    >
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={100}
              outerRadius={130}
              paddingAngle={10}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                borderRadius: '16px', 
                border: 'none', 
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                backgroundColor: '#ffffff'
              }} 
            />
            <Legend iconType="circle" wrapperStyle={{ paddingTop: '30px', fontWeight: 'bold' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
};

export default EcosystemMixChart;
