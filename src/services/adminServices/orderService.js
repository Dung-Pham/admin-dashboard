import { createAsyncThunk } from "@reduxjs/toolkit";
import { collection, getDocs, doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase-config";

const getUserById = async (userId, { rejectWithValue }) => {
  try {
    const userDoc = await getDoc(doc(db, "users", userId));
    return userDoc.exists() ? userDoc.data() : null;
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    return rejectWithValue("Lỗi khi lấy thông tin người dùng");
  }
};

const getProductById = async (productId) => {
  try {
    const productDoc = await getDoc(doc(db, "products", productId));
    return productDoc.exists() ? productDoc.data() : { name: "Unknown" };
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return { name: "Unknown" };
  }
};

export const getAllOrders = createAsyncThunk(
  "orders/getAllOrders",
  async (_, { rejectWithValue }) => {
    try {
      const ordersRef = collection(db, "orders");
      const ordersSnap = await getDocs(ordersRef);

      const ordersData = await Promise.all(
  ordersSnap.docs.map(async (orderDoc) => {
    const orderData = { id: orderDoc.id, ...orderDoc.data() };
    const { createdAt, ...filteredOrderData } = orderData;
    const userData = await getUserById(filteredOrderData.customerId, { rejectWithValue });

    const itemsRef = collection(db, `orders/${orderDoc.id}/items`);
    const itemsSnap = await getDocs(itemsRef);
    const itemsData = await Promise.all(
      itemsSnap.docs.map(async (itemDoc) => {
        const itemData = { id: itemDoc.id, ...itemDoc.data() };
        const productData = await getProductById(itemData.productId);
        return {
          ...itemData,
          productName: productData.name,
        };
      })
    );

    const totalPrice = itemsData.reduce(
      (sum, item) => sum + (item.price || 0) * (item.count || 0),
      0
    );

    return {
      ...filteredOrderData,
      customerName: userData?.name || userData?.userName || "Unknown", // Kiểm tra cả name và userName
      customerEmail: userData?.email || "N/A",
      items: itemsData,
      totalPrice,
    };
  })
);

      return ordersData;
    } catch (error) {
      console.error("Error get all orders from getAllOrders func:", error);
      return rejectWithValue(error.message || "Lỗi khi lấy danh sách đơn hàng");
    }
  }
);

export const updateOrderField = createAsyncThunk(
  "orders/updateOrderField",
  async ({ orderId, field, value }, { rejectWithValue }) => {
    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, { [field]: value });
      const updatedDoc = await getDoc(orderRef);
      const updatedOrder = { id: updatedDoc.id, ...updatedDoc.data() };
      // Loại bỏ createdAt nếu có
      const { createdAt, ...filteredOrderData } = updatedOrder;
      return filteredOrderData;
    } catch (error) {
      return rejectWithValue(error.message || "Lỗi khi cập nhật đơn hàng");
    }
  }
);