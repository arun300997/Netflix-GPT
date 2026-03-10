import React, { useState } from 'react'
import Header from './Header'

const login = () => {
    const [isSignIn, setSignIN] = useState(false)

    const toggleSignIn = () => {
        return setSignIN(!isSignIn);
    }
  return (
    <>
    <div><Header/>
    <div>
        <img 
         src="https://assets.nflxext.com/ffe/siteui/vlv3/b9448d14-5983-4ffc-a4d6-e22223108466/web/IN-en-20260302-TRIFECTA-perspective_1ef91182-c674-4632-9bec-d185993ab154_large.jpg" 
         alt="backgroundimg" />
    </div>
    <form className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-4 bg-black/75 p-8 rounded-lg'>
        <h1 className='text-3xl font-bold text-white'>{isSignIn ? 'Sign Up' : 'Sign In'}</h1>
        <input className='p-2 rounded bg-gray-700' type="email" placeholder='Email or phone number' />
        {isSignIn && ( <input className='p-2 rounded bg-gray-700' type="password" placeholder='Full Name' />)}
        <input className='p-2 rounded bg-gray-700' type="password" placeholder='Password' />
        <button className='bg-red-600 py-2 rounded font-bold'>{isSignIn ? 'Sign Up' : 'Sign In'}</button>
        <p className='text-gray-500'>{isSignIn ? 'Already registered ? ': 'New to Netflix ' }<span className='text-white cursor-pointer'
        onClick={toggleSignIn}>{isSignIn ? ' Sign in now.' : ' Sign up now.'}</span></p>
    </form>
    </div>
    </>
  )
}

export default login