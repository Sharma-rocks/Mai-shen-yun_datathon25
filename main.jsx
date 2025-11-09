import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Package, DollarSign, Calendar, AlertCircle } from 'lucide-react';

// PLACEHOLDER: Replace these with your actual CSV data
// Expected format: Array of objects with columns matching your CSV structure
// Example: [{ source_page: 1, source_table: 'Sales', Group: 'All Day Menu', Count: 5415, Amount: '$39,433.25' }, ...]

const MAY_DATA = [{ source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 269, Amount: "$3,783.26" },
  { source_page: 1, source_table: 1, Group: "Open Food", Count: 2, Amount: "$4.52" },
  { source_page: 1, source_table: 1, Group: "All Day Menu", Count: 8464, Amount: "$61,296.15" }];
const JUNE_DATA = [{ source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 222, Amount: "$3,089.08" },
  { source_page: 1, source_table: 1, Group: "All Day Menu", Count: 5415, Amount: "$39,433.25" },
  { source_page: 1, source_table: 1, Group: "Open Food", Count: 1, Amount: "$5.00" }];
const JULY_DATA = [{ source_page: 1, source_table: 1, Group: "All Day Menu", Count: 5877, Amount: "$43,088.72" },
  { source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 213, Amount: "$2,994.75" },
  { source_page: 1, source_table: 1, Group: "Gift Card", Count: 1, Amount: "$5.99" },
  { source_page: 1, source_table: 1, Group: "Open Food", Count: 3, Amount: "$5.75" }];
const AUGUST_DATA = [{ source_page: 1, source_table: 1, Group: "Signature Drinks", Count: 566, Amount: "$2,408.42" },
  { source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 308, Amount: "$4,160.47" },
  { source_page: 1, source_table: 1, Group: "Gift Card", Count: 5, Amount: "$45.00" },
  { source_page: 1, source_table: 1, Group: "All Day Menu", Count: 7969, Amount: "$58,601.83" },
  { source_page: 1, source_table: 1, Group: "Open Food", Count: 1, Amount: "$1.50" }];
const SEPTEMBER_DATA = [{ source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 398, Amount: "$5,606.57" },
  { source_page: 1, source_table: 1, Group: "All Day Menu", Count: 8629, Amount: "$66,146.96" },
  { source_page: 1, source_table: 1, Group: "Signature Drinks", Count: 779, Amount: "$3,483.07" }];
const OCTOBER_DATA = [{ source_page: 1, source_table: 1, Group: "Tossed Rice Noodle", Count: 391, Amount: "$5,971.41" },
  { source_page: 1, source_table: 1, Group: "Tossed Ramen", Count: 460, Amount: "$6,591.08" },
  { source_page: 1, source_table: 1, Group: "Ramen", Count: 940, Amount: "$14,097.72" },
  { source_page: 1, source_table: 1, Group: "Fried Chicken", Count: 939, Amount: "$10,965.23" },
  { source_page: 1, source_table: 1, Group: "Fruit Tea", Count: 105, Amount: "$460.01" },
  { source_page: 1, source_table: 1, Group: "Fried Rice", Count: 492, Amount: "$6,911.21" },
  { source_page: 1, source_table: 1, Group: "Additonal", Count: 198, Amount: "$508.54" },
  { source_page: 1, source_table: 1, Group: "Appetizer", Count: 1241, Amount: "$7,416.47" },
  { source_page: 1, source_table: 1, Group: "Dessert", Count: 31, Amount: "$153.64" },
  { source_page: 1, source_table: 1, Group: "Lunch Special", Count: 366, Amount: "$5,149.01" },
  { source_page: 1, source_table: 1, Group: "Milk Tea", Count: 555, Amount: "$2,527.77" },
  { source_page: 1, source_table: 1, Group: "Special Offer", Count: 115, Amount: "$1,344.64" },
  { source_page: 1, source_table: 1, Group: "Wonton", Count: 213, Amount: "$2,406.52" },
  { source_page: 1, source_table: 1, Group: "Drink", Count: 2996, Amount: "$1,820.99" },
  { source_page: 1, source_table: 1, Group: "Open Food", Count: 2, Amount: "$9.31" },
  { source_page: 1, source_table: 1, Group: "Bingsu", Count: 12, Amount: "$60.52" },
  { source_page: 2, source_table: 1, Group: "Combo Items", Count: 0, Amount: "$0.00" },
  { source_page: 2, source_table: 1, Group: "Jas-Lemonade", Count: 104, Amount: "$461.33" },
  { source_page: 2, source_table: 1, Group: "Rice Noodle", Count: 410, Amount: "$6,167.13" },
  { source_page: 2, source_table: 1, Group: "Mai Dessert", Count: 33, Amount: "$184.81" }];

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

const InventoryDashboard = () => {
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [viewMode, setViewMode] = useState('overview'); // overview, trends, details

  // Combine all monthly data with month labels
  const allMonthsData = useMemo(() => {
    return [
      { month: 'May', data: MAY_DATA },
      { month: 'June', data: JUNE_DATA },
      { month: 'July', data: JULY_DATA },
      { month: 'August', data: AUGUST_DATA },
      { month: 'September', data: SEPTEMBER_DATA },
      { month: 'October', data: OCTOBER_DATA }
    ];
  }, []);

  // Process data for visualizations
  const processedData = useMemo(() => {
    const monthlyTotals = allMonthsData.map(({ month, data }) => {
      const total = data.reduce((sum, item) => {
        const amount = parseFloat(item.Amount?.replace(/[$,]/g, '') || 0);
        return sum + amount;
      }, 0);
      const count = data.reduce((sum, item) => sum + (parseInt(item.Count) || 0), 0);
      
      return {
        month,
        revenue: total,
        items: count,
        avgPerItem: count > 0 ? total / count : 0
      };
    });

    // Group data by category (Group column)
    const categoryData = {};
    allMonthsData.forEach(({ month, data }) => {
      data.forEach(item => {
        const group = item.Group || 'Unknown';
        if (!categoryData[group]) {
          categoryData[group] = { name: group, total: 0, count: 0 };
        }
        const amount = parseFloat(item.Amount?.replace(/[$,]/g, '') || 0);
        categoryData[group].total += amount;
        categoryData[group].count += parseInt(item.Count) || 0;
      });
    });

    return {
      monthlyTotals,
      categoryBreakdown: Object.values(categoryData).sort((a, b) => b.total - a.total)
    };
  }, [allMonthsData]);

  const totalRevenue = processedData.monthlyTotals.reduce((sum, m) => sum + m.revenue, 0);
  const totalItems = processedData.monthlyTotals.reduce((sum, m) => sum + m.items, 0);
  const avgMonthlyRevenue = totalRevenue / processedData.monthlyTotals.length;

  // Calculate trend (comparing last 3 months to first 3 months)
  const firstHalf = processedData.monthlyTotals.slice(0, 3).reduce((sum, m) => sum + m.revenue, 0) / 3;
  const secondHalf = processedData.monthlyTotals.slice(3, 6).reduce((sum, m) => sum + m.revenue, 0) / 3;
  const trendPercentage = ((secondHalf - firstHalf) / firstHalf * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Mai Shan Yun Inventory Intelligence
          </h1>
          <p className="text-slate-600">
            Transform raw restaurant data into actionable inventory insights
          </p>
        </div>

        {/* Data Status Alert */}
        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-6 rounded-r">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-amber-600 mr-3 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-800">Data Placeholders Active</h3>
              <p className="text-sm text-amber-700 mt-1">
                Replace the placeholder arrays (MAY_DATA, JUNE_DATA, etc.) with your actual CSV data.
                Expected format: Array of objects with properties: source_page, source_table, Group, Count, Amount
              </p>
            </div>
          </div>
        </div>

        {/* View Mode Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setViewMode('overview')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'overview'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setViewMode('trends')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'trends'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            Trends
          </button>
          <button
            onClick={() => setViewMode('details')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'details'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            Details
          </button>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 text-sm font-medium">Total Revenue</span>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800">
              ${totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </div>
            <div className="text-sm text-slate-500 mt-1">6-month period</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 text-sm font-medium">Total Items Sold</span>
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800">
              {totalItems.toLocaleString()}
            </div>
            <div className="text-sm text-slate-500 mt-1">Across all categories</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 text-sm font-medium">Avg Monthly Revenue</span>
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800">
              ${avgMonthlyRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </div>
            <div className="text-sm text-slate-500 mt-1">Per month</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 text-sm font-medium">Revenue Trend</span>
              {parseFloat(trendPercentage) >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
            </div>
            <div className={`text-3xl font-bold ${
              parseFloat(trendPercentage) >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {trendPercentage > 0 ? '+' : ''}{trendPercentage}%
            </div>
            <div className="text-sm text-slate-500 mt-1">Last 3 vs first 3 months</div>
          </div>
        </div>

        {/* Overview View */}
        {viewMode === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monthly Revenue Chart */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Monthly Sales Revenue</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={processedData.monthlyTotals}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                    formatter={(value) => `$${value.toLocaleString()}`}
                  />
                  <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Category Breakdown */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Top 6 Categories by Sales</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={processedData.categoryBreakdown.slice(0, 6)}
                    dataKey="total"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={(entry) => `${entry.name}: ${entry.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                  >
                    {processedData.categoryBreakdown.slice(0, 6).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value.toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
              <p className="text-sm text-slate-500 mt-2 text-center">
                Showing top 6 of {processedData.categoryBreakdown.length} categories
              </p>
            </div>
          </div>
        )}

        {/* Trends View */}
        {viewMode === 'trends' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Revenue & Volume Trends</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={processedData.monthlyTotals}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis yAxisId="left" stroke="#64748b" />
                  <YAxis yAxisId="right" orientation="right" stroke="#64748b" />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name="Revenue ($)" />
                  <Line yAxisId="right" type="monotone" dataKey="items" stroke="#10b981" strokeWidth={2} name="Items Sold" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Average Price Per Item</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={processedData.monthlyTotals}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                    formatter={(value) => `$${value.toFixed(2)}`}
                  />
                  <Bar dataKey="avgPerItem" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Details View */}
        {viewMode === 'details' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Category Performance Details</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-slate-600 font-medium">Category</th>
                    <th className="text-right py-3 px-4 text-slate-600 font-medium">Total Revenue</th>
                    <th className="text-right py-3 px-4 text-slate-600 font-medium">Items Sold</th>
                    <th className="text-right py-3 px-4 text-slate-600 font-medium">Avg Price</th>
                  </tr>
                </thead>
                <tbody>
                  {processedData.categoryBreakdown.map((category, index) => (
                    <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4 font-medium text-slate-800">{category.name}</td>
                      <td className="py-3 px-4 text-right text-slate-700">
                        ${category.total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-700">
                        {category.count.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-700">
                        ${(category.total / category.count).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Next Steps Section */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-6 rounded-r">
          <h3 className="font-semibold text-blue-900 mb-2">Next Steps for Your Dashboard</h3>
          <ol className="list-decimal list-inside space-y-2 text-blue-800">
            <li>Load your CSV data into the placeholder arrays (MAY_DATA, JUNE_DATA, etc.)</li>
            <li>Add shipment data tracking to monitor incoming inventory</li>
            <li>Integrate ingredient usage data to predict reorder points</li>
            <li>Build predictive models for seasonal trends and demand forecasting</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default InventoryDashboard;