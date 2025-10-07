import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import { FaMinus, FaPlus } from 'react-icons/fa6';
import { IoCloseCircleOutline } from 'react-icons/io5';
import CartTotal from '../components/CartTotal';


const Cart = () => {

  const {
        navigate,products,cartItems,updateQuantity,
    }=useContext(ShopContext);
 const [cartData, setCartData]=useState([])

    useEffect(()=>{
      if(products.length>0){
        const tempData=[]
        for (const itemId in cartItems){
          for(const size in cartItems[itemId]){
            if(cartItems[itemId][size]> 0){
              tempData.push({
                _id:itemId,
                size:size
              })
            }
          }
        }
        setCartData(tempData)
      }
          
    },[products, cartItems])

    const increment=(id, size)=>{

      const currentQuantity=cartItems[id][size]
      updateQuantity(id,size,currentQuantity + 1)

    }

    const decrement=(id,size)=>{
        const currentQuantity=cartItems[id][size]
        if(currentQuantity>1){
          updateQuantity(id,size,currentQuantity - 1)
        }
    }
  return products.length>0 && cartItems ? (
    <div className='mx-auto max-w-[1440px] px-6 lg:px-12 py-16 pt-28 bg-purple-100'>
      <div className='flex flex-col xl:flex-row gap-20 xl:gap-28'>
        {/* Left Side */}
        <div className='flex flex-[2] flex-col gap-3 text-[95%]'>
          <Title title1={"Cart"} title2={"Overview"} titleStyles={"pb-5"}
          ></Title>
          <div className='grid grid-cols-[6fr_1fr_1fr] text-base font-medium bg-white p-3 border-b'>
            <h5 className='text-[14px] md:text-[15px] mb-1 font-bold text-left'>Product Details</h5>
            <h5 className='text-[14px] md:text-[15px] mb-1 font-bold text-center'>Subtotal</h5>
            <h5 className='text-[14px] md:text-[15px] mb-1 font-bold text-center'>Action</h5>
          </div>

          {cartData.map((item,i)=>{
             const product=products.find((product)=>product._id===item._id)
             const quantity=cartItems[item._id][item.size]
             return(
               <div key={i} className='grid grid-cols-[6fr_1fr_1fr] text-base font-medium bg-white p-2'>
                <div className='flex items-center md:gap-6 gap-3'>
                  <div className='flex bg-amber-50'><img src={product.image[0]} alt="productImg" className='w-20' /></div>
                  <div>
                    <h5 className='hidden sm:block line-clamp-1  font-bold'>{product.name}</h5>
                    <div className='text-[14px] font-[700] flex items-center justify-start gap-2 mb-1'>
                      {/* Size:<p>{item.size}</p> */}
                      Size:<p className=''>{item.size}</p>
                    </div>
                    <div className='flex items-center justify-between'>

                      <div className='flex items-center ring-1 ring-slate-900/5 rounded-full overflow-hidden bg-pink-50'>
                        <button onClick={()=>decrement(item._id, item.size)}
                          className='p-1.5 bg-white text-gray-400 rounded-full shadow-md'
                          >
                          <FaMinus className='text-xs'></FaMinus>
                        </button>
                        <p className='px-2 '>{quantity}</p>
                        <button onClick={()=>increment(item._id, item.size)}
                          className='p-1.5 bg-white text-gray-400 rounded-full shadow-md'
                          >
                          <FaPlus className='text-xs'></FaPlus>
                        </button>
                        </div>

                    </div>
                  </div>
                </div>
                <p className='text-center'>৳{product.offerPrice * quantity}</p>
                <button onClick={()=>updateQuantity(item._id, item.size, 0)} className='cursor-pointer mx-auto'> <IoCloseCircleOutline className='text-xl'></IoCloseCircleOutline> </button>
               </div>
             )
          })}

        </div>
        {/* Right Side */}

        <div className='flex-1 flex-col'>
          <div className='max-w-[360px] w-full bg-white p-5 py-10 max-md:mt-16'>
            <CartTotal></CartTotal>
            <button onClick={()=>navigate('/place-order')} className='medium-14 bg-amber-400 text-white px-7 py-3.5 w-full mt-8'>
              Proceed to Delivery
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : null
}

export default Cart