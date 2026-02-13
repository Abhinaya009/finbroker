/**
 * AnalyticsCharts - Component containing all chart visualizations
 * Uses Recharts for line, bar, and pie charts
 * Fallback to simple visuals if Recharts not available
 */

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const AnalyticsCharts = ({ leadsConversionData, revenueData, topProducts }) => {
  // Custom tooltip for line chart
  const LineChartTooltip = (props) => {
    const { active, payload } = props;
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
          <p className="text-sm font-semibold text-slate-700">{payload[0].payload.month}</p>
          <p className="text-xs text-blue-600">
            Leads: {payload[0].payload.leads.toLocaleString()}
          </p>
          <p className="text-xs text-green-600">
            Conversions: {payload[0].payload.conversions.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for bar chart
  const BarChartTooltip = (props) => {
    const { active, payload } = props;
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
          <p className="text-sm font-semibold text-slate-700">{payload[0].payload.product}</p>
          <p className="text-xs text-indigo-600">
            Revenue: ₹{(payload[0].payload.revenue / 100000).toFixed(1)}L
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for pie chart
  const PieChartTooltip = (props) => {
    const { active, payload } = props;
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
          <p className="text-sm font-semibold text-slate-700">{payload[0].name}</p>
          <p className="text-xs text-slate-600">{payload[0].value}% of revenue</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Line Chart - Leads & Conversions Over Time */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Leads & Conversions Over Time</h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={leadsConversionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '12px' }} />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip content={<LineChartTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
              formatter={(value) => (
                <span className="text-sm font-semibold text-slate-700">
                  {value === 'leads' ? 'Total Leads' : 'Conversions'}
                </span>
              )}
            />
            <Line
              type="monotone"
              dataKey="leads"
              stroke="#3b82f6"
              strokeWidth={2.5}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
              name="leads"
            />
            <Line
              type="monotone"
              dataKey="conversions"
              stroke="#10b981"
              strokeWidth={2.5}
              dot={{ fill: '#10b981', r: 4 }}
              activeDot={{ r: 6 }}
              name="conversions"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart - Revenue per Product */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Revenue by Product</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="product"
              stroke="#64748b"
              style={{ fontSize: '12px' }}
              angle={-15}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip content={<BarChartTooltip />} />
            <Bar dataKey="revenue" fill="#6366f1" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart - Top Performing Products */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Revenue Distribution by Service</h3>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={topProducts}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} - ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {topProducts.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<PieChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend for Pie Chart */}
          <div className="flex flex-col gap-3">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center gap-2">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: product.color }}
                />
                <span className="text-xs font-medium text-slate-700">
                  {product.name} ({product.value}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
