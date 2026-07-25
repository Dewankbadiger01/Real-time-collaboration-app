import React from 'react'
import { useNavigate } from 'react-router-dom';

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 to-gray-300 px-4">
         <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
           <form className="flex flex-col items-center gap-5">
             <h2 className="text-3xl font-bold text-blue-500">
            CollabSpace
          </h2>
          <h1 className="text-xl font-semibold text-gray-600">
            Sigin up to your account
          </h1>
            <input type='text'  
         className='w-full px-4 py-3 border roounded-1g focus:outline-none focus:ring-2 focus:ring-pink-200'
            placeholder='Name'/>
            <input type='email' 
             className='w-full px-4 py-3 border roounded-1g focus:outline-none focus:ring-2 focus:ring-pink-200'
            placeholder='Enter your Email'/>
            <input type='password'
             className='w-full px-4 py-3 border roounded-1g focus:outline-none focus:ring-2 focus:ring-pink-200'
            placeholder='Create Password'/>
            <button>
                Register
            </button>
        </form>
      </div>
    </div>
  )
}

export default Register
