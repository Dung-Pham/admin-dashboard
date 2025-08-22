import {ProductShortCard} from "../products/product-cards";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getProductsOfCateogry } from "../../../services/adminServices/categoryService";
import { useNavigate } from "react-router-dom";
const ProductsCategory = ({id}) =>{
  const dispatch = useDispatch()
  const listProduct = useSelector((state) => state.categories.productListOfSelectedCategory) || []
  const loading = useSelector((state) => state.categories.loading)
  const navigate = useNavigate()
  console.log('listProduct, ', listProduct);

  // const listProducts = [
  //   {
  //     name: 'Women Striped T-Shirt',
  //     code: '1090001',
  //   },
  //   {
  //     name: 'Women White T-Shirt',
  //     code: '1090002',
  //   },
  //   {
  //     name: 'Women White T-Shirt',
  //     code: '1090003',
  //   },
  //   {
  //     name: 'Women Black Dress',
  //     code: '1090004',
  //   },
  //   {
  //     name: 'Women Striped T-Shirt',
  //     code: '1090005',
  //   },
  //   {
  //     name: 'Women White T-Shirt',
  //     code: '1090006',
  //   },
  //   {
  //     name: 'Women White T-Shirt',
  //     code: '1090007',
  //   },
  //   {
  //     name: 'Women Black Dress',
  //     code: '1090008',
  //   },
  // ]
  useEffect(() =>{
    dispatch(getProductsOfCateogry(id))
  },[id, dispatch])
  if (loading) return <div>Loading products of category...</div>;
  if (!listProduct || listProduct.length === 0) {
    return <div>No products found</div>;
  }
  return(
    <div className="container1">
      {/* <h2>Products </h2> */}
      <p className="text-sm text-gray-600">Products <span className="text-gray-900 font-medium">{listProduct.length}</span></p>
      {listProduct.map((product) => <ProductShortCard key = {product.id} product={product} categoryId={id}/>)}
      <Button onClick = {() =>navigate(`/dashboard/products/add?categoryId=${id}`)}>Add Product</Button>
    </div>
  )
}

export default ProductsCategory;