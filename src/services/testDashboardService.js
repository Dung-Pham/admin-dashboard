import { collection, query, onSnapshot, getDocs, orderBy, limit, doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase-config';

// Helper functions
const parseOrderDate = (dateStr) => {
  const [day, month, year] = dateStr.split('/').map(Number);
  return new Date(year, month - 1, day);
};

const CURRENT_DATE = new Date(2025, 7, 13, 15, 4);

const getLast7DaysRange = () => {
  const start = new Date(CURRENT_DATE);
  start.setDate(start.getDate() - 7);
  return start;
};

const getYesterday = () => {
  const yesterday = new Date(CURRENT_DATE);
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday;
};

const getThisMonthStart = () => {
  return new Date(CURRENT_DATE.getFullYear(), CURRENT_DATE.getMonth(), 1);
};

const getLastMonthStart = () => {
  const lastMonth = new Date(CURRENT_DATE);
  lastMonth.setMonth(lastMonth.getMonth() - 1);
  return new Date(lastMonth.getFullYear(), lastMonth.getMonth(), 1);
};

const getLastMonthEnd = () => {
  const lastMonth = new Date(CURRENT_DATE);
  lastMonth.setMonth(lastMonth.getMonth() - 1);
  return new Date(lastMonth.getFullYear(), lastMonth.getMonth() + 1, 0);
};

const calculateOrderTotal = async (orderId) => {
  const itemsRef = collection(db, `orders/${orderId}/items`);
  const itemsSnapshot = await getDocs(itemsRef);
  let total = 0;
  itemsSnapshot.forEach((itemDoc) => {
    const item = itemDoc.data();
    total += item.count * item.price;
  });
  return total;
};

// Subscribe to dashboard metrics
export const subscribeDashboardMetrics = () => (dispatch) => {
  const ordersRef = collection(db, 'orders');
  const unsubscribe = onSnapshot(ordersRef, async (snapshot) => {
    try {
      let totalRevenue = 0;
      let totalOrders = 0;
      let customersSet = new Set();
      let last7DaysItems = 0;
      let last7DaysRevenue = 0;
      let thisMonthRevenue = 0;
      let lastMonthRevenue = 0;
      let todayOrders = 0;
      let yesterdayOrders = 0;

      const last7DaysStart = getLast7DaysRange();
      const yesterday = getYesterday();
      const thisMonthStart = getThisMonthStart();
      const lastMonthStart = getLastMonthStart();
      const lastMonthEnd = getLastMonthEnd();

      for (const document of snapshot.docs) {
        const order = { id: document.id, ...document.data() };
        const orderDate = parseOrderDate(order.date);

        if (order.paymentStatus === 'Paid') {
          const orderTotal = await calculateOrderTotal(order.id);
          totalRevenue += orderTotal;

          if (orderDate >= last7DaysStart) {
            last7DaysRevenue += orderTotal;
            const itemsRef = collection(db, `orders/${order.id}/items`);
            const itemsSnapshot = await getDocs(itemsRef);
            itemsSnapshot.forEach((itemDoc) => {
              last7DaysItems += itemDoc.data().count;
            });
          }

          if (orderDate >= thisMonthStart) {
            thisMonthRevenue += orderTotal;
          } else if (orderDate >= lastMonthStart && orderDate <= lastMonthEnd) {
            lastMonthRevenue += orderTotal;
          }
        }

        totalOrders++;
        customersSet.add(order.customerId);

        if (orderDate.toDateString() === CURRENT_DATE.toDateString()) {
          todayOrders++;
        } else if (orderDate.toDateString() === yesterday.toDateString()) {
          yesterdayOrders++;
        }
      }

      const revenueChange = lastMonthRevenue > 0 ? ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(2) + '%' : 'N/A';
      const ordersChange = yesterdayOrders > 0 ? ((todayOrders - yesterdayOrders) / yesterdayOrders * 100).toFixed(2) + '%' : 'N/A';

      dispatch({
        type: 'dashboard/setMetrics',
        payload: {
          totalRevenue: `$${totalRevenue.toFixed(2)}`,
          totalOrders,
          totalCustomers: customersSet.size,
          last7DaysItems,
          last7DaysRevenue: `$${last7DaysRevenue.toFixed(2)}`,
          revenueChange: `${revenueChange} ${thisMonthRevenue > lastMonthRevenue ? '(up)' : '(down)'}`,
          ordersChange: `${ordersChange} ${todayOrders > yesterdayOrders ? '(up)' : '(down)'}`,
        },
      });
    } catch (error) {
      dispatch({
        type: 'dashboard/setError',
        payload: error.message,
      });
    }
  });

  return unsubscribe;
};

// Subscribe to orders over time
export const subscribeOrdersOverTime = (timeFrame) => (dispatch) => {
  const ordersRef = collection(db, 'orders');
  const unsubscribe = onSnapshot(ordersRef, (snapshot) => {
    try {
      const ordersByTime = {};
      const now = new Date(CURRENT_DATE);
      let startDate;

      if (timeFrame === 'Last 12 Hours') {
        startDate = new Date(now.getTime() - 12 * 60 * 60 * 1000);
      } else if (timeFrame === 'Last 24 Hours') {
        startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      } else if (timeFrame === 'Last 7 Days') {
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      } else {
        startDate = new Date(0); // Default to all time if timeframe is invalid
      }

      snapshot.forEach((document) => {
        const order = document.data();
        const orderDate = parseOrderDate(order.date);
        if (orderDate >= startDate) {
          const dateKey = orderDate.toISOString().split('T')[0];
          ordersByTime[dateKey] = (ordersByTime[dateKey] || 0) + 1;
        }
      });

      dispatch({
        type: 'dashboard/setOrdersOverTime',
        payload: ordersByTime,
      });
    } catch (error) {
      dispatch({
        type: 'dashboard/setError',
        payload: error.message,
      });
    }
  });
  return unsubscribe;
};

// Subscribe to recent transactions
export const subscribeRecentTransactions = () => (dispatch) => {
  const ordersRef = query(collection(db, 'orders'), orderBy('date', 'desc'), limit(5));
  const unsubscribe = onSnapshot(ordersRef, async (snapshot) => {
    try {
      const transactions = [];
      for (const document of snapshot.docs) {
        const order = { id: document.id, ...document.data() };
        const total = await calculateOrderTotal(order.id);
        const userRef = doc(db, 'users', order.customerId);
        const userSnap = await getDoc(userRef);
        const name = userSnap.exists() ? userSnap.data().name : 'Unknown';

        transactions.push({
          name,
          date: order.date,
          amount: `$${total.toFixed(2)}`,
          status: order.paymentStatus,
        });
      }
      dispatch({
        type: 'dashboard/setRecentTransactions',
        payload: transactions,
      });
    } catch (error) {
      dispatch({
        type: 'dashboard/setError',
        payload: error.message,
      });
    }
  });
  return unsubscribe;
};

// Subscribe to top products
export const subscribeTopProducts = () => (dispatch) => {
  const ordersRef = collection(db, 'orders');
  const unsubscribe = onSnapshot(ordersRef, async (snapshot) => {
    try {
      const productsSold = {};
      for (const document of snapshot.docs) {
        const itemsRef = collection(db, `orders/${document.id}/items`);
        const itemsSnapshot = await getDocs(itemsRef);
        itemsSnapshot.forEach((itemDoc) => {
          const item = itemDoc.data();
          const productId = item.productId;
          productsSold[productId] = (productsSold[productId] || 0) + item.count;
        });
      }

      const topProductIds = Object.entries(productsSold)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([id]) => id);

      const topProducts = [];
      for (const id of topProductIds) {
        const productRef = doc(db, 'products', id);
        const productSnap = await getDoc(productRef);
        if (productSnap.exists()) {
          const product = productSnap.data();
          topProducts.push({
            name: product.name,
            price: `$${product.price.toFixed(2)}`,
            units: productsSold[id],
            image: product.image || '', // Ensure image field exists
          });
        }
      }
      dispatch({
        type: 'dashboard/setTopProducts',
        payload: topProducts,
      });
    } catch (error) {
      dispatch({
        type: 'dashboard/setError',
        payload: error.message,
      });
    }
  });
  return unsubscribe;
};