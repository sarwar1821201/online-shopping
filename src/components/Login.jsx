import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import toast from 'react-hot-toast'

const Login = () => {
    const {setShowUserLogin, navigate,axios,handleLoginSuccess, fetchUser}= useContext(ShopContext)
    const [state,setState]=useState('login')
    const [name, setName]=useState("")
    const [email, setEmail]=useState("")
    const [password,setPassword]=useState("")

    const onSubmitHandler= async (event)=>{
        event.preventDefault()

        try{
            const {data}=await axios.post(`/api/user/${state}`, {name, email,password} )
            if(data.success){
              toast.success(`${state==='register' ? 'Account Created' : 'Login Successfully'}`)
             // await handleLoginSuccess()
             await fetchUser()
             navigate('/')
              setShowUserLogin(false)
            } else{
              toast.error(data.message)
            }
        } catch(error) {
              toast.error(error.message)
        }
    }

  return (
    <div onClick={()=>setShowUserLogin(false)} className='fixed top-0 bottom-0 left-0 right-0 z-40 flex items-center text-sm text-gray-600 bg-black/50'>
        <form onSubmit={onSubmitHandler} onClick={(e)=>e.stopPropagation()} action="" className='flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white'>
            <h3 className='text-[28px] font-[700] mx-auto mb-3'>
                <span className='text-red-500 capitalize'>User</span>
                <span className='capitalize'> {state==="login" ? "login" : "register"} </span>
            </h3>
            {state === "register" && (
                <div className='w-full'>
                    <p className='text-[14px] font-[700]'>Name</p>
                    <input type="text" 
                    onChange={(e)=>setName(e.target.value)}
                    value={name}
                    placeholder='type here...'
                    className='border border-gray-200 rounded w-full p-2 mt-1 outline-gray-500'
                    required
                    />
                </div>
            )}
           
           <div className='w-full'>
                    <p className='text-[14px] font-[700]'>Email</p>
                    <input type="email" 
                    onChange={(e)=>setEmail(e.target.value)}
                    value={email}
                    placeholder='type here...'
                    className='border border-gray-200 rounded w-full p-2 mt-1 outline-gray-500'
                    required
                    />
                </div>

                <div className='w-full'>
                    <p className='text-[14px] font-[700]'>Password</p>
                    <input type="password" 
                    onChange={(e)=>setPassword(e.target.value)}
                    value={password}
                    placeholder='type here...'
                    className='border border-gray-200 rounded w-full p-2 mt-1 outline-gray-500'
                    required
                    />
                </div>

                {state === 'register' ? (
                  <p>Already have an account?
                    <span onClick={()=>setState("login") }
                    className='cursor-pointer text-gray-400 font-bold'> click here</span>
                  </p> 
                ) : (
                   <p>Create an account?
                    <span onClick={()=>setState("register") }
                    className='cursor-pointer text-gray-400 font-bold'> click here</span>
                  </p> 
                )}

          <button type="submit" className='medium-14 bg-red-500 text-white px-7 py-3.5 transition-all rounded w-full py-2.5 '>
            {state==="register"? "Create Account" : "Login"}
          </button>
       
        </form>
    </div>
  )
}

export default Login