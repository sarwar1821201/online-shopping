import React, { useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useLocation } from 'react-router-dom'

const Loading = () => {

   const {navigate}=useContext(ShopContext)
//    let {search}=useLocation()
//    const query=new URLSearchParams(search)
//    const nextUrl=query.get('next')

//    useEffect(()=>{
//       if(nextUrl){
//         setTimeout(()=>{
//             navigate(`/${nextUrl}`)
//         }, 5000);
//       }
//    }, [nextUrl,navigate] )
  


  useEffect(() => {
    const timer = setTimeout(() => {
    
      navigate('/my-orders')
    }, 5000)

    return () => clearTimeout(timer) // cleanup
  }, [navigate])


  return (
    <div className='flex items-center justify-center h-screen' >
        
            <h2 className='text-green-500'>Payment Successful</h2>
        
    </div>
  )
}

export default Loading