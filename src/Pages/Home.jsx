import React, { PureComponent } from 'react';
import { Link } from 'react-router';
import HomeProduct from '../Components/HomeProduct';
import useProducts from '../Hooks/useProducts';

const Home = () => {
    const [products] = useProducts()
    const featureProducts = products.slice(0, 6);
    console.log(featureProducts)
    return (
        <>
        <div className='flex justify-between items-center'>
            <h1 className='text-xl font-medium'>Featured Products</h1>
            <Link className='btn' to='/products'>See all Products</Link>

        </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md: py-4'>
                {
                    featureProducts.map(product => <HomeProduct product={product} key={product.id} />)
                }
            </div>
        </>
    );
};

export default Home;