import React, { useContext, useEffect, useState } from 'react'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext'
//import { dummyOrders } from '../assets/data'

const MyOrders = () => {

   const {currency, user,axios}=useContext(ShopContext)
   const [orders, setOrders]=useState([])

   const loadOrderData=async()=>{
    // setOrders(dummyOrders)

      if(!user) return
      try {
         const {data}=await axios.post('/api/order/userorders')
         if(data.success){
          setOrders(data.orders)
         }
        
      } catch (error) {
         console.log(error)
      }
   }

   useEffect(()=>{
     loadOrderData()
   }, [])

  return (
    <div className='mx-auto max-w-[1440px] px-6 lg:px-12 py-16 pt-28 bg-pink-50'>
      <Title
      title1={"My Orders"} 
      title2={"List"}
      title1Styles={"pb-10"}
      // paraStyles={"block"}
      >
      </Title>

     {orders.map((order)=>(

        <div key={order._id} className='bg-white p-2 mt-3 rounded-sm'>
             {/* products list */}
             {order.items.map((item,idx)=>(
                <div key={idx} className='text-gray-700 flex flex-col lg:flex-row gap-4 mb-3'>
         <div className='flex flex-[2] gap-x-3'>
          <div className='flex items-center justify-center bg-pink-50'>
            <img src={item.product.image[0]} alt="orderImg" className='max-h-20 max-w-20 object-contain' />
          </div>
     
          <div className='w-full block'>
            <h5 className='text-[14px] md:text-[15px] mb-1 font-bold capitalize line-clamp-1'>{item.product.name}</h5>
            <div className='flex flex-wrap gap-3 max-sm:gap-y-1 mt-1'>
              <div className='flex items-center gap-x-2'>
                <h5 className='medium-14'>Price:</h5>
                <p>{currency} {item.product.offerPrice} </p>
              </div>

              <div className='flex items-center gap-x-2'>
                <h5 className='medium-14'>Quantity:</h5>
                <p>{item.quantity} </p>
              </div>

              <div className='flex items-center gap-x-2'>
                <h5 className='medium-14'>Size:</h5>
                <p>{item.size} </p>
              </div>

            </div>
          </div>
           
         </div>
        </div>
             ))}

         {/* Order Summary */}
          <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-t border-gray-300 pt-3'>
            <div className='flex flex-col gap-2'>
              <div className='flex items-center gap-x-2'>
                <h5 className='medium-14 '>OrderId:</h5>
                <p className='text-gray-400 text-xs break-all '>{order._id}</p>
              </div>
              <div className='flex gap-4 '>
                   <div className='flex items-center gap-x-2'>
                       <h5 className="medium-14">Payment Status:</h5>
                       <p className="text-gray-400 text-sm">{order.isPaid ? "Done" : "Pending" }</p>
                   
                   <div className='flex items-center gap-x-2'>
                       <h5 className="medium-14">Method:</h5>
                       <p className="text-gray-400 text-sm">{order.paymentMethod}</p>
                   </div>
              </div>
            </div>
            <div className='flex gap-4'>
              <div className='flex items-center gap-x-2'>
                       <h5 className="medium-14">Date:</h5>
                       <p className="text-gray-400 text-sm">{new Date(order.createdAt).toDateString()}</p>
                   </div>

                   <div className='flex items-center gap-x-2'>
                       <h5 className="medium-14">Amount:</h5>
                       <p className="text-gray-400 text-sm">৳{order.amount}</p>
                   </div>
            </div>
         
          </div>

          <div className='flex gap-3 '>
             <div className="flex items-center gap-2">
              <h4 className="medium-14">Status:</h4>
              <div className='flex items-center gap-1'>
                <span className='min-w-2 h-2 rounded-full bg-green-500'></span>
                 <p> {order.status} </p>
              </div>
             </div>

             <button onClick={loadOrderData} className='medium-14 bg-pink-500 text-white px-7 py-3.5 transition-all text-xs rounded-sm' >Track Order</button>

          </div>
          </div>
        </div>
     ))}
    </div>
  )
}

export default MyOrders