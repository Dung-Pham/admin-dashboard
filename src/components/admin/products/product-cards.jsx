import products_img from "../../../assests/imgs/products";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { removeProductOfCategory } from "../../../services/adminServices/categoryService";
import {removeProduct} from "../../../services/productService"
import { RemoveButton } from "../cards/action-button";
import { useNavigate } from "react-router-dom";

export const RemoveProduct = ({product}) =>{
  const dispatch = useDispatch()
  const handleRemoveProduct = () => {
    console.log("PRODUCT CAN XOA LUC NAY, ", product);

    dispatch(removeProduct(product.id));
    toast('Product removed from universe', {
      description: `${product.id} has been removed from this universe.`,
      duration: 2000,
      icon: '🗑️'
    });
    console.log('Removing product:', product.id);
  };

  return <RemoveButton handleRemoveItem={handleRemoveProduct} />;

}

const RemoveProductOfCategory = ({product, categoryId}) =>{
  const dispatch = useDispatch();
  const handleRemoveProduct = () => {
    dispatch(removeProductOfCategory({productId: product.id, categoryId: categoryId}));
    toast('Product removed from category', {
      description: `${product.name} has been removed from this category.`,
      duration: 2000,
      icon: '🗑️'
    });
    console.log('Removing product:', product.id);
  };

  return <RemoveButton handleRemoveItem={handleRemoveProduct} />;
}

export const ProductShortCard = ({product, categoryId}) =>{
  const navigate = useNavigate()
  const {name, code} = product
  return(
    <div className="container2 flex flex-row justify-between ">
      <img src={products_img[code]}></img>
      <p>{name}</p>
      <Button onClick = {() => navigate(`/dashboard/products/${product.id}`)}>edit</Button>
      <RemoveProductOfCategory product = {product} categoryId = {categoryId}/>
    </div>
  )
}

const ProductBox = ({name, categoryId, code}) =>{

  return(
    <>
      <img src={products_img[code]}></img>
      <div>
            <p>{name} </p>
            <p>{categoryId}</p>
      </div>
    </>
  )
}
export const ProductLongCard = ({product}) =>{
  const {name, code, categoryId, count, color, price, rate} = product
  console.log(product);

  return(
    <>
        <td><input type="checkbox" name="" id="" /></td>
        <td><ProductBox name={name} categoryId={categoryId} code={code}/></td>
        <td>{count}</td>
        <td>{color}</td>
        <td>{price}</td>
        <td>{rate}</td>
    </>
  )
}