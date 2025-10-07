// import React, { useEffect, useState } from 'react'
// import axios from 'axios'
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
// import toast from 'react-hot-toast'

// const Dashboard = () => {
//   const [totalSales, setTotalSales] = useState(0)
//   const [dailySales, setDailySales] = useState([])
//   const [orderStats, setOrderStats] = useState({ totalOrders: 0, statusCounts: [] })

//   const fetchDashboardData = async () => {
//     try {
//       const salesRes = await axios.get('/api/dashboard/total-sales')
//       const dailyRes = await axios.get('/api/dashboard/daily-sales')
//       const orderRes = await axios.get('/api/dashboard/order-stats')

//       setTotalSales(salesRes.data.totalSales)
//       setDailySales(dailyRes.data)
//       setOrderStats(orderRes.data)
//     } catch (error) {
//       toast.error('Failed to load dashboard data')
//       console.error(error)
//     }
//   }

//   useEffect(() => {
//     fetchDashboardData()
//   }, [])

//   return (
//     <div className='px-2 sm:px-6 py-12 m-2 h-[97vh] bg-pink-50 overflow-y-scroll w-full lg:w-4/5 rounded-xl'>
//       <h1 className='text-2xl font-bold text-gray-700 mb-4'>📊 Admin Dashboard</h1>

//       {/* Top Stats */}
//       <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8'>
//         <div className='bg-white shadow-md p-4 rounded-xl text-center'>
//           <h2 className='text-gray-600 text-sm'>Total Sales</h2>
//           <p className='text-xl font-bold text-green-600'>${totalSales.toFixed(2)}</p>
//         </div>

//         <div className='bg-white shadow-md p-4 rounded-xl text-center'>
//           <h2 className='text-gray-600 text-sm'>Total Orders</h2>
//           <p className='text-xl font-bold text-blue-600'>{orderStats.totalOrders}</p>
//         </div>

//         <div className='bg-white shadow-md p-4 rounded-xl text-center'>
//           <h2 className='text-gray-600 text-sm mb-2'>Order Status</h2>
//           {orderStats.statusCounts.map((s) => (
//             <p key={s._id} className='text-xs text-gray-700'>
//               {s._id}: <span className='font-semibold'>{s.count}</span>
//             </p>
//           ))}
//         </div>
//       </div>

//       {/* Daily Sales Chart */}
//       <div className='bg-white p-6 rounded-xl shadow-md'>
//         <h2 className='text-lg font-semibold mb-4'>Daily Sales (৳)</h2>
//         <ResponsiveContainer width='100%' height={300}>
//           <BarChart data={dailySales}>
//             <XAxis dataKey='_id' />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey='total' fill='#3b82f6' />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   )
// }

// export default Dashboard




// src/pages/dashboard.jsx
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   PieChart, Pie, Cell, Legend, CartesianGrid
// } from "recharts";

// const Dashboard = () => {
//   const [stats, setStats] = useState({
//     totalOrders: 0,
//     totalSales: 0,
//     statusCounts: {},
//     paymentSummary: {},
//   });
//   const [daily, setDaily] = useState([]);
//   const [weekly, setWeekly] = useState([]);
//   const [monthly, setMonthly] = useState([]);

//   useEffect(() => {
//     fetchAll();
//   }, []);

//   const fetchAll = async () => {
//     try {
//       const [statsRes, dailyRes, weeklyRes, monthlyRes] = await Promise.all([
//         axios.get("/api/dashboard/stats"),
//         axios.get("/api/dashboard/sales/daily"),
//         axios.get("/api/dashboard/sales/weekly"),
//         axios.get("/api/dashboard/sales/monthly"),
//       ]);

//       setStats({
//         totalOrders: statsRes.data.totalOrders,
//         totalSales: statsRes.data.totalSales,
//         statusCounts: statsRes.data.statusCounts,
//         paymentSummary: statsRes.data.paymentSummary,
//       });

//       // dailyRes.data.daily is array of {date, total, orders}
//       setDaily(dailyRes.data.daily.map(d => ({ date: d.date, sales: d.total })));

//       // weeklyRes.data.weekly => array {weekStart, total, orders}
//       setWeekly(weeklyRes.data.weekly.map(w => ({ weekStart: w.weekStart, sales: w.total })));

//       // monthlyRes.data.monthly => array {monthLabel, total, orders}
//       setMonthly(monthlyRes.data.monthly.map(m => ({ month: m.monthLabel, sales: m.total })));
//     } catch (err) {
//       console.error("Dashboard error:", err);
//     }
//   };

//   const paymentPieData = [
//     { name: "Stripe", value: stats.paymentSummary?.Stripe?.totalAmount || 0 },
//     { name: "COD", value: stats.paymentSummary?.COD?.totalAmount || 0 },
//   ];
//   const COLORS = ["#0088FE", "#FFBB28"];

//   return (
//     <div className="px-2 sm:px-6 py-12 m-2 min-h-screen bg-pink-50 w-full lg:w-4/5 rounded-xl">
//       <h1 className="text-2xl font-bold text-gray-700 mb-6">📊 Admin Dashboard</h1>

//       {/* Top stat cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
//         <div className="bg-white p-4 rounded-xl shadow text-center">
//           <p className="text-sm text-gray-600">Total Orders</p>
//           <p className="text-2xl font-bold text-blue-600">{stats.totalOrders}</p>
//         </div>

//         <div className="bg-white p-4 rounded-xl shadow text-center">
//           <p className="text-sm text-gray-600">Total Sales</p>
//           <p className="text-2xl font-bold text-green-600">৳ {Number(stats.totalSales).toFixed(2)}</p>
//         </div>

//         <div className="bg-white p-4 rounded-xl shadow text-center">
//           <p className="text-sm text-gray-600">Order Status</p>
//           <div className="text-left mt-2 text-xs">
//             {Object.entries(stats.statusCounts || {}).map(([k, v]) => (
//               <div key={k} className="flex justify-between">
//                 <span>{k}</span>
//                 <span className="font-semibold">{v}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Left column: Daily / Weekly / Monthly (tabs) */}
//         <div className="bg-white p-4 rounded-xl shadow">
//           <h2 className="text-lg font-semibold mb-3">Sales Charts</h2>

//           <div className="space-y-4">
//             <div>
//               <h3 className="text-sm font-medium mb-2">Daily (last 7 days)</h3>
//               <ResponsiveContainer width="100%" height={200}>
//                 <LineChart data={daily}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="date" />
//                   <YAxis />
//                   <Tooltip />
//                   <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>

//             <div>
//               <h3 className="text-sm font-medium mb-2">Weekly (last 12 weeks)</h3>
//               <ResponsiveContainer width="100%" height={200}>
//                 <BarChart data={weekly}>
//                   <XAxis dataKey="weekStart" />
//                   <YAxis />
//                   <Tooltip />
//                   <Bar dataKey="sales" fill="#3b82f6" />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>

//             <div>
//               <h3 className="text-sm font-medium mb-2">Monthly (last 12 months)</h3>
//               <ResponsiveContainer width="100%" height={200}>
//                 <BarChart data={monthly}>
//                   <XAxis dataKey="month" />
//                   <YAxis />
//                   <Tooltip />
//                   <Bar dataKey="sales" fill="#10b981" />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </div>
//         </div>

//         {/* Right column: Payment Pie + numbers */}
//         <div className="bg-white p-4 rounded-xl shadow">
//           <h2 className="text-lg font-semibold mb-3">Payment Methods</h2>

//           <div className="flex flex-col items-center">
//             <ResponsiveContainer width="100%" height={240}>
//               <PieChart>
//                 <Pie
//                   data={paymentPieData}
//                   dataKey="value"
//                   nameKey="name"
//                   cx="50%"
//                   cy="50%"
//                   outerRadius={80}
//                   label
//                 >
//                   {paymentPieData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Legend />
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>

//             <div className="w-full mt-4 text-sm">
//               <div className="flex justify-between">
//                 <span>Stripe total</span>
//                 <span className="font-semibold">৳ {Number(stats.paymentSummary?.Stripe?.totalAmount || 0).toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between mt-2">
//                 <span>COD total</span>
//                 <span className="font-semibold">৳ {Number(stats.paymentSummary?.COD?.totalAmount || 0).toFixed(2)}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;



// frontend/src/pages/dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, CartesianGrid
} from "recharts";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSales: 0,
    statusCounts: {},
    paymentSummary: {},
  });
  const [daily, setDaily] = useState([]);
  const [weekly, setWeekly] = useState([]);
  const [monthly, setMonthly] = useState([]);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [statsRes, dailyRes, weeklyRes, monthlyRes] = await Promise.all([
        axios.get("/api/dashboard/stats"),
        axios.get("/api/dashboard/sales/daily"),
        axios.get("/api/dashboard/sales/weekly"),
        axios.get("/api/dashboard/sales/monthly"),
      ]);

      // API response shape assumed: { success, totalOrders, totalSales, statusCounts, paymentSummary }
      setStats({
        totalOrders: statsRes.data.totalOrders,
        totalSales: statsRes.data.totalSales,
        statusCounts: statsRes.data.statusCounts,
        paymentSummary: statsRes.data.paymentSummary,
      });

      // daily: [{date, total, orders}]
      setDaily(dailyRes.data.daily.map(d => ({ date: d.date, sales: d.total })));

      // weekly: [{weekStart, total, orders}]
      setWeekly(weeklyRes.data.weekly.map(w => ({ weekStart: w.weekStart, sales: w.total })));

      // monthly: [{monthLabel, total, orders}]
      setMonthly(monthlyRes.data.monthly.map(m => ({ month: m.monthLabel, sales: m.total })));

      // debug
      console.log("stats:", statsRes.data);
      console.log("paymentSummary (raw):", statsRes.data.paymentSummary);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
  };

  // convert paymentSummary object to array for pie chart
  // paymentSummary expected shape: { Stripe: { count, totalAmount }, COD: { count, totalAmount } }
  const paymentPieData = Object.entries(stats.paymentSummary || {}).map(([k, v]) => ({
    name: k,
    value: v?.totalAmount || 0,
  }));

  const COLORS = ["#0088FE", "#FFBB28", "#00C49F", "#FF8042"];

  return (
    <div className="px-2 sm:px-6 py-12 m-2 min-h-screen bg-pink-50 w-full lg:w-4/5 rounded-xl">
      <h1 className="text-2xl font-bold text-gray-700 mb-6">📊 Admin Dashboard</h1>

      {/* Top stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-sm text-gray-600">Total Orders</p>
          <p className="text-2xl font-bold text-blue-600">{stats.totalOrders}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-sm text-gray-600">Total Sales</p>
          <p className="text-2xl font-bold text-green-600">৳ {Number(stats.totalSales || 0).toFixed(2)}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-sm text-gray-600">Order Status</p>
          <div className="text-left mt-2 text-xs">
            {Object.entries(stats.statusCounts || {}).map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span>{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column: Daily / Weekly / Monthly */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-3">Sales Charts</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Daily (last 7 days)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={daily}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Weekly (last 12 weeks)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={weekly}>
                  <XAxis dataKey="weekStart" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Monthly (last 12 months)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={monthly}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right column: Payment Pie + numbers */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-3">Payment Methods</h2>

          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={paymentPieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {paymentPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="w-full mt-4 text-sm">
              {paymentPieData.map(pd => (
                <div key={pd.name} className="flex justify-between mt-2">
                  <span>{pd.name} total</span>
                  <span className="font-semibold">৳ {Number(pd.value || 0).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

