import React from 'react'
import { useState , useEffect } from 'react'
import {Link} from 'react-router-dom'
import { useOutletContext } from 'react-router-dom';

function Commerce()
{
    const [data,setData] = useState([]) 
    // const [cart,setCart] = useState([])
    const { cart, setCart } = useOutletContext();
    const [quantity , setQuantity] = useState([]) 
    //  yaha par data products hoga
    useEffect(() => {
        fetch('https://dummyjson.com/products?limit=10000')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            setData(data.products)
        })

    } , []);

    const handleAddToCart = (product) => {
        console.log("Item has clicked:", product.id);
        
        setCart([...cart, product]); 
        
        alert(`${product.title} item added to cart`);
    };
    
    return(
        <div className='text-center m-4 bg-white-700 text-3xl'>
            <h1 className='text-white bg-red-700 rounded-full'>Products List</h1>

            <span
                    // to="/cart" 
                    className="mx-150 bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 l flex items-center gap-2"
                >
                    No of Items in Cart 
                    <span className="bg-white text-blue-600 px-2 rounded-full text-sm font-bold">
                        {cart.length}
                    </span>
                </span>
        <div className="flex flex-wrap justify-center gap-6 p-4">
                {
                        data.map((item) => (
                            <div key={item.id} className='w-72 p-4 border rounded-xl  bg-white'>
                            <img src={item.thumbnail} loading="eager" alt={item.title} className='w-full h-40 object-contain bg-white' />
                            <h2 className='text-xl font-bold mt-2 text-green-600'>{item.title}</h2>
                            <p className='text-red-700'>Price: ₹{Math.floor(item.price*100)}</p>
                           <button 
                            onClick={() => handleAddToCart(item)} 
                            className="mt-4 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-all"
                            >
                        Add to Cart
                    </button>
                            
                            </div>

                        ))}
            </div>
        </div>
    )


}

export default Commerce



