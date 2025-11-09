

// import React, { useState, useMemo } from 'react';
// import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
// import { TrendingUp, TrendingDown, Package, DollarSign, Calendar, AlertCircle } from 'lucide-react';

// const MAY_DATA = [{ source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 269, Amount: "$3,783.26" },
//   { source_page: 1, source_table: 1, Group: "Open Food", Count: 2, Amount: "$4.52" },
//   { source_page: 1, source_table: 1, Group: "All Day Menu", Count: 8464, Amount: "$61,296.15" }];
// const JUNE_DATA = [{ source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 222, Amount: "$3,089.08" },
//   { source_page: 1, source_table: 1, Group: "All Day Menu", Count: 5415, Amount: "$39,433.25" },
//   { source_page: 1, source_table: 1, Group: "Open Food", Count: 1, Amount: "$5.00" }];
// const JULY_DATA = [{ source_page: 1, source_table: 1, Group: "All Day Menu", Count: 5877, Amount: "$43,088.72" },
//   { source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 213, Amount: "$2,994.75" },
//   { source_page: 1, source_table: 1, Group: "Gift Card", Count: 1, Amount: "$5.99" },
//   { source_page: 1, source_table: 1, Group: "Open Food", Count: 3, Amount: "$5.75" }];
// const AUGUST_DATA = [{ source_page: 1, source_table: 1, Group: "Signature Drinks", Count: 566, Amount: "$2,408.42" },
//   { source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 308, Amount: "$4,160.47" },
//   { source_page: 1, source_table: 1, Group: "Gift Card", Count: 5, Amount: "$45.00" },
//   { source_page: 1, source_table: 1, Group: "All Day Menu", Count: 7969, Amount: "$58,601.83" },
//   { source_page: 1, source_table: 1, Group: "Open Food", Count: 1, Amount: "$1.50" }];
// const SEPTEMBER_DATA = [{ source_page: 1, source_table: 1, Group: "Lunch Menu", Count: 398, Amount: "$5,606.57" },
//   { source_page: 1, source_table: 1, Group: "All Day Menu", Count: 8629, Amount: "$66,146.96" },
//   { source_page: 1, source_table: 1, Group: "Signature Drinks", Count: 779, Amount: "$3,483.07" }];
// const OCTOBER_DATA = [{ source_page: 1, source_table: 1, Group: "Tossed Rice Noodle", Count: 391, Amount: "$5,971.41" },
//   { source_page: 1, source_table: 1, Group: "Tossed Ramen", Count: 460, Amount: "$6,591.08" },
//   { source_page: 1, source_table: 1, Group: "Ramen", Count: 940, Amount: "$14,097.72" },
//   { source_page: 1, source_table: 1, Group: "Fried Chicken", Count: 939, Amount: "$10,965.23" },
//   { source_page: 1, source_table: 1, Group: "Fruit Tea", Count: 105, Amount: "$460.01" },
//   { source_page: 1, source_table: 1, Group: "Fried Rice", Count: 492, Amount: "$6,911.21" },
//   { source_page: 1, source_table: 1, Group: "Additonal", Count: 198, Amount: "$508.54" },
//   { source_page: 1, source_table: 1, Group: "Appetizer", Count: 1241, Amount: "$7,416.47" },
//   { source_page: 1, source_table: 1, Group: "Dessert", Count: 31, Amount: "$153.64" },
//   { source_page: 1, source_table: 1, Group: "Lunch Special", Count: 366, Amount: "$5,149.01" },
//   { source_page: 1, source_table: 1, Group: "Milk Tea", Count: 555, Amount: "$2,527.77" },
//   { source_page: 1, source_table: 1, Group: "Special Offer", Count: 115, Amount: "$1,344.64" },
//   { source_page: 1, source_table: 1, Group: "Wonton", Count: 213, Amount: "$2,406.52" },
//   { source_page: 1, source_table: 1, Group: "Drink", Count: 2996, Amount: "$1,820.99" },
//   { source_page: 1, source_table: 1, Group: "Open Food", Count: 2, Amount: "$9.31" },
//   { source_page: 1, source_table: 1, Group: "Bingsu", Count: 12, Amount: "$60.52" },
//   { source_page: 2, source_table: 1, Group: "Combo Items", Count: 0, Amount: "$0.00" },
//   { source_page: 2, source_table: 1, Group: "Jas-Lemonade", Count: 104, Amount: "$461.33" },
//   { source_page: 2, source_table: 1, Group: "Rice Noodle", Count: 410, Amount: "$6,167.13" },
//   { source_page: 2, source_table: 1, Group: "Mai Dessert", Count: 33, Amount: "$184.81" }];

// const INGREDIENT_DATA = [
//   { Item: "Beef Tossed Ramen", BraisedBeef_g: 140, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 50 },
//   { Item: "Beef Ramen", BraisedBeef_g: 140, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 20 },
//   { Item: "Beef Fried Rice", BraisedBeef_g: 100, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 1, Rice_g: 350, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 20 },
//   { Item: "Pork Fried Rice", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 100, Egg_count: 1, Rice_g: 350, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 20 },
//   { Item: "Chicken Fried Rice", BraisedBeef_g: 0, BraisedChicken_g: 100, BraisedPork_g: 0, Egg_count: 1, Rice_g: 350, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 20 },
//   { Item: "Fried Wings", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 50 },
//   { Item: "Pork Tossed Ramen", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 140, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 50 },
//   { Item: "Pork Ramen", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 140, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 20 },
//   { Item: "Chicken Tossed Ramen", BraisedBeef_g: 0, BraisedChicken_g: 140, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 50 },
//   { Item: "Chicken Ramen", BraisedBeef_g: 0, BraisedChicken_g: 140, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 20 },
//   { Item: "Chicken Cutlet", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 0 },
//   { Item: "Beef Tossed Rice Noodles", BraisedBeef_g: 140, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 50 },
//   { Item: "Pork Tossed Rice Noodles", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 140, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 50 },
//   { Item: "Chicken Tossed Rice Noodles", BraisedBeef_g: 0, BraisedChicken_g: 140, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 50 },
//   { Item: "Beef Rice Noodle Soup", BraisedBeef_g: 140, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 20 },
//   { Item: "Pork Rice Noodle Soup", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 140, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 20 },
//   { Item: "Chicken Rice Noodle Soup", BraisedBeef_g: 0, BraisedChicken_g: 140, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 20 }
// ];

// const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

// const InventoryDashboard = () => {
//   const [viewMode, setViewMode] = useState('overview');

//   const allMonthsData = useMemo(() => [
//     { month: 'May', data: MAY_DATA },
//     { month: 'June', data: JUNE_DATA },
//     { month: 'July', data: JULY_DATA },
//     { month: 'August', data: AUGUST_DATA },
//     { month: 'September', data: SEPTEMBER_DATA },
//     { month: 'October', data: OCTOBER_DATA }
//   ], []);

//   const processedData = useMemo(() => {
//     const monthlyTotals = allMonthsData.map(({ month, data }) => {
//       const total = data.reduce((sum, item) => sum + parseFloat(item.Amount?.replace(/[$,]/g, '') || 0), 0);
//       const count = data.reduce((sum, item) => sum + (parseInt(item.Count) || 0), 0);
//       return { month, revenue: total, items: count, avgPerItem: count > 0 ? total / count : 0 };
//     });

//     const categoryData = {};
//     allMonthsData.forEach(({ data }) => {
//       data.forEach(item => {
//         const group = item.Group || 'Unknown';
//         if (!categoryData[group]) categoryData[group] = { name: group, total: 0, count: 0 };
//         categoryData[group].total += parseFloat(item.Amount?.replace(/[$,]/g, '') || 0);
//         categoryData[group].count += parseInt(item.Count) || 0;
//       });
//     });

//     return {
//       monthlyTotals,
//       categoryBreakdown: Object.values(categoryData).sort((a, b) => b.total - a.total)
//     };
//   }, [allMonthsData]);

//   const totalRevenue = processedData.monthlyTotals.reduce((sum, m) => sum + m.revenue, 0);
//   const totalItems = processedData.monthlyTotals.reduce((sum, m) => sum + m.items, 0);
//   const avgMonthlyRevenue = totalRevenue / processedData.monthlyTotals.length;
//   const firstHalf = processedData.monthlyTotals.slice(0, 3).reduce((sum, m) => sum + m.revenue, 0) / 3;
//   const secondHalf = processedData.monthlyTotals.slice(3, 6).reduce((sum, m) => sum + m.revenue, 0) / 3;
//   const trendPercentage = ((secondHalf - firstHalf) / firstHalf * 100).toFixed(1);

//   // ⭐ UPDATED: Calculation for All Ingredient Usage Data with simpler names
//   const ingredientsUsageData = useMemo(() => {
//       const allIngredients = {
//           Beef: { name: 'Beef (g)', total: 0, unit: 'g' },
//           Chicken: { name: 'Chicken (g)', total: 0, unit: 'g' },
//           Pork: { name: 'Pork (g)', total: 0, unit: 'g' },
//           Egg: { name: 'Egg (count)', total: 0, unit: 'count' },
//           Rice: { name: 'Rice (g)', total: 0, unit: 'g' },
//           Ramen: { name: 'Ramen (servings)', total: 0, unit: 'servings' },
//           RiceNoodles: { name: 'Rice Noodles (g)', total: 0, unit: 'g' },
//           Flour: { name: 'Flour (g)', total: 0, unit: 'g' },
//       };

//       INGREDIENT_DATA.forEach(item => {
//           allIngredients.Beef.total += item.BraisedBeef_g || 0;
//           allIngredients.Chicken.total += item.BraisedChicken_g || 0;
//           allIngredients.Pork.total += item.BraisedPork_g || 0;
//           allIngredients.Egg.total += item.Egg_count || 0;
//           allIngredients.Rice.total += item.Rice_g || 0;
//           allIngredients.Ramen.total += item.Ramen_count || 0;
//           allIngredients.RiceNoodles.total += item.RiceNoodles_g || 0;
//           allIngredients.Flour.total += item.Flour_g || 0;
//       });

//       return Object.values(allIngredients).filter(i => i.total > 0);
//   }, [INGREDIENT_DATA]);

//   const proteinData = [
//     { name: 'Beef', total: INGREDIENT_DATA.reduce((s, i) => s + (i.BraisedBeef_g || 0), 0) },
//     { name: 'Chicken', total: INGREDIENT_DATA.reduce((s, i) => s + (i.BraisedChicken_g || 0), 0) },
//     { name: 'Pork', total: INGREDIENT_DATA.reduce((s, i) => s + (i.BraisedPork_g || 0), 0) }
//   ];

//   const carbData = [
//     { name: 'Rice', total: INGREDIENT_DATA.reduce((s, i) => s + (i.Rice_g || 0), 0) },
//     { name: 'Ramen', total: INGREDIENT_DATA.reduce((s, i) => s + (i.Ramen_count || 0), 0) },
//     { name: 'Rice Noodles', total: INGREDIENT_DATA.reduce((s, i) => s + (i.RiceNoodles_g || 0), 0) }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
//       <div className="max-w-7xl mx-auto">
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold text-slate-800 mb-2">Mai Shan Yun Inventory Intelligence</h1>
//           <p className="text-slate-600">Transform raw restaurant data into actionable inventory insights</p>
//         </div>

//         <div className="flex gap-2 mb-6">
//           {['overview', 'trends', 'details', 'ingredients'].map(mode => (
//             <button
//               key={mode}
//               onClick={() => setViewMode(mode)}
//               className={`px-4 py-2 rounded-lg font-medium transition-colors ${
//                 viewMode === mode ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
//               }`}
//             >
//               {mode.charAt(0).toUpperCase() + mode.slice(1)}
//             </button>
//           ))}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-slate-600 text-sm font-medium">Total Revenue</span>
//               <DollarSign className="w-5 h-5 text-green-600" />
//             </div>
//             <div className="text-3xl font-bold text-slate-800">${totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
//             <div className="text-sm text-slate-500 mt-1">6-month period</div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-slate-600 text-sm font-medium">Total Items Sold</span>
//               <Package className="w-5 h-5 text-blue-600" />
//             </div>
//             <div className="text-3xl font-bold text-slate-800">{totalItems.toLocaleString()}</div>
//             <div className="text-sm text-slate-500 mt-1">Across all categories</div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-slate-600 text-sm font-medium">Avg Monthly Revenue</span>
//               <Calendar className="w-5 h-5 text-purple-600" />
//             </div>
//             <div className="text-3xl font-bold text-slate-800">${avgMonthlyRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
//             <div className="text-sm text-slate-500 mt-1">Per month</div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-slate-600 text-sm font-medium">Revenue Trend</span>
//               {parseFloat(trendPercentage) >= 0 ? <TrendingUp className="w-5 h-5 text-green-600" /> : <TrendingDown className="w-5 h-5 text-red-600" />}
//             </div>
//             <div className={`text-3xl font-bold ${parseFloat(trendPercentage) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
//               {trendPercentage > 0 ? '+' : ''}{trendPercentage}%
//             </div>
//             <div className="text-sm text-slate-500 mt-1">Last 3 vs first 3 months</div>
//           </div>
//         </div>

//         {viewMode === 'overview' && (
//           <>
//             {/* Top row with two charts side-by-side (lg:grid-cols-2) */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"> 
              
//               {/* Chart 1: Monthly Sales Revenue */}
//               <div className="bg-white rounded-xl shadow-sm p-6">
//                 <h3 className="text-lg font-semibold text-slate-800 mb-4">Monthly Sales Revenue</h3>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <BarChart data={processedData.monthlyTotals}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                     <XAxis dataKey="month" stroke="#64748b" />
//                     <YAxis stroke="#64748b" />
//                     <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} formatter={(v) => `$${v.toLocaleString()}`} />
//                     <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>

//               {/* Chart 2: Top 6 Categories by Sales */}
//               <div className="bg-white rounded-xl shadow-sm p-6">
//                 <h3 className="text-lg font-semibold text-slate-800 mb-4">Top 6 Categories by Sales</h3>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <PieChart>
//                     <Pie data={processedData.categoryBreakdown.slice(0, 6)} dataKey="total" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={(e) => `${e.name}: $${e.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}>
//                       {processedData.categoryBreakdown.slice(0, 6).map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
//                     </Pie>
//                     <Tooltip formatter={(v) => `$${v.toLocaleString()}`} />
//                   </PieChart>
//                 </ResponsiveContainer>
//                 <p className="text-sm text-slate-500 mt-2 text-center">Showing top 6 of {processedData.categoryBreakdown.length} categories</p>
//               </div>
              
//             </div>
            
//             {/* NEW LAYOUT: Full-width Horizontal Ingredient Chart */}
//             <div className="bg-white rounded-xl shadow-sm p-6">
//               <h3 className="text-lg font-semibold text-slate-800 mb-4">Total Ingredient Usage (Recipe Base)</h3>
//               <ResponsiveContainer width="100%" height={350}>
//                 {/* layout="vertical" for horizontal bars */}
//                 <BarChart data={ingredientsUsageData} layout="vertical" margin={{ top: 5, right: 30, left: 150, bottom: 5 }}> 
//                   <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                   {/* XAxis now shows the total value (horizontal axis) */}
//                   <XAxis type="number" stroke="#64748b" />
//                   {/* YAxis now shows the ingredient name (vertical axis) */}
//                   <YAxis dataKey="name" type="category" stroke="#64748b" /> 
//                   <Tooltip
//                     contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
//                     // Custom formatter to show the unit (g, count, servings)
//                     formatter={(value, name, props) => [`${value.toLocaleString()} ${props.payload.unit}`, props.payload.name]}
//                   />
//                   <Bar dataKey="total" fill="#f59e0b" radius={[0, 8, 8, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//               <p className="text-sm text-slate-500 mt-2 text-center">Total quantity of each ingredient used in menu recipes</p>
//             </div>
//           </>
//         )}

//         {viewMode === 'trends' && (
//           <div className="space-y-6">
//             <div className="bg-white rounded-xl shadow-sm p-6">
//               <h3 className="text-lg font-semibold text-slate-800 mb-4">Revenue & Volume Trends</h3>
//               <ResponsiveContainer width="100%" height={400}>
//                 <LineChart data={processedData.monthlyTotals}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                   <XAxis dataKey="month" stroke="#64748b" />
//                   <YAxis yAxisId="left" stroke="#64748b" />
//                   <YAxis yAxisId="right" orientation="right" stroke="#64748b" />
//                   <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
//                   <Legend />
//                   <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name="Revenue ($)" />
//                   <Line yAxisId="right" type="monotone" dataKey="items" stroke="#10b981" strokeWidth={2} name="Items Sold" />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>

//             <div className="bg-white rounded-xl shadow-sm p-6">
//               <h3 className="text-lg font-semibold text-slate-800 mb-4">Average Price Per Item</h3>
//               <ResponsiveContainer width="100%" height={300}>
//                 <BarChart data={processedData.monthlyTotals}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                   <XAxis dataKey="month" stroke="#64748b" />
//                   <YAxis stroke="#64748b" />
//                   <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} formatter={(v) => `$${v.toFixed(2)}`} />
//                   <Bar dataKey="avgPerItem" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </div>
//         )}

//         {viewMode === 'details' && (
//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <h3 className="text-lg font-semibold text-slate-800 mb-4">Category Performance Details</h3>
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead>
//                   <tr className="border-b border-slate-200">
//                     <th className="text-left py-3 px-4 text-slate-600 font-medium">Category</th>
//                     <th className="text-right py-3 px-4 text-slate-600 font-medium">Total Revenue</th>
//                     <th className="text-right py-3 px-4 text-slate-600 font-medium">Items Sold</th>
//                     <th className="text-right py-3 px-4 text-slate-600 font-medium">Avg Price</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {processedData.categoryBreakdown.map((cat, i) => (
//                     <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
//                       <td className="py-3 px-4 font-medium text-slate-800">{cat.name}</td>
//                       <td className="py-3 px-4 text-right text-slate-700">${cat.total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
//                       <td className="py-3 px-4 text-right text-slate-700">{cat.count.toLocaleString()}</td>
//                       <td className="py-3 px-4 text-right text-slate-700">${(cat.total / cat.count).toFixed(2)}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {viewMode === 'ingredients' && (
//           <div className="space-y-6">
//             <div className="bg-white rounded-xl shadow-sm p-6">
//               <h3 className="text-lg font-semibold text-slate-800 mb-4">Ingredient Usage by Menu Item</h3>
//               <div className="overflow-x-auto">
//                 <table className="w-full text-sm">
//                   <thead>
//                     <tr className="border-b border-slate-200">
//                       <th className="text-left py-3 px-4 text-slate-600 font-medium sticky left-0 bg-white">Item</th>
//                       <th className="text-right py-3 px-4 text-slate-600 font-medium">Beef (g)</th>
//                       <th className="text-right py-3 px-4 text-slate-600 font-medium">Chicken (g)</th>
//                       <th className="text-right py-3 px-4 text-slate-600 font-medium">Pork (g)</th>
//                       <th className="text-right py-3 px-4 text-slate-600 font-medium">Eggs</th>
//                       <th className="text-right py-3 px-4 text-slate-600 font-medium">Rice (g)</th>
//                       <th className="text-right py-3 px-4 text-slate-600 font-medium">Ramen</th>
//                       <th className="text-right py-3 px-4 text-slate-600 font-medium">Rice Noodles (g)</th>
//                       <th className="text-right py-3 px-4 text-slate-600 font-medium">Flour (g)</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {INGREDIENT_DATA.map((item, i) => (
//                       <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
//                         <td className="py-3 px-4 font-medium text-slate-800 sticky left-0 bg-white">{item.Item}</td>
//                         <td className="py-3 px-4 text-right text-slate-700">{item.BraisedBeef_g || '-'}</td>
//                         <td className="py-3 px-4 text-right text-slate-700">{item.BraisedChicken_g || '-'}</td>
//                         <td className="py-3 px-4 text-right text-slate-700">{item.BraisedPork_g || '-'}</td>
//                         <td className="py-3 px-4 text-right text-slate-700">{item.Egg_count || '-'}</td>
//                         <td className="py-3 px-4 text-right text-slate-700">{item.Rice_g || '-'}</td>
//                         <td className="py-3 px-4 text-right text-slate-700">{item.Ramen_count || '-'}</td>
//                         <td className="py-3 px-4 text-right text-slate-700">{item.RiceNoodles_g || '-'}</td>
//                         <td className="py-3 px-4 text-right text-slate-700">{item.Flour_g || '-'}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//               <div className="bg-white rounded-xl shadow-sm p-6">
//                 <h3 className="text-lg font-semibold text-slate-800 mb-4">Total Protein Usage (Per Recipe)</h3>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <BarChart data={proteinData}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                     <XAxis dataKey="name" stroke="#64748b" />
//                     <YAxis stroke="#64748b" />
//                     <Tooltip
//                       contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
//                       formatter={(v) => `${v}g total`}
//                     />
//                     <Bar dataKey="total" fill="#ec4899" radius={[8, 8, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>

//               <div className="bg-white rounded-xl shadow-sm p-6">
//                 <h3 className="text-lg font-semibold text-slate-800 mb-4">Total Carb Base Usage (Per Recipe)</h3>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <BarChart data={carbData}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                     <XAxis dataKey="name" stroke="#64748b" />
//                     <YAxis stroke="#64748b" />
//                     <Tooltip
//                       contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
//                       formatter={(v, name) => name === 'Ramen' ? `${v} servings` : `${v}g total`}
//                     />
//                     <Bar dataKey="total" fill="#10b981" radius={[8, 8, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//           </div>
//         )}

//       </div> 
//     </div>
//   );
// };

// export default InventoryDashboard;


import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Package, DollarSign, Calendar, AlertCircle } from 'lucide-react';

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

const INGREDIENT_DATA = [
  { Item: "Beef Tossed Ramen", BraisedBeef_g: 140, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 50 },
  { Item: "Beef Ramen", BraisedBeef_g: 140, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 20 },
  { Item: "Beef Fried Rice", BraisedBeef_g: 100, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 1, Rice_g: 350, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 20 },
  { Item: "Pork Fried Rice", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 100, Egg_count: 1, Rice_g: 350, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 20 },
  { Item: "Chicken Fried Rice", BraisedBeef_g: 0, BraisedChicken_g: 100, BraisedPork_g: 0, Egg_count: 1, Rice_g: 350, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 20 },
  { Item: "Fried Wings", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 50 },
  { Item: "Pork Tossed Ramen", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 140, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 50 },
  { Item: "Pork Ramen", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 140, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 20 },
  { Item: "Chicken Tossed Ramen", BraisedBeef_g: 0, BraisedChicken_g: 140, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 50 },
  { Item: "Chicken Ramen", BraisedBeef_g: 0, BraisedChicken_g: 140, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 1, RiceNoodles_g: 0, Flour_g: 20 },
  { Item: "Chicken Cutlet", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 0, Flour_g: 0 },
  { Item: "Beef Tossed Rice Noodles", BraisedBeef_g: 140, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 50 },
  { Item: "Pork Tossed Rice Noodles", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 140, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 50 },
  { Item: "Chicken Tossed Rice Noodles", BraisedBeef_g: 0, BraisedChicken_g: 140, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 50 },
  { Item: "Beef Rice Noodle Soup", BraisedBeef_g: 140, BraisedChicken_g: 0, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 20 },
  { Item: "Pork Rice Noodle Soup", BraisedBeef_g: 0, BraisedChicken_g: 0, BraisedPork_g: 140, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 20 },
  { Item: "Chicken Rice Noodle Soup", BraisedBeef_g: 0, BraisedChicken_g: 140, BraisedPork_g: 0, Egg_count: 0.5, Rice_g: 0, Ramen_count: 0, RiceNoodles_g: 300, Flour_g: 20 }
];

// ⭐ UPDATED: Shipment data based on the provided image
const SHIPMENTS_DATA = [
    { Ingredient: 'Beef', Quantity: 40, Unit: 'lbs', Frequency: 'weekly', NumberOfShipments: 3 },
    { Ingredient: 'Chicken', Quantity: 40, Unit: 'lbs', Frequency: 'weekly', NumberOfShipments: 2 },
    { Ingredient: 'Ramen', Quantity: 50, Unit: 'rolls', Frequency: 'biweekly', NumberOfShipments: 15 },
    { Ingredient: 'Rice Noodles', Quantity: 50, Unit: 'lbs', Frequency: 'monthly', NumberOfShipments: 2 },
    { Ingredient: 'Flour', Quantity: 50, Unit: 'lbs', Frequency: 'monthly', NumberOfShipments: 2 },
    { Ingredient: 'Tapioca Starch', Quantity: 25, Unit: 'lbs', Frequency: 'monthly', NumberOfShipments: 1 },
    { Ingredient: 'Rice', Quantity: 50, Unit: 'lbs', Frequency: 'Biweekly', NumberOfShipments: 2 },
    { Ingredient: 'Green Onion', Quantity: 20, Unit: 'lbs', Frequency: 'weekly', NumberOfShipments: 2 },
    { Ingredient: 'White Onion', Quantity: 80, Unit: 'whole onion', Frequency: 'weekly', NumberOfShipments: 4 },
    { Ingredient: 'Cilantro', Quantity: 5, Unit: 'lbs', Frequency: 'weekly', NumberOfShipments: 2 },
    { Ingredient: 'Egg', Quantity: 120, Unit: 'eggs', Frequency: 'weekly', NumberOfShipments: 5 },
    { Ingredient: 'Peas + Carrot', Quantity: 40, Unit: 'lbs', Frequency: 'weekly', NumberOfShipments: 3 },
    { Ingredient: 'Bokchoy', Quantity: 25, Unit: 'lbs', Frequency: 'weekly', NumberOfShipments: 5 },
    { Ingredient: 'Chicken Wings', Quantity: 380, Unit: 'pieces', Frequency: 'weekly', NumberOfShipments: 10 },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

const InventoryDashboard = () => {
  const [viewMode, setViewMode] = useState('overview');

  const allMonthsData = useMemo(() => [
    { month: 'May', data: MAY_DATA },
    { month: 'June', data: JUNE_DATA },
    { month: 'July', data: JULY_DATA },
    { month: 'August', data: AUGUST_DATA },
    { month: 'September', data: SEPTEMBER_DATA },
    { month: 'October', data: OCTOBER_DATA }
  ], []);

  const processedData = useMemo(() => {
    const monthlyTotals = allMonthsData.map(({ month, data }) => {
      const total = data.reduce((sum, item) => sum + parseFloat(item.Amount?.replace(/[$,]/g, '') || 0), 0);
      const count = data.reduce((sum, item) => sum + (parseInt(item.Count) || 0), 0);
      return { month, revenue: total, items: count, avgPerItem: count > 0 ? total / count : 0 };
    });

    const categoryData = {};
    allMonthsData.forEach(({ data }) => {
      data.forEach(item => {
        const group = item.Group || 'Unknown';
        if (!categoryData[group]) categoryData[group] = { name: group, total: 0, count: 0 };
        categoryData[group].total += parseFloat(item.Amount?.replace(/[$,]/g, '') || 0);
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
  const firstHalf = processedData.monthlyTotals.slice(0, 3).reduce((sum, m) => sum + m.revenue, 0) / 3;
  const secondHalf = processedData.monthlyTotals.slice(3, 6).reduce((sum, m) => sum + m.revenue, 0) / 3;
  const trendPercentage = ((secondHalf - firstHalf) / firstHalf * 100).toFixed(1);

  // Calculation for All Ingredient Usage Data with simpler names
  const ingredientsUsageData = useMemo(() => {
      const allIngredients = {
          Beef: { name: 'Beef (g)', total: 0, unit: 'g' },
          Chicken: { name: 'Chicken (g)', total: 0, unit: 'g' },
          Pork: { name: 'Pork (g)', total: 0, unit: 'g' },
          Egg: { name: 'Egg (count)', total: 0, unit: 'count' },
          Rice: { name: 'Rice (g)', total: 0, unit: 'g' },
          Ramen: { name: 'Ramen (servings)', total: 0, unit: 'servings' },
          RiceNoodles: { name: 'Rice Noodles (g)', total: 0, unit: 'g' },
          Flour: { name: 'Flour (g)', total: 0, unit: 'g' },
      };

      INGREDIENT_DATA.forEach(item => {
          allIngredients.Beef.total += item.BraisedBeef_g || 0;
          allIngredients.Chicken.total += item.BraisedChicken_g || 0;
          allIngredients.Pork.total += item.BraisedPork_g || 0;
          allIngredients.Egg.total += item.Egg_count || 0;
          allIngredients.Rice.total += item.Rice_g || 0;
          allIngredients.Ramen.total += item.Ramen_count || 0;
          allIngredients.RiceNoodles.total += item.RiceNoodles_g || 0;
          allIngredients.Flour.total += item.Flour_g || 0;
      });

      return Object.values(allIngredients).filter(i => i.total > 0);
  }, [INGREDIENT_DATA]);

  const proteinData = [
    { name: 'Beef', total: INGREDIENT_DATA.reduce((s, i) => s + (i.BraisedBeef_g || 0), 0) },
    { name: 'Chicken', total: INGREDIENT_DATA.reduce((s, i) => s + (i.BraisedChicken_g || 0), 0) },
    { name: 'Pork', total: INGREDIENT_DATA.reduce((s, i) => s + (i.BraisedPork_g || 0), 0) }
  ];

  const carbData = [
    { name: 'Rice', total: INGREDIENT_DATA.reduce((s, i) => s + (i.Rice_g || 0), 0) },
    { name: 'Ramen', total: INGREDIENT_DATA.reduce((s, i) => s + (i.Ramen_count || 0), 0) },
    { name: 'Rice Noodles', total: INGREDIENT_DATA.reduce((s, i) => s + (i.RiceNoodles_g || 0), 0) }
  ];

  // Helper function for status styling (kept for potential future use or if you add 'Status' to SHIPMENTS_DATA later)
  const getStatusClass = (status) => {
      switch (status) {
          case 'Delivered':
              return 'bg-green-100 text-green-800';
          case 'Pending':
              return 'bg-yellow-100 text-yellow-800';
          case 'Delayed':
              return 'bg-red-100 text-red-800';
          default:
              return 'bg-slate-100 text-slate-800';
      }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Mai Shan Yun Inventory Intelligence</h1>
          <p className="text-slate-600">Transform raw restaurant data into actionable inventory insights</p>
        </div>

        <div className="flex gap-2 mb-6">
          {['overview', 'trends', 'details', 'ingredients'].map(mode => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === mode ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 text-sm font-medium">Total Revenue</span>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800">${totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <div className="text-sm text-slate-500 mt-1">6-month period</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 text-sm font-medium">Total Items Sold</span>
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800">{totalItems.toLocaleString()}</div>
            <div className="text-sm text-slate-500 mt-1">Across all categories</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 text-sm font-medium">Avg Monthly Revenue</span>
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800">${avgMonthlyRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <div className="text-sm text-slate-500 mt-1">Per month</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 text-sm font-medium">Revenue Trend</span>
              {parseFloat(trendPercentage) >= 0 ? <TrendingUp className="w-5 h-5 text-green-600" /> : <TrendingDown className="w-5 h-5 text-red-600" />}
            </div>
            <div className={`text-3xl font-bold ${parseFloat(trendPercentage) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trendPercentage > 0 ? '+' : ''}{trendPercentage}%
            </div>
            <div className="text-sm text-slate-500 mt-1">Last 3 vs first 3 months</div>
          </div>
        </div>

        {viewMode === 'overview' && (
          <>
            {/* Top row with two charts side-by-side (lg:grid-cols-2) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"> 
              
              {/* Chart 1: Monthly Sales Revenue */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Monthly Sales Revenue</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={processedData.monthlyTotals}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} formatter={(v) => `$${v.toLocaleString()}`} />
                    <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Chart 2: Top 6 Categories by Sales */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Top 6 Categories by Sales</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={processedData.categoryBreakdown.slice(0, 6)} dataKey="total" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={(e) => `${e.name}: $${e.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}>
                      {processedData.categoryBreakdown.slice(0, 6).map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => `$${v.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
                <p className="text-sm text-slate-500 mt-2 text-center">Showing top 6 of {processedData.categoryBreakdown.length} categories</p>
              </div>
              
            </div>
            
            {/* Full-width Horizontal Ingredient Chart */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Total Ingredient Usage (Recipe Base)</h3>
              <ResponsiveContainer width="100%" height={350}>
                {/* layout="vertical" for horizontal bars */}
                <BarChart data={ingredientsUsageData} layout="vertical" margin={{ top: 5, right: 30, left: 150, bottom: 5 }}> 
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  {/* XAxis now shows the total value (horizontal axis) */}
                  <XAxis type="number" stroke="#64748b" />
                  {/* YAxis now shows the ingredient name (vertical axis) */}
                  <YAxis dataKey="name" type="category" stroke="#64748b" /> 
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                    // Custom formatter to show the unit (g, count, servings)
                    formatter={(value, name, props) => [`${value.toLocaleString()} ${props.payload.unit}`, props.payload.name]}
                  />
                  <Bar dataKey="total" fill="#f59e0b" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-sm text-slate-500 mt-2 text-center">Total quantity of each ingredient used in menu recipes</p>
            </div>
          </>
        )}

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
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} formatter={(v) => `$${v.toFixed(2)}`} />
                  <Bar dataKey="avgPerItem" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {viewMode === 'details' && (
          <div className="space-y-8">
            {/* Category Performance Table */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Category Performance Details (Revenue)</h3>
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
                    {processedData.categoryBreakdown.map((cat, i) => (
                      <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 px-4 font-medium text-slate-800">{cat.name}</td>
                        <td className="py-3 px-4 text-right text-slate-700">${cat.total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{cat.count.toLocaleString()}</td>
                        <td className="py-3 px-4 text-right text-slate-700">${(cat.total / cat.count).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ⭐ UPDATED: Shipments Data Table */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                Scheduled Shipments Inventory 
                <Package className="w-5 h-5 text-purple-600 ml-2" />
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 px-4 text-slate-600 font-medium">Ingredient</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Quantity per Shipm.</th>
                      <th className="text-left py-3 px-4 text-slate-600 font-medium">Unit</th>
                      <th className="text-center py-3 px-4 text-slate-600 font-medium">Shipm. Frequency</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Number of Shipm.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SHIPMENTS_DATA.map((shipment, i) => (
                      <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 px-4 font-medium text-slate-800">{shipment.Ingredient}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{shipment.Quantity.toLocaleString()}</td>
                        <td className="py-3 px-4 text-slate-700">{shipment.Unit}</td>
                        <td className="py-3 px-4 text-center text-slate-700">{shipment.Frequency}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{shipment.NumberOfShipments.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {SHIPMENTS_DATA.length === 0 && (
                    <p className="text-center py-6 text-slate-500">No recent shipment data available.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {viewMode === 'ingredients' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Ingredient Usage by Menu Item</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 px-4 text-slate-600 font-medium sticky left-0 bg-white">Item</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Beef (g)</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Chicken (g)</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Pork (g)</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Eggs</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Rice (g)</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Ramen</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Rice Noodles (g)</th>
                      <th className="text-right py-3 px-4 text-slate-600 font-medium">Flour (g)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {INGREDIENT_DATA.map((item, i) => (
                      <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 px-4 font-medium text-slate-800 sticky left-0 bg-white">{item.Item}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.BraisedBeef_g || '-'}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.BraisedChicken_g || '-'}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.BraisedPork_g || '-'}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.Egg_count || '-'}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.Rice_g || '-'}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.Ramen_count || '-'}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.RiceNoodles_g || '-'}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.Flour_g || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Total Protein Usage (Per Recipe)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={proteinData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                      formatter={(v) => `${v}g total`}
                    />
                    <Bar dataKey="total" fill="#ec4899" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Total Carb Base Usage (Per Recipe)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={carbData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                      formatter={(v, name) => name === 'Ramen' ? `${v} servings` : `${v}g total`}
                    />
                    <Bar dataKey="total" fill="#10b981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

      </div> 
    </div>
  );
};

export default InventoryDashboard;