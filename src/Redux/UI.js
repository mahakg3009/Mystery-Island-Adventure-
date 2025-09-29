import React from 'react'
import {useDispatch, useSelector} from 'react-redux';
import {addToCart} from './Cartaction';
import { removeFromCart } from './Cartaction';
const UI = () => {
   const dispatch=useDispatch();
   const cartdata=useSelector((state)=>state.item); 
    const product=[
        {id:1,productname:"car",price:1000000},
        {id:2,productname:"Bike",price:345678},
        {id:3,productname:"Mobile",price:10000}
      ]
      console.log(cartdata);
      const isInCart=(id)=>cartdata.some(value=>value.id==id);

  return (
      <>
      <ol>
        {/* {cartdata.map((value,index)=>( */}
        {product.map((value,index) => ( 
          <div style={{backgroundColor:"red",textAlign:"center",padding:"10px",margin:"5px"}} key={index}>
            <h1>{value.productname}</h1>

            <button onClick={()=>dispatch(addToCart(value))}>Add to cart</button>
            <button onClick={()=>dispatch(removeFromCart(value.id))}>Remove from cart</button>
          </div>
        ))}
      </ol>
    </>

  )
}

export default UI
