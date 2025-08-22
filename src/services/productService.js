import { db } from "../firebase-config"
import { doc, setDoc, getDocs, collection, getDoc, deleteDoc, updateDoc } from "firebase/firestore";
import { createAsyncThunk } from '@reduxjs/toolkit';

export const getAllProducts = createAsyncThunk  (
  'products/getAllProducts',
  async () => {
    try {
      // Fetch all products from the "products" collection in Firestore
      const productsCollectionRef = collection(db, "products");
      const data = await getDocs(productsCollectionRef);
      return data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  }
);


export const getProductById = createAsyncThunk(
  'products/getProductById',
  async (productId, thunkAPI) => {
    try {
      console.log("GET PRODUCT INFO");

      const docRef = doc(db, "products", productId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        console.log("Product data:", docSnap.data());
        return docSnap.data();
      } else {
        console.log("No such product with id: ", productId);
        return null;
      }
    } catch (error) {
      console.log("Error get product by id from getProductById func, ", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const removeProduct = createAsyncThunk(
  'products/removeProduct',
  async (id,thunkAPI) => {
    try {
      console.log("DAY LA ID product can xoa: ", id);

      const docRef = doc(db, `products`, id.toString())
      await deleteDoc(docRef)
      console.log(`the ${id} product was removed from this universe successfully`);
      const newListProduct = await thunkAPI.dispatch(getAllProducts())
      console.log("Get newListProduct after remove one from the universe", newListProduct.payload);

      return newListProduct.payload
    } catch (error) {
      console.log("Error remove product ", id, "from this universe");
      throw error
    }
  }
)

export const saveProductInfo = createAsyncThunk(
  'products/saveProductInfo',
  async ({id,changes}, thunkAPI) => {
    try {
      if (!id || Object.keys(changes).length === 0) return;
      const ref = doc(db, "products", id);
      await updateDoc(ref, changes);
      console.log('Saved product info successfully');
      const productInfo = await thunkAPI.dispatch(getProductById(id))
      console.log('get product info after update, ', productInfo);

      return productInfo
    } catch (error) {
      console.log('Error save product info, ', error);
      throw error
    }
  }

)


export const getNextProductId = async() => {
  const querySnapshot = await getDocs(collection(db, "products"));

  let maxId = 0;
  querySnapshot.forEach(doc => {
    const idNum = Number(doc.data().id);
    if (!isNaN(idNum) && idNum > maxId) {
      maxId = idNum;
    }
  });

  return maxId + 1;
}


export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (product) => {
    try {
      const newId = await getNextProductId()
      await setDoc(doc(db, "products", String(newId)), {
        id: newId, // field id
        ...product, // các field còn lại
      });
      console.log(`Created product with id ${newId}`);
      return { id: newId, ...product };
    } catch (error) {
      console.log('Error create product from createProduct service, ', error);
      throw error
    }
  }
)