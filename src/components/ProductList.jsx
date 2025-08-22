import React from 'react';
import { useSelector } from 'react-redux';
import ProductItem from './ProductItem';
import { getAllProducts } from '../services/productService';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const ProductList = () => {
    const dispatch = useDispatch();
    // Fetch products when the component mounts
    const {products, loading, error} = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(getAllProducts());
    }, [dispatch]);

    if (loading) return <div>Loading products...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <ul className=' flex gap-10 flex-wrap'>
                {products.map((product) => (
                    <ProductItem key={product.id} product={product} />
                ))}
            </ul>
        </div>
    );
};

export default ProductList;