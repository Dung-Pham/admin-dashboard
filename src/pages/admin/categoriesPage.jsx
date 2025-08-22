
import { useEffect } from "react";
import CategoryCard from "../../components/admin/categories/categoryCard";
import { useDispatch, useSelector } from "react-redux";
import { addCategory, getAllCategories } from "../../services/adminServices/categoryService";
import { pushCategories } from "../../services/pushProductInfo";
import { Button } from "@/components/ui/button";
import { AddCategoryCard } from "../../components/admin/categories/addCategoryCard";
const CategoriesPage = () =>{
  const dispatch = useDispatch();
  const {categoryList, loading, error} = useSelector((state) => state.categories)
  console.log('day la categories in categoriesPage', categoryList);
  // useEffect(() => {
  //     pushCategories();
  //   }, []);

  useEffect(()=>{
    try {
      dispatch(getAllCategories())
      console.log('Fetching cart data...');
    } catch (error) {
      console.log('error fetch category from categoriesPage', error);
      throw error;
    }
  },[dispatch])

  if (loading) return <div>Loading product...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <div className="flex flex-row justify-between">
        <h1>Categories</h1>
        <AddCategoryCard/>
      </div>
      <div className=" flex flex-row flex-wrap gap-5">
        {/* --------------------Categories management-------------------- */}
        {categoryList.map((category) => <CategoryCard key ={category.id} category = {category} />)}

      </div>
    </>

  )
}

export default CategoriesPage;