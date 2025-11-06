import React, { useState } from 'react'
import { IoMdClose } from 'react-icons/io'

import { useNavigate } from 'react-router-dom'

const CartDrawer = ({drawerOpen,toggleCartDrawer}) => {

    const navigate=useNavigate()

    const handleCheckout=()=>{
        navigate("/checkout")

    }

 
  return (
    <div className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:[30rem] h-full bg-white shadow-lg transform transition-transform duration-300 *
    flex flex-col z-50 ${drawerOpen ? "translate-x-0": "translate-x-full"}`}>
        {/**close button */}

        <div className='flex justify-end p-4'>
            <button onClick={toggleCartDrawer}>
                <IoMdClose className='h-5 w-5 text-gray-400'/>
            </button>
        </div>
        {/**cart content with scrollable area */}

        <div className='flex-grow p-4 overflow-y-auto'>
            <h3 className='text-xl font-semibold mb-4'>your cart</h3>

        </div>

        {/** checkout button bottom*/}
        <div className='p-4 bg-white sticky bottom-0'>
            <button onClick={handleCheckout} className='w-full bg-black text-white py-3 font-semibold hover:bg-gray-900 transition'>checkout</button>
            <p className='text-sm tracking-tighter text-gray-600 mt-3 text-center'>shipping fee,taxes calculated at checkout</p>
        </div>
      
    </div>
  )
}

export default CartDrawer
