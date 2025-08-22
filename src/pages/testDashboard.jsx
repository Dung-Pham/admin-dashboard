import React, { useEffect } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { useDispatch, useSelector } from 'react-redux';
import { subscribeDashboardMetrics, subscribeOrdersOverTime, subscribeRecentTransactions, subscribeTopProducts } from '../services/testDashboardService';
import { setSelectedTimeFrame } from '../features/dashboardSlice';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

const StatsCard = ({ title, value, change, isPositive }) => (
  <div className="bg-white p-4 rounded-lg shadow">
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-2xl font-bold">{value}</p>
    <p className={`text-sm ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
      {change}
    </p>
  </div>
);

const LineChartComponent = ({ data }) => {
  const labels = Object.keys(data).sort(); // Dynamic labels
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Orders',
        data: labels.map((key) => data[key] || 0),
        borderColor: 'blue',
        backgroundColor: 'rgba(0, 0, 255, 0.1)',
        tension: 0.1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false }, title: { display: false } },
    scales: { y: { beginAtZero: true } },
  };

  return <Line data={chartData} options={options} />;
};

const BarChartComponent = ({ data }) => {
  const labels = Object.keys(data).sort();
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Revenue',
        data: labels.map((key) => (data[key] || 0) * 10),
        backgroundColor: 'green',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false }, title: { display: false } },
    scales: { y: { beginAtZero: true } },
  };

  return <Bar data={chartData} options={options} />;
};

const TransactionsTable = ({ transactions }) => (
  <table className="w-full bg-white rounded-lg shadow">
    <thead>
      <tr className="text-left">
        <th>Name</th>
        <th>Date</th>
        <th>Amount</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {transactions.map((tx, index) => (
        <tr key={index}>
          <td>{tx.name}</td>
          <td>{tx.date}</td>
          <td>{tx.amount}</td>
          <td className={`p-1 rounded ${tx.status === 'Paid' ? 'bg-green-200' : 'bg-yellow-200'}`}>
            {tx.status}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

const ProductsTable = ({ products }) => (
  <table className="w-full bg-white rounded-lg shadow">
    <thead>
      <tr className="text-left">
        <th>Name</th>
        <th>Price</th>
        <th>Units Sold</th>
      </tr>
    </thead>
    <tbody>
      {products.map((product, index) => (
        <tr key={index}>
          <td className="flex items-center">
            <img src={product.image} alt={product.name} className="w-10 h-10 mr-2" />
            {product.name}
          </td>
          <td>{product.price}</td>
          <td>{product.units}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const { metrics, ordersOverTime, recentTransactions, topProducts, loading, error, selectedTimeFrame } = useSelector((state) => state.dashboard);

  useEffect(() => {
    // Subscribe to real-time updates
    const unsubscribeMetrics = dispatch(subscribeDashboardMetrics());
    const unsubscribeOrders = dispatch(subscribeOrdersOverTime(selectedTimeFrame));
    const unsubscribeTransactions = dispatch(subscribeRecentTransactions());
    const unsubscribeProducts = dispatch(subscribeTopProducts());

    // Cleanup subscriptions on component unmount
    return () => {
      unsubscribeMetrics();
      unsubscribeOrders();
      unsubscribeTransactions();
      unsubscribeProducts();
    };
  }, [dispatch, selectedTimeFrame]);

  const handleTimeFrameChange = (event) => {
    const newTimeFrame = event.target.value;
    dispatch(setSelectedTimeFrame(newTimeFrame));
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-4 bg-pink-50">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-4">
        <StatsCard title="Total Revenue" value={metrics.totalRevenue} change={metrics.revenueChange} isPositive={metrics.revenueChange.includes('up')} />
        <StatsCard title="Orders" value={metrics.totalOrders.toString()} change={metrics.ordersChange} isPositive={metrics.ordersChange.includes('up')} />
        <StatsCard title="Customers" value={metrics.totalCustomers.toString()} change="" isPositive={true} />
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Last 7 Days Sales</h3>
          <p className="text-2xl font-bold">{metrics.last7DaysItems}</p>
          <p className="text-sm">Items Sold</p>
          <p className="text-2xl font-bold">{metrics.last7DaysRevenue}</p>
          <p className="text-sm">Revenue</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex justify-between">
            <h2 className="text-xl font-bold">Orders Over Time</h2>
            <select value={selectedTimeFrame} onChange={handleTimeFrameChange} className="border p-1">
              <option>Last 12 Hours</option>
              <option>Last 24 Hours</option>
              <option>Last 7 Days</option>
            </select>
          </div>
          <LineChartComponent data={ordersOverTime} />
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <BarChartComponent data={ordersOverTime} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <h2 className="text-xl font-bold mb-2">Recent Transactions</h2>
          <TransactionsTable transactions={recentTransactions} />
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2">Top Products by Units Sold</h2>
          <ProductsTable products={topProducts} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;