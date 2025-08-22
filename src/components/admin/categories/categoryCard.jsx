import categories_img from '../../../assests/imgs/categories'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { setSelectedCategory } from '../../../features/categorySlice';
import { getProductsOfCateogry } from '../../../services/adminServices/categoryService';


const CategoryCard = (props) =>{
  const navigator = useNavigate();
  const dispatch = useDispatch();
  const {id, name, itemCount, codeImg} = props.category
  // console.log('check category in categoryCard, ', name, itemCount, codeImg);

  const handleClickCategory = () =>{
    navigator(`${id}`)
  }
  return(
    <div className="container7" onClick = {handleClickCategory}>
      <Card className="category-card w-60 shadow-xl rounded-md flex flex-col justify-between " >
            <CardHeader>
                <img src={categories_img[codeImg]} alt={name} className="h-48" />
            </CardHeader>
            <CardContent>
                <CardTitle>{name}</CardTitle>
                <CardDescription>{itemCount}</CardDescription>
            </CardContent>
        </Card>
    </div>
  )
}


export default CategoryCard;