import React from 'react'

function Adminheader() {
  return (
    <>
      <div className='flex justify-between items-center p-3 md:px-20'>
        {/* logo */}
        <div className='flex items-center'>

          <img
           width={"50px"}
           height={"50px"}
           src="https://icon2.cleanpng.com/ci2/ztl/nav/abkw87ez9.webp"
           alt="logo" />

           <h1 className='text-2xl font-bold ms-2'>BOOKSTORE</h1>

        </div>
        {/* logout block */}
        <button className='border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white'>
          Logout
        </button>

      </div>

      <div className='w-full p-3 bg-black text-white'>

        <p>Welcome Admin you're all set to manage and monitor the system .lets get to work!</p>

      </div>

    </>
  )
}

export default Adminheader
