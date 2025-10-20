import React from 'react'
import CartProducts from '../Components/CartProducts'
import Payment from '../Components/Payment'

function Cart() {
  return (
    <div className='cart-container'>
      <CartProducts/>
       <Payment />   
    </div>
  )
}

export default Cart