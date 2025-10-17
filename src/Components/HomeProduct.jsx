import React from 'react';

const HomeProduct = ({ product }) => {
    return (
        <div className="card bg-base-100 drop-shadow-xl hover:scale-105 transition ease-in ">
            <figure className=''>
                <img className='h-64 w-full object-cover object-center'
                    src={product.image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title"> {product.name} </h2>
                <div className='flex justify-between'>
                    <p className='bg-green-200 px-1 rounded-lg font-medium max-w-fit'>{product.category}</p>
                    <p className='bg-gray-200 px-1 rounded-lg font-medium max-w-fit'>${product.price} </p>
                </div>
                <p className='my-3 bg-gray-100 py-2 px-1 rounded-lg'>{product.description} </p>
                <div className="card-actions ">
                    <button className=" bg-green-500 btn rounded-xl">Add to Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default HomeProduct;