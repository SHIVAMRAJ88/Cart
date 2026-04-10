import React from 'react'
import { Link } from 'react-router-dom';

export default function Home(){
    return(
        <div className='h-screen w-full bg-gray-50 flex flex-col justify-center items-center p-4'>
            <div className='mb-6 flex flex-col items-center'>
                <img src="/logo.png" className='w-auto h-64 md:h-80 object-contain mb-8 mx-auto'/>
                <h1 className='text-4xl font-bold text-blue-400 mb-4'>Welcome to SlipCart</h1>

                <Link 
            to="/comm" 
            className="bg-orange-600 text-white px-8 py-3 rounded-full text-xl font-semibold hover:bg-orange-700 transition-all shadow-lg"
            >
        Start Shopping
      </Link>
            </div>
        </div>
    )
}


