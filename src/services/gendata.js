// Assume firebase is initialized in firebase.js and db is exported
import { db } from '../firebase-config';
import { collection, addDoc, Timestamp, doc, setDoc } from 'firebase/firestore';

// Function to create a product document
const createProduct = async (productData) => {
  try {
    // Use setDoc to set custom ID as string for consistency
    const productId = productData.id.toString(); // Convert id to string
    await setDoc(doc(db, 'products', productId), {
      categories: productData.categories || ['3'],
      description: productData.description || 'Default description',
      discount: productData.discount || 0,
      hasMultipleOptions: productData.hasMultipleOptions || false,
      id: productData.id,
      name: productData.name || 'Default Product',
      options: productData.options || [],
      price: productData.price || 100,
      image: productData.image || 'path/to/default-image.jpg', // Added image field for dashboard
    });
    console.log('Product created with ID: ', productId);
    return productId;
  } catch (error) {
    console.error('Error creating product: ', error);
  }
};

// Function to create a user document
const createUser = async (userData) => {
  try {
    // Use setDoc with customerId as doc ID
    await setDoc(doc(db, 'users', userData.id), {
      id: userData.id,
      name: userData.name || 'Default User',
    });
    console.log('User created with ID: ', userData.id);
    return userData.id;
  } catch (error) {
    console.error('Error creating user: ', error);
  }
};

// Function to create an order document with items subcollection
const createOrder = async (orderData) => {
  try {
    const orderRef = await addDoc(collection(db, 'orders'), {
      customerId: orderData.customerId,
      date: orderData.date, // String format DD/MM/YYYY
      orderStatus: orderData.orderStatus || 'Received',
      paymentStatus: orderData.paymentStatus || 'Pending',
      createdAt: Timestamp.fromDate(parseDateToTimestamp(orderData.date, orderData.time || '12:00:00')), // Convert to Timestamp with time
    });

    // Create items subcollection
    const itemsData = orderData.items;
    let totalAmount = 0;
    for (const item of itemsData) {
      await addDoc(collection(db, `orders/${orderRef.id}/items`), {
        count: item.count,
        price: item.price,
        productId: item.productId.toString(),
      });
      totalAmount += item.count * item.price;
    }

    // Optionally update order with total amount
    await setDoc(orderRef, { amount: totalAmount }, { merge: true });

    console.log('Order created with ID: ', orderRef.id);
    return orderRef.id;
  } catch (error) {
    console.error('Error creating order: ', error);
  }
};

// Helper to parse DD/MM/YYYY and HH:MM:SS to Timestamp
const parseDateToTimestamp = (dateStr, timeStr) => {
  const [day, month, year] = dateStr.split('/').map(Number);
  const [hours, minutes, seconds] = timeStr.split(':').map(Number);
  return new Date(year, month - 1, day, hours, minutes, seconds);
};

// Expanded initializeDatabase with diverse data
export const initializeDatabase = async () => {
  // Create diverse products
  await createProduct({ id: 1, name: 'Men Grey Hoodie', price: 49.90, categories: ['clothing', 'men'], description: 'Comfortable hoodie', discount: 10, image: 'path/to/grey-hoodie.jpg' });
  await createProduct({ id: 2, name: 'Women Striped T-Shirt', price: 34.90, categories: ['clothing', 'women'], description: 'Stylish t-shirt', discount: 5, image: 'path/to/striped-tshirt.jpg' });
  await createProduct({ id: 3, name: 'Women White T-Shirt', price: 40.90, categories: ['clothing', 'women'], description: 'Basic white tee', discount: 0, image: 'path/to/white-tshirt.jpg' });
  await createProduct({ id: 4, name: 'Men White T-Shirt', price: 49.90, categories: ['clothing', 'men'], description: 'Classic white shirt', discount: 15, image: 'path/to/men-white-tshirt.jpg' });
  await createProduct({ id: 5, name: 'Women Red T-Shirt', price: 34.90, categories: ['clothing', 'women'], description: 'Bold red tee', discount: 20, image: 'path/to/red-tshirt.jpg' });
  await createProduct({ id: 6, name: 'Men Blue Jeans', price: 59.99, categories: ['clothing', 'men'], description: 'Slim fit jeans', discount: 10, image: 'path/to/blue-jeans.jpg' });
  await createProduct({ id: 7, name: 'Women Black Dress', price: 79.99, categories: ['clothing', 'women'], description: 'Elegant dress', discount: 25, image: 'path/to/black-dress.jpg' });
  await createProduct({ id: 8, name: 'Kids Toy Car', price: 19.99, categories: ['toys', 'kids'], description: 'Remote control car', discount: 5, image: 'path/to/toy-car.jpg' });
  await createProduct({ id: 9, name: 'Sports Shoes', price: 69.99, categories: ['footwear', 'sports'], description: 'Running shoes', discount: 15, image: 'path/to/sports-shoes.jpg' });
  await createProduct({ id: 10, name: 'Laptop Backpack', price: 29.99, categories: ['accessories'], description: 'Durable backpack', discount: 0, image: 'path/to/backpack.jpg' });

  // Create diverse users
  await createUser({ id: 'user1', name: 'Jagannath S.' });
  await createUser({ id: 'user2', name: 'Anand G.' });
  await createUser({ id: 'user3', name: 'Kartik S.' });
  await createUser({ id: 'user4', name: 'Rakesh S.' });
  await createUser({ id: 'user5', name: 'Anup S.' });
  await createUser({ id: 'user6', name: 'Priya K.' });
  await createUser({ id: 'user7', name: 'Suresh M.' });
  await createUser({ id: 'user8', name: 'Neha P.' });
  await createUser({ id: 'user9', name: 'Vikram R.' });
  await createUser({ id: 'user10', name: 'Lakshmi T.' });

  // Create diverse orders with varying dates, times, statuses, and items
  // Assuming current date: 13/08/2025
  // Orders today (13/08/2025)
  await createOrder({ customerId: 'user1', date: '13/08/2025', time: '08:30:00', paymentStatus: 'Paid', items: [{ count: 2, price: 49.90, productId: 1 }, { count: 1, price: 34.90, productId: 2 }] });
  await createOrder({ customerId: 'user2', date: '13/08/2025', time: '10:45:00', paymentStatus: 'Pending', items: [{ count: 3, price: 40.90, productId: 3 }] });
  await createOrder({ customerId: 'user3', date: '13/08/2025', time: '14:20:00', paymentStatus: 'Paid', items: [{ count: 1, price: 49.90, productId: 4 }, { count: 2, price: 34.90, productId: 5 }] });

  // Orders yesterday (12/08/2025)
  await createOrder({ customerId: 'user4', date: '12/08/2025', time: '09:15:00', paymentStatus: 'Paid', items: [{ count: 1, price: 59.99, productId: 6 }] });
  await createOrder({ customerId: 'user5', date: '12/08/2025', time: '11:30:00', paymentStatus: 'Pending', items: [{ count: 4, price: 79.99, productId: 7 }] });
  await createOrder({ customerId: 'user6', date: '12/08/2025', time: '15:45:00', paymentStatus: 'Paid', items: [{ count: 2, price: 19.99, productId: 8 }] });

  // Orders in last 7 days (e.g., 10/08/2025 to 11/08/2025)
  await createOrder({ customerId: 'user7', date: '10/08/2025', time: '13:00:00', paymentStatus: 'Paid', items: [{ count: 1, price: 69.99, productId: 9 }, { count: 3, price: 29.99, productId: 10 }] });
  await createOrder({ customerId: 'user8', date: '11/08/2025', time: '16:10:00', paymentStatus: 'Pending', items: [{ count: 5, price: 49.90, productId: 1 }] });

  // Orders last month (July 2025, e.g., 25/07/2025, 30/07/2025)
  await createOrder({ customerId: 'user9', date: '25/07/2025', time: '12:00:00', paymentStatus: 'Paid', items: [{ count: 2, price: 34.90, productId: 2 }, { count: 1, price: 40.90, productId: 3 }] });
  await createOrder({ customerId: 'user10', date: '30/07/2025', time: '14:30:00', paymentStatus: 'Paid', items: [{ count: 3, price: 49.90, productId: 4 }] });
  await createOrder({ customerId: 'user1', date: '15/07/2025', time: '09:45:00', paymentStatus: 'Pending', items: [{ count: 1, price: 59.99, productId: 6 }, { count: 2, price: 79.99, productId: 7 }] });

  // More orders for diversity in this month (August 2025, earlier days)
  await createOrder({ customerId: 'user2', date: '05/08/2025', time: '10:00:00', paymentStatus: 'Paid', items: [{ count: 4, price: 19.99, productId: 8 }] });
  await createOrder({ customerId: 'user3', date: '07/08/2025', time: '11:15:00', paymentStatus: 'Paid', items: [{ count: 2, price: 69.99, productId: 9 }] });
  await createOrder({ customerId: 'user4', date: '09/08/2025', time: '13:30:00', paymentStatus: 'Pending', items: [{ count: 3, price: 29.99, productId: 10 }] });

  // Additional orders to show hourly differences today
  await createOrder({ customerId: 'user5', date: '13/08/2025', time: '04:00:00', paymentStatus: 'Paid', items: [{ count: 1, price: 49.90, productId: 1 }] });
  await createOrder({ customerId: 'user6', date: '13/08/2025', time: '05:30:00', paymentStatus: 'Paid', items: [{ count: 2, price: 34.90, productId: 2 }] });
  await createOrder({ customerId: 'user7', date: '13/08/2025', time: '07:45:00', paymentStatus: 'Pending', items: [{ count: 1, price: 40.90, productId: 3 }] });
  await createOrder({ customerId: 'user8', date: '13/08/2025', time: '09:00:00', paymentStatus: 'Paid', items: [{ count: 3, price: 49.90, productId: 4 }] });
  await createOrder({ customerId: 'user9', date: '13/08/2025', time: '11:15:00', paymentStatus: 'Paid', items: [{ count: 2, price: 34.90, productId: 5 }] });
  await createOrder({ customerId: 'user10', date: '13/08/2025', time: '13:30:00', paymentStatus: 'Pending', items: [{ count: 1, price: 59.99, productId: 6 }] });
  await createOrder({ customerId: 'user1', date: '13/08/2025', time: '15:45:00', paymentStatus: 'Paid', items: [{ count: 4, price: 79.99, productId: 7 }] });
  await createOrder({ customerId: 'user2', date: '13/08/2025', time: '17:00:00', paymentStatus: 'Paid', items: [{ count: 2, price: 19.99, productId: 8 }] });
};

// Run the initialization (call this function where needed, e.g., on app startup or button click)
// initializeDatabase();