import { db } from "../firebase-config"
import { doc, setDoc } from "firebase/firestore";
import { addCate, updateCate } from "./adminServices/categoryService";

const productsInit = [
    { id: 1, name: 'Sample Product', description: 'This is a sample product.', price: 19.99 },
    { id: 2, name: 'Another Product', description: 'This is another product.', price: 29.99 },
    { id: 3, name: 'Third Product', description: 'This is the third product.', price: 39.99 },
    { id: 4, name: 'Fourth Product', description: 'This is the fourth product.', price: 49.99 },
    { id: 5, name: 'Fifth Product', description: 'This is the fifth product.', price: 59.99 },
    { id: 6, name: 'Sixth Product', description: 'This is the sixth product.', price: 69.99 },
    { id: 7, name: 'Seventh Product', description: 'This is the seventh product.', price: 79.99 },
    { id: 8, name: 'Eighth Product', description: 'This is the eighth product.', price: 89.99 },
    { id: 9, name: 'Ninth Product', description: 'This is the ninth product.', price: 99.99 },
    { id: 10, name: 'Tenth Product', description: 'This is the tenth product.', price: 109.99 },
    { id: 11, name: 'Eleventh Product', description: 'This is the eleventh product.', price: 119.99 },
    { id: 12, name: 'Twelfth Product', description: 'This is the twelfth product.', price: 129.99 },
    { id: 13, name: 'Thirteenth Product', description: 'This is the thirteenth product.', price: 139.99 },
    { id: 14, name: 'Fourteenth Product', description: 'This is the fourteenth product.', price: 149.99 },
    { id: 15, name  : 'Fifteenth Product', description: 'This is the fifteenth product.', price: 159.99 },
    { id: 16, name: 'Sixteenth Product', description: 'This is the sixteenth product.', price: 169.99 },
    { id: 17, name: 'Seventeenth Product', description: 'This is the seventeenth product.', price: 179.99 },
    { id: 18, name: 'Eighteenth Product', description: 'This is the eighteenth product.', price: 189.99 },
  ]
export const pushProductInfo = async() => {
  const push = () =>{
    productsInit.map(async (item) => {
      try {
        const productDocRef = doc(db, "products", item.id.toString());
        await setDoc(productDocRef, item);
        // console.log("Product added successfully:", item);
        console.log("Document ID:", productDocRef.id);
        console.log("Document data:", productDocRef);

      } catch (error) {
        console.error("Error adding product:", error);
      }
    });
  }
  push();
}

const categoriesInit = [
    {
      id: '1',
      name: "Accessories",
      itemCount : '23',
      codeImg: 101
    },
    {
      id: '2',
      name: "Casual Clothes",
      itemCount : '32',
      codeImg: 102
    },
    {
      id: '3',
      name: "Cotton Clothes",
      itemCount : '21',
      codeImg: 103
    },
    {
      id: '4',
      name: "Hats",
      itemCount : '12',
      codeImg: 104
    },
]

export const pushCategories = async() => {
  for (const category of categoriesInit) {
    const { id, ...categoryData } = category;

    try {
      console.log("DA CALL PUSHCATEGORIES FUNC!!!!!!!!!");
      await addCate(categoryData);
      console.log("Added category:", categoryData);

    } catch (error) {
      // console.log("Adding failed, trying update for:", categoryData);
      // await updateCate(categoryData, id);
      console.error("Error adding category:", error);
    }
  }
};