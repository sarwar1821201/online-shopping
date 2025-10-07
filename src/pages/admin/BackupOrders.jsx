import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { ShopContext } from '../../context/ShopContext'
import toast from 'react-hot-toast'
//import { dummyOrders } from '../../assets/data'

const Orders = () => {

   const {axios}=useContext(ShopContext)
   const [orders,setOrders]=useState([])

   const fetchAllOrders=async()=>{
     //setOrders(dummyOrders)
      try {
        const {data}=await axios.post('/api/order/list')
        if(data.success){
            setOrders(data.orders)
        } else{
            toast.error(data.message)
        }
        
      } catch (error) {
         toast.error(error.message)
      }
   }

   
     const statusHandler=async(event, orderId)=>{
         try {
            const {data}=await axios.post('/api/order/status', {orderId, status:event.target.value })
            if(data.success){
                await fetchAllOrders()
                toast.success(data.message)
            }
         } catch (error) {
             toast.error(error.message)
         }
     }


   useEffect(()=>{
      fetchAllOrders()

   }, [])


  return (
    // <div  className='px-2 sm:px-6 py-12 m-2 h-[97vh] bg-pink-50 overflow-y-scroll w-full lg:w-4/5 rounded-xl'>
    //     <h2 className='px-2 py-6'>All Order From Customer: {orders.length}  </h2>
    //     {orders.map((order)=>(
    //         <div key={order._id} className='bg-white p-3 mb-4 rounded' >
    //            {/* Product List */}
    //         {order.items.map((item,idx)=>(
    //             <div key={idx} className='text-red-500 flex flex-col lg:flex-row gap-4 mb-3' >
    //                 <div className="flex flex-[2] gap-x-3">
    //                     <div className='flex items-center justify-center bg-pink-50 rounded' >
    //                         <img src={item.product.image[0]} alt="orderedProductImg" className='max-w-20 max-h-20 object-contain' />
    //                     </div>
    //                     <div className="block w-full">
    //                         <h5 className='text-[14px] md:text-[15px] mb-1 font-bold capitalize line-clamp-1'>{item.product.name}</h5>
    //                         <div className="flex flex-wrap gap-3 max-sm:gap-y-1 mt-1">
    //                             <div className="flex items-center gap-x-2 ">
    //                             <h5 className='medium-14'>Price: </h5>
    //                             <p>৳{item.product.offerPrice}</p>
    //                         </div>

    //                         <div className="flex items-center gap-x-2 ">
    //                             <h5 className='medium-14'>Quantity: </h5>
    //                             <p>{item.quantity}</p>
    //                         </div>

    //                         <div className="flex items-center gap-x-2 ">
    //                             <h5 className='medium-14'>Size: </h5>
    //                             <p>{item.size}</p>
    //                         </div>
    //                        </div>
    //                     </div>
    //                 </div>
    //             </div>
    //         ))}

    //         {/* Order Summary */}
    //         <div className='flex flex-col lg:flex-row justify-between items-start gap-4 border-t border-gray-300 pt-3' >
    //             <div className='flex flex-col gap-2'>
    //                 <div className="flex items-center gap-x-2 ">
    //                     <h5 className='medium-14'>OrderId: </h5>
    //                     <p className='text-xs break-all'>{order._id}</p>
    //                 </div>

    //              <div className="flex gap-4">
    //                  <div className="flex items-center gap-x-2 ">
    //                      <h5 className='medium-14'>Customer: </h5>
    //                      <p className='text-xs '>{order.address.firstName} {order.address.lastName} </p>
    //                 </div>

    //                 <div className="flex items-center gap-x-2 ">
    //                      <h5 className='medium-14'>Phone: </h5>
    //                      <p className='text-xs '>{order.address.phone} </p>
    //                 </div> 
    //             </div> 

    //             <div className="flex items-center gap-x-2 ">
    //                      <h5 className='medium-14'>Address: </h5>
    //                      <p className='text-xs '>{order.address.street}, {order.address.city} 
    //                          {order.address.state}, {order.address.country},{order.address.zipcode}, 
    //                      </p>
    //                 </div> 

    //                 <div className="flex gap-4">
    //                  <div className="flex items-center gap-x-2 ">
    //                      <h5 className='medium-14'>Payment Status: </h5>
    //                      <p className='text-xs '>{order.isPaid ? "Done" : "Pending"} </p>
                    

    //                 <div className="flex items-center gap-x-2 ">
    //                      <h5 className='medium-14'>Method: </h5>
    //                      <p className='text-xs '>{order.paymentMethod} </p>
    //                 </div> 
    //             </div> 
    //             </div>

    //            <div className="flex gap-4">
    //                  <div className="flex items-center gap-x-2 ">
    //                      <h5 className='medium-14'>Date: </h5>
    //                      <p className='text-xs '>{new Date(order.createdAt).toDateString()} </p>
    //                 </div>

    //                 <div className="flex items-center gap-x-2 ">
    //                      <h5 className='medium-14'>Amount: </h5>
    //                      <p className='text-xs '> ৳ {order.amount} </p>
    //                 </div> 
    //             </div>

    //         </div>

    //         <div className='flex items-center gap-2'>
    //             <h5 className="medium-14">Status:</h5>
    //             <select onChange={(event)=>statusHandler(event,order._id)} value={order.status} className='text-xs font-semibold p-1 ring-1 ring-slate-900/5 rounded max-w-36 bg-pink-400'>
    //                 <option value="Order Placed">Order Placed</option>
    //                 <option value="Packing">Packing</option>
    //                 <option value="Shipped">Shipped</option>
    //                 <option value="Out for delivery">Out for delivery</option>
    //                 <option value="Delivered">Delivered</option>
    //             </select>
    //         </div>

    //         </div>

    //         </div>
    //     ))}
        
    // </div>

/// after error

   <div className='px-2 sm:px-6 py-12 m-2 h-[97vh] bg-pink-50 overflow-y-scroll w-full lg:w-4/5 rounded-xl'>
  <h2 className='px-2 py-6'>
    All Orders From Customers: {orders?.length || 0}
  </h2>

  {orders?.map((order) => (
    <div key={order?._id} className='bg-white p-3 mb-4 rounded'>
      
      {/* Product List */}
      {order?.items?.filter(item => item)?.map((item, idx) => (
        <div key={idx} className='text-red-500 flex flex-col lg:flex-row gap-4 mb-3'>
          <div className="flex flex-[2] gap-x-3">
            <div className='flex items-center justify-center bg-pink-50 rounded'>
              <img 
                src={item?.product?.image?.[0] || '/fallback.png'} 
                alt={item?.product?.name || 'product'} 
                className='max-w-20 max-h-20 object-contain' 
              />
            </div>

            <div className="block w-full">
              <h5 className='text-[14px] md:text-[15px] mb-1 font-bold capitalize line-clamp-1'>
                {item?.product?.name || 'Product Name'}
              </h5>

              <div className="flex flex-wrap gap-3 max-sm:gap-y-1 mt-1">
                <div className="flex items-center gap-x-2">
                  <h5 className='medium-14'>Price: </h5>
                  <p>৳{item?.product?.offerPrice || 0}</p>
                </div>

                <div className="flex items-center gap-x-2">
                  <h5 className='medium-14'>Quantity: </h5>
                  <p>{item?.quantity || 0}</p>
                </div>

                <div className="flex items-center gap-x-2">
                  <h5 className='medium-14'>Size: </h5>
                  <p>{item?.size || '-'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Order Summary */}
      <div className='flex flex-col lg:flex-row justify-between items-start gap-4 border-t border-gray-300 pt-3'>
        <div className='flex flex-col gap-2'>
          <div className="flex items-center gap-x-2">
            <h5 className='medium-14'>OrderId: </h5>
            <p className='text-xs break-all'>{order?._id || '-'}</p>
          </div>

          <div className="flex gap-4">
            <div className="flex items-center gap-x-2">
              <h5 className='medium-14'>Customer: </h5>
              <p className='text-xs '>
                {order?.address?.firstName || ''} {order?.address?.lastName || ''}
              </p>
            </div>

            <div className="flex items-center gap-x-2">
              <h5 className='medium-14'>Phone: </h5>
              <p className='text-xs '>{order?.address?.phone || '-'}</p>
            </div>
          </div>

          <div className="flex items-center gap-x-2">
            <h5 className='medium-14'>Address: </h5>
            <p className='text-xs '>
              {order?.address?.street || ''}, {order?.address?.city || ''}, {order?.address?.state || ''}, {order?.address?.country || ''}, {order?.address?.zipcode || ''}
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center gap-x-2">
            <h5 className='medium-14'>Payment Status: </h5>
            <p className='text-xs '>{order?.isPaid ? "Done" : "Pending"}</p>
          </div>

          <div className="flex items-center gap-x-2">
            <h5 className='medium-14'>Method: </h5>
            <p className='text-xs '>{order?.paymentMethod || '-'}</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center gap-x-2">
            <h5 className='medium-14'>Date: </h5>
            <p className='text-xs '>{order?.createdAt ? new Date(order.createdAt).toDateString() : '-'}</p>
          </div>

          <div className="flex items-center gap-x-2">
            <h5 className='medium-14'>Amount: </h5>
            <p className='text-xs '>৳ {order?.amount || 0}</p>
          </div>
        </div>
      </div>

      <div className='flex items-center gap-2 mt-2'>
        <h5 className="medium-14">Status:</h5>
        <select 
          onChange={(event) => statusHandler(event, order?._id)} 
          value={order?.status || 'Order Placed'} 
          className='text-xs font-semibold p-1 ring-1 ring-slate-900/5 rounded max-w-36 bg-pink-400'
        >
          <option value="Order Placed">Order Placed</option>
          <option value="Packing">Packing</option>
          <option value="Shipped">Shipped</option>
          <option value="Out for delivery">Out for delivery</option>
          <option value="Delivered">Delivered</option>
        </select>
      </div>

    </div>
  ))}
</div>




  )
}

export default Orders