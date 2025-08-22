import { db } from "../firebase-config"
import { doc, setDoc, getDocs, collection, getDoc, addDoc } from "firebase/firestore";
import { createAsyncThunk } from '@reduxjs/toolkit';
import { auth } from "../firebase-config";

export const getCart = createAsyncThunk  (
  'cart/getCart',
  async (uid) => {
    try {
      // Fetch all cart from the "users/uid/cart" collection in Firestore
      const cartCollectionRef = collection(db, `users/${uid}/cart`);
      const data = await getDocs(cartCollectionRef);
      const itemsInfo = await Promise.all(
        data.docs.map(async(item) => {
          console.log("Item data:", item.data());

          const docRef = doc(db, 'products', item.data().productId);
          const iteminfo = await getDoc(docRef);
          console.log("Item info:", iteminfo.data());
          const res = {...iteminfo.data(), id: item.id, productId: item.data().productId, count: item.data().count};
          console.log("Item with product info:", res);

          return res
        })
      );
      console.log("Cart fetched successfully:", itemsInfo);
      return itemsInfo || [];

    } catch (error) {
      console.error("Error fetching item of cart:", error);
      throw error;
    }
  }
);


export const addToCart = createAsyncThunk (
  'cart/addToCart',
  async ({productId, count}) => {
  try {
        console.log("UID ????????????:");

    // Lấy uid từ người dùng hiện tại
    const user = auth.currentUser;
    if (!user) {
      throw new Error("Người dùng chưa đăng nhập");
    }
    const uid = user.uid;


    // Check if the product already exists in the cart
    const cartSnapshot = await getDocs(collection(db, `users/${uid}/cart`));
    console.log("Cart snapshot:", cartSnapshot.docs);

    const isExist = cartSnapshot.docs.find(doc => doc.data().productId === productId);
    console.log("Existing cart item:", isExist);
    let res = {};
    let countToUpdate = count;
    let productInfo = {};
    if (isExist) {
      console.log('xem isExist ????????????????????????????????', isExist);
      const docRef = doc(db, `users/${uid}/cart`, isExist.id);
      // If the product already exists in the cart, update the count
      countToUpdate = isExist.data().count + count;
      await setDoc(docRef, { count: countToUpdate , productId: isExist.data().productId});
      console.log("Cart item updated:", res);
    } else {
      // If the product does not exist, add it to the cart
      console.log('co uid ko????????????????????????????????????', uid);

      const newDocRef = collection(db, `users/${uid}/cart`);
      console.log("checkkkkkkk", productId, count);

      res = await addDoc(newDocRef, { productId, count });
      console.log("New cart item added:", res);
      // Fetch the product details to include in the cart item
      const docRef = doc(db, 'products', productId);
      const productDoc = await getDoc(docRef);
      console.log("Product details:", productDoc.data());
      productInfo = productDoc.data();
      console.log("New cart item with product details:", res);
    }
    console.log("Product count updated in cart successfully");
    console.log("Product added to cart successfully");
    console.log("countToUpdateeeeeeeeeeeeeeeeeeeeee:", countToUpdate);

    return {
      id: isExist? isExist.id : res.id,
      productId,
      count: countToUpdate,
      isExist: isExist ? true : false,
      productInfo
    }
  } catch (error) {
    console.error("Error adding product to cart:", error);
  }
}
)


export const updateCartItem = async (uid, itemId, count) => {
  try {
    const itemRef = doc(db, `users/${uid}/cart`, itemId);
    await setDoc(itemRef, { count }, { merge: true });
    console.log("Cart item updated successfully");
  } catch (error) {
    console.error("Error updating cart item:", error);
  }
}