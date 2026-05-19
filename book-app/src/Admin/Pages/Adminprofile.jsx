import React from 'react'
import Adminheader from '../Components/Adminheader'
import Adminsidebar from '../Components/Adminsidebar'

function Adminprofile() {

  return (
    <>
      <Adminheader />
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <Adminsidebar />
        </div>
        <div className="col-span-4 p-10">
          <h1 className='text-3xl font-bold text-center my-5'>Settings</h1>
          <div className="md:grid grid-cols-2 gap-5 mx-5 items-center">
            <div>
              <p className='text-justify'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit dolorum quia repudiandae sit qui placeat minima perspiciatis maiores, quos aliquid ea accusamus quo, ab suscipit soluta, corporis sunt? Repellendus, saepe.
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quo aliquid libero, tempora ratione laboriosam doloremque nam dolores similique perferendis numquam placeat possimus ab voluptates labore voluptatum, nemo reprehenderit quibusdam repellat.
              </p>
              <p className='text-justify mt-5'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus minus atque quas omnis in totam similique! Nisi iure aliquam exercitationem magnam? Voluptatibus exercitationem doloremque itaque at deleniti veniam eveniet quisquam!
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dignissimos delectus iusto quam minus ex animi blanditiis ducimus voluptas? Illo perspiciatis ab alias animi earum tenetur ratione, numquam voluptatem excepturi minima?

              </p>
            </div>
            <div className='rounded bg-blue-100 p-10 flex justify-center items-center flex-col mt-10 md:mt-0'>
              <label htmlFor="bookImage">
                <input type="file" id='bookImage' className='hidden' />
                <img src="https://img.freepik.com/premium-vector/man-character_665280-46970.jpg" alt="book" width={'200px'} height={'200px'} />
              </label>

              <div className='mb-3 w-full mt-10'>
                <input type="text" placeholder='Username' className="p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600" />
              </div>

              <div className='mb-3 w-full mt-10'>
                <input type="text" placeholder='Password' className="p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600" />
              </div>

              <div className='mb-3 w-full mt-10'>
                <input type="text" placeholder='Confirm Password' className="p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600" />
              </div>

              <div class="flex gap-3">
                <button class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition">
                  Reset
                </button>

                <button class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition">
                  Update
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Adminprofile
