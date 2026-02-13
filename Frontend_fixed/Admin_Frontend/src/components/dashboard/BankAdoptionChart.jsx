import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import SectionCard from '../common/SectionCard';
import { TrendingUp } from 'lucide-react';

/**
 * BankAdoptionChart Component
 * Displays adoption rates across banks
 */
const BankAdoptionChart = ({ data }) => {
  return (
    <SectionCard
      title="Bank Adoption Rates"
      icon={<TrendingUp size={24} />}
    >
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis type="number" stroke="#94a3b8" />
            <YAxis dataKey="bankName" type="category" stroke="#94a3b8" width={80} />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '16px', 
                border: 'none', 
                boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)',
                backgroundColor: '#ffffff'
              }}
              formatter={(value) => `${value}%`}
            />
            <Bar dataKey="adoptionRate" fill="#10b981" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
};

export default BankAdoptionChart;
