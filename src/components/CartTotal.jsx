import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useLocation } from 'react-router-dom'

const CartTotal = ({method, setMethod}) => {

    const{
        getCartCount,getCartAmount,delivery_charges
    }=useContext(ShopContext)

    const location=useLocation();
    const isOrderPage=location.pathname.includes('place-order')

  return (
    <div>
        <h3 className='text-[22px] font-[700]'>
            Order Summary <span className='text-[14px] font-[700] text-red-600'>({getCartCount()} Items)</span>
        </h3>
        <hr className='border-gry-300 my-5' />

         {/* Payment Method */}

        {isOrderPage && (
            <div className='mb-6'>
                <div className='my-6'>
                    <h4 className='text-[16px] md:text-[17px] font-bold mb-5'>Payment <span>Method</span></h4>
                    <div className='flex gap-3 '>
                        <div onClick={()=> setMethod('COD')} className={`${
                            method === "COD" ? "medium-14 bg-secondary text-red-500 px-7 py-3.5 transition-all" : "medium-14 bg-primary ring-1 ring-slate-900/10 px-7 py-3.5 hover:bg-white transition-all duration-300"
                            } py-1 text-xs cursor-pointer `}>
                               Cash On Delivery
                        </div>

                        <div onClick={()=> setMethod('stripe')} className={`${
                            method === "stripe" ? "medium-14 bg-white text-amber-400 px-7 py-3.5 transition-all" : "medium-14 bg-primary ring-1 ring-slate-900/10 px-7 py-3.5 hover:bg-white transition-all duration-300"
                            } py-1 text-xs cursor-pointer `}>
                               Stripe
                        </div>

                    </div>
                </div>
                
                <hr className="border-gray-300" />

            </div>
        ) }

        <div className='mt-4 space-y-2 '>
            <div className='flex justify-between'>
                <h5 className='text-[14px] md:text-[15px] mb-1 font-bold'>Price</h5>
                <p className='font-bold'> ৳ {getCartAmount()} </p>
            </div>

            <div className='flex justify-between'>
                <h5 className='text-[14px] md:text-[15px] mb-1 font-bold'>Shipping Fee</h5>
                <p className='font-bold'>{getCartAmount()=== 0 ? "৳ 0.00" :`${delivery_charges}.00`} </p>
            </div>
           
           <div className='flex justify-between'>
                <h5 className='text-[14px] md:text-[15px] mb-1 font-bold'>Tax (2%)</h5>
                <p className='font-bold'>৳ {getCartAmount()*2/100} </p>
            </div>
            <div className='flex justify-between text-lg font-medium mt-3 '>
                <h4 className='text-[16px] md:text-[17px] font-bold'>Total Amount:</h4>
                <p className='text-[18px] font-[700]'>
                    ৳ {getCartAmount()=== 0 ? "0.00" : getCartAmount()+ delivery_charges + (getCartAmount()*2)/100}
                </p>
            </div>

        </div>

    </div>
  )
}

export default CartTotal