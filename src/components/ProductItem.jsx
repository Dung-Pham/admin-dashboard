import React from 'react';
import { useDispatch } from 'react-redux';
import { Button } from "@/components/ui/button"
import { IconShoppingCart } from "@tabler/icons-react"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import imgTest from '../assests/imgs/products/image Product.png'
import { toast } from "sonner"
import { addToCart } from '../services/cartService';


const ProductItem = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        console.log("Adding to cart:", product);

        dispatch(addToCart({productId: product.id, count : 1}));
        toast('Added to cart', {
                description: `${product.name} has been added to your cart.`,
                duration: 2000,
                icon: '🛒'
            }
        )
    };

    return (
        <Card className="product-item w-60 shadow-xl rounded-md flex flex-col justify-between " >
            <CardHeader>
                <img src={imgTest} alt={product.name} className="h-48" />
            </CardHeader>
            <CardContent>
                <CardTitle>{product.name}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
                <p>Price: ${product.price}</p>
            </CardContent>
            <CardFooter className="flex-col gap-2">
                <Button variant="outline" size="sm" onClick={handleAddToCart}>
                    <IconShoppingCart /> Add to Cart
                </Button>
            </CardFooter>
        </Card>

    );
};

export default ProductItem;