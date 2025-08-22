import { db } from "../../firebase-config"
import { doc, setDoc, getDocs, collection, getDoc, addDoc,serverTimestamp, query, orderBy, limit, deleteDoc, where} from "firebase/firestore";
import { createAsyncThunk } from '@reduxjs/toolkit';
import { auth } from "../../firebase-config";
import {getUID} from "../../utils/helpers/authHelper"
import {getProductById} from '../../services/productService';

// import {getUID} from "../../utils/helpers/authHelper"
import { dateTimeVN } from "../../utils/formattings";
export const getAllCategories = createAsyncThunk(
  'categories/getAllCategories',
  async () => {
    try {

      const categoryRef = collection(db, 'categories');
      const data = await getDocs(categoryRef);
      console.log("Categories data fetched successfully:", data);
      const listData = data.docs.map((doc) =>(
        {
          ...doc.data(),
          id: doc.id,
          // convert Firestore Timestamp -> ISO string
          createdAt: data.createdAt?.toDate().toISOString() || null,
        }
      ))
      console.log("Categories fetched successfully:", listData);
      return listData || [];

    } catch (error) {

      console.log("Error fetching categories:", error);
      throw error;

    }
  }
)



export const getCodeOfImg = async (typeImg) => {
    try {
      // logic send file to the server
      // demo with firestore metadata codeImg
      // demo with saving to products folder with name is codeImg
      const uid = getUID()
      console.log("Day la UID from getCodeImg func, ", uid);

      const q = query(
        collection(db, `images/${uid}/${typeImg}`),
        orderBy("createdAt", "desc"),
        limit(1)
      )
      let latestCode = "100"
      const querySnapshot = await getDocs(q)
      console.log('check querySnapshot, ', querySnapshot);

     if (querySnapshot.empty) {
        console.log('⚠️ Không có document nào được trả về!');
      } else {
        console.log('✅ Có document, số lượng:', querySnapshot.size);
        querySnapshot.forEach(doc => {
          console.log('ID:', doc.id, 'DATA:', doc.data());
        });
}

      try {
        latestCode = querySnapshot.docs[0].id;
        console.log('DAY LA LATEST INDEX FROM getCodeOfImg, ', latestCode);
      } catch (error) {
        console.log('ko cos cai nao ton tai from getCodeOfImg func', error);
      }
      console.log('CURRENT LATESTID from getCodeOfImg func, ', latestCode);
      return latestCode
    } catch (error) {
      console.log("Error get codeImg from getCodeOfImg func:", error);
      throw error
    }
  }


// export const saveImgToServer = async (file, codeImg, typeImg) => {
//   try {
//     // can co backend

//   } catch (error) {
//     console.log("Error save images to server:", error);
//     throw error;
//   }
// }


export const getLatestCategoryId = async() =>{
  try {
    const q = query(
      collection(db, "categories"),
      orderBy("createdAt", "desc"),
      limit(1)
    )
    const querySnapshot = await getDocs(q)
    let latestId = "0"
    try {
        latestId = querySnapshot.docs[0].id;
      console.log('DAY LA LATEST INDEX FROM GETLATESTCATEGORYID, ', latestId);
    } catch (error) {
      console.log('ko cos cai nao ton tai', error);

      // throw error
    }
    console.log('CURRENT LATESTID, ', latestId);

    return latestId;
  } catch (error) {
    console.log("Error from getLastCategoryId func:", error);
    throw error;
  }
}

export const setImg = async(codeImg, typeImg) =>{
  try {
    const uid = getUID()
    console.log('check codeImg & typeImg in setImg func, ', codeImg, typeImg);

    const docRef = doc(db, `images/${uid}/${typeImg}`, codeImg.toString())
    const res = await setDoc(docRef, {createdAt: serverTimestamp()})
    console.log("Image added successfully:", res);
  } catch (error) {
    console.log("Error from setImg func:", error);
    throw error
  }
}
export const addCategory = createAsyncThunk(
  'categories/addCategory',
  async (category, thunkAPI) => {
    try {
      const createdAt = serverTimestamp()
      const latestCode = Number((await getCodeOfImg('category'))) + 1;
      await setImg(latestCode,'category')
      const latestId = Number(await getLatestCategoryId()) + 1;
      console.log("latestId is: ", latestId);
      const categoryObj = {...category, createdAt: createdAt, codeImg: latestCode.toString()}
      const {file, ...categoryData } = categoryObj
      console.log('check data before addCategory to db,', categoryData);

      const docRef = doc(db, 'categories', latestId.toString())
      const res =  await setDoc(docRef, categoryData)
      console.log("Category added successfully:", res);
      const reFetchData = await thunkAPI.dispatch(getAllCategories())
      console.log("ReFetch data from addCategory Func", reFetchData);
      return reFetchData.payload;

    } catch (error) {
      console.log("Error adding category:", error);
      throw error
    }
  }
)


export const updateCategory = createAsyncThunk(
  'categories/updateCategory',
  async ({category, id},thunkAPI) => {
    try {
      const categoryData = {...category}
      const docRef = doc(db, 'categories', id);
      const res = await setDoc(docRef, categoryData);
      console.log("Category updated successfully:", res);
      // re-fetch categoyList
      const categoryList =  await thunkAPI.dispatch(getAllCategories())
      console.log("DAY LA CATEGORYLIST AFTER UPDATE, ", categoryList);

      return categoryList.payload
    } catch (error) {
      console.log("Error updating category:", error);
      throw error
    }
  }
)


export const addCate = async(category) =>{
  try {
    // console.log('LATEST BEFORE PLUS 1 IS, ', getLatestCategoryId());

      const latestId = Number(await getLatestCategoryId()) + 1
      console.log("latestId is: ", latestId);
      const categoryData = {...category, createdAt: serverTimestamp()}
      const docRef = doc(db, 'categories', latestId.toString())
      const res =  await setDoc(docRef, categoryData)
      console.log("Category added successfully:", res);
    } catch (error) {
      console.log("Error adding category:", error);
      throw error
    }
}


export const updateCate = async(category,id) =>{
  try {
      const categoryData = {...category}
      const docRef = doc(db, 'categories', id);
      const res = await setDoc(docRef, categoryData);
      console.log("Category updated successfully:", res);
      // re-fetch categoyList
      const categoryList = getAllCategories()
      return categoryList
    } catch (error) {
      console.log("Error updating category:", error);
      throw error
    }
}

// export const getProductsOfCateogry = createAsyncThunk(
//   'categories/getProductsOfCateogry',
//   async (id) => {
//     try {
//       console.log("DANG GET PRODUCTOFCATEGORY");

//       const docRef = collection(db, `categories/${id}/productsOfCategory`);
//       const data = await getDocs(docRef) || [];
//       console.log("list products of category fetched successfully:", data);
//       const listProduct = await Promise.all(data.docs.map((product) => getProductById(product.id)));
//       console.log("THIS IS LISTPRODUCT, ", listProduct);
//       return listProduct
//     } catch (error) {
//       console.log("Error get products of category from getProductsOfCateogry func: ", error);
//       throw error;
//     }
//   }
// )

export const getProductsOfCateogry = createAsyncThunk(
  "categories/getProductsOfCateogry",
  async (categoryId) => {
    try {
      console.log("DANG GET PRODUCTOFCATEGORY");

      const q = query(
        collection(db, "products"),
        where("categories", "array-contains", categoryId)
      );

      const querySnapshot = await getDocs(q);
      const listProduct = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      console.log("THIS IS LISTPRODUCT, ", listProduct);
      return listProduct;
    } catch (error) {
      console.log("Error get products of category:", error);
      throw error;
    }
  }
);

export const removeProductOfCategory = createAsyncThunk(
  'categories/removeProductOfCategory',
  async ({categoryId, productId}, thunkAPI ) => {
    try {
      const docRef = doc(db, `categories/${categoryId}/productsOfCategory`, productId.toString())
      await deleteDoc(docRef)
      console.log(`Product with ID ${productId} deleted from category ${categoryId} successfully.`);

      const newListProduct = await thunkAPI.dispatch(getProductsOfCateogry(categoryId))
      console.log("Get newListProduct after remove a product", newListProduct);
      return newListProduct;
    } catch (error) {
      console.log("Error remove product of category from removeProductOfCategory func: ", error);
      throw error
    }
  }
)