// import React, { useEffect, useState, useContext } from "react";
// import { ShopContext } from "../../context/ShopContext";
// import toast from "react-hot-toast";

// const Orders = () => {
//   const { axios } = useContext(ShopContext);
//   const [orders, setOrders] = useState([]);

//   const fetchAllOrders = async () => {
//     try {
//       const { data } = await axios.post("/api/order/list");
//       if (data.success) setOrders(data.orders);
//       else toast.error(data.message);
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const statusHandler = async (event, orderId) => {
//     try {
//       const { data } = await axios.post("/api/order/status", {
//         orderId,
//         status: event.target.value,
//       });
//       if (data.success) {
//         toast.success(data.message);
//         fetchAllOrders();
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   useEffect(() => {
//     fetchAllOrders();
//   }, []);

//   return (
//     <div className="px-2 sm:px-6 py-12 m-2 h-[97vh] bg-pink-50 overflow-y-scroll w-full lg:w-4/5 rounded-xl">
//       <h2 className="px-2 py-6">
//         All Orders From Customers: {orders.length}
//       </h2>

//       {orders.map((order) => (
//         <div key={order._id} className="bg-white p-3 mb-4 rounded">
//           {order.items?.map((item, idx) => (
//             <div key={idx} className="text-red-500 flex flex-col lg:flex-row gap-4 mb-3">
//               <div className="flex flex-[2] gap-x-3">
//                 <img
//                   src={item.product?.image?.[0]}
//                   alt="product"
//                   className="max-w-20 max-h-20 object-contain bg-pink-50 rounded"
//                 />
//                 <div>
//                   <h5 className="text-sm font-bold">{item.product?.name}</h5>
//                   <p>৳{item.product?.offerPrice} × {item.quantity}</p>
//                 </div>
//               </div>
//             </div>
//           ))}

//           <div className="border-t border-gray-300 pt-3 flex flex-col gap-2">
//             <p><b>Order ID:</b> {order._id}</p>
//             <p><b>Customer:</b> {order.address.firstName} {order.address.lastName}</p>
//             <p><b>Phone:</b> {order.address.phone}</p>
//             <p><b>Payment:</b> {order.isPaid ? "Done" : "Pending"} ({order.paymentMethod})</p>
//             <p><b>Date:</b> {new Date(order.createdAt).toDateString()}</p>
//             <p><b>Amount:</b> ৳{order.amount}</p>

//             <div className="flex items-center gap-2">
//               <b>Status:</b>
//               <select
//                 onChange={(e) => statusHandler(e, order._id)}
//                 value={order.status}
//                 className="text-xs font-semibold p-1 ring-1 rounded bg-pink-400"
//               >
//                 <option value="Order Placed">Order Placed</option>
//                 <option value="Packing">Packing</option>
//                 <option value="Shipped">Shipped</option>
//                 <option value="Out for delivery">Out for delivery</option>
//                 <option value="Delivered">Delivered</option>
//               </select>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Orders;




import React, { useEffect, useState, useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import toast from "react-hot-toast";

const Orders = () => {
  const { axios } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);

  // ✅ Fetch all orders
  const fetchAllOrders = async () => {
    try {
      const { data } = await axios.post("/api/order/list");
      if (data.success) setOrders(data.orders);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ✅ Update order status
  const statusHandler = async (event, orderId) => {
    try {
      const { data } = await axios.post("/api/order/status", {
        orderId,
        status: event.target.value,
      });
      if (data.success) {
        toast.success(data.message);
        fetchAllOrders();
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="px-2 sm:px-6 py-12 m-2 h-[97vh] bg-pink-50 overflow-y-scroll w-full lg:w-4/5 rounded-xl">
      <h2 className="px-2 py-6">
        All Orders From Customers: {orders.length}
      </h2>

      {orders.length === 0 && (
        <p className="text-center text-gray-500">No orders yet.</p>
      )}

      {orders.map((order) => (
        <div key={order._id} className="bg-white p-3 mb-4 rounded shadow">
          {order.items?.map((item, idx) => (
            <div
              key={idx}
              className="text-red-500 flex flex-col lg:flex-row gap-4 mb-3"
            >
              <div className="flex flex-[2] gap-x-3">
                <img
                  src={item.product?.image?.[0] || "/no-image.jpg"}
                  alt="product"
                  className="w-20 h-20 object-cover bg-pink-100 rounded"
                />
                <div>
                  <h5 className="text-sm font-bold text-black">
                    {item.product?.name || "Unknown Product"}
                  </h5>
                  <p className="text-gray-700">
                    Price: ৳{item.product?.offerPrice || 0} ×{" "}
                    {item.quantity || 0}
                  </p>
                  <p className="text-gray-700">
                    Size: {item.size || "-"}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <hr className="my-2" />

          <div className="border-t border-gray-300 pt-3 flex flex-col gap-2 text-sm">
            <p><b>Order ID:</b> {order._id}</p>
            <p><b>Customer:</b> {order.address?.firstName} {order.address?.lastName}</p>
            <p><b>Phone:</b> {order.address?.phone}</p>
            <p><b>Payment:</b> {order.isPaid ? "✅ Paid" : "❌ Pending"} ({order.paymentMethod})</p>
            <p><b>Date:</b> {new Date(order.createdAt).toDateString()}</p>
            <p><b>Amount:</b> ৳{order.amount}</p>

            <div className="flex items-center gap-2">
              <b>Status:</b>
              <select
                onChange={(e) => statusHandler(e, order._id)}
                value={order.status}
                className="text-xs font-semibold p-1 ring-1 rounded bg-pink-400"
              >
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;

