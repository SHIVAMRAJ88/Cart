import React from 'react'
import { useOutletContext } from 'react-router-dom';
import { useState , useEffect } from 'react'

export default function Cart()
{
    const { cart, setCart } = useOutletContext();

    const increaseQty = (id) => {
        const newCart =  cart.map(item=>item.id===id ? {...item , quantity : item.quantity?item.quantity+1:2} : item);
        setCart(newCart);
    };
    const decreaseQty = (id) => {
      const targetItem = cart.find(item=>item.id===id);
      if(targetItem){
        if(targetItem.quantity===1)
        {
          const newCart = cart.filter(item=>item.id!==id);
          setCart(newCart);
        }
        else {
            const newCart = cart.map(item => {
                if (item.id === id) {
                    return { ...item, quantity: item.quantity - 1 };
                } else {
                    return item;
                }
            });
            setCart(newCart);
        }
      }
    };

const totalPrice = cart.reduce((total, item) => total + (Math.floor(item.price * 100) * (item.quantity || 1)), 0);  
    return(
        <div>
          <h1>Total Items in Cart: {cart.length}</h1>

          <div style={{ padding: '20px' }}>
        <h2>Your Cart</h2>
      
      {cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        <div>
            {cart.map((item, index) => (
            <div key={index} style={{ borderBottom: '1px solid #ddd', marginBottom: '10px' }}>
            <img src={item.thumbnail} alt={item.title} className='w-full h-40 object-contain bg-white' />
            <h4>{item.name}</h4>
            <div className='justify-center flex items-center gap-[15px] my-[10px]'>
            <button  onClick={() => decreaseQty(item.id) }>-</button>
            <span>{item.quantity || 1}</span> 
            <button onClick={() => increaseQty(item.id)}>+</button>
            </div>
            <p>Price: ₹{Math.floor(item.price*100)}</p>
            </div>
          ))}

          <hr />
          <h3>Total Bill: ₹{totalPrice}</h3>
        </div>
      )}
    </div>
  

        </div>
    )
}

