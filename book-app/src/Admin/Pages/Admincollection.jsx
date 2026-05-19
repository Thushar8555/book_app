import React, { useEffect, useState } from 'react'
import Adminheader from '../Components/Adminheader'
import Adminsidebar from '../Components/Adminsidebar'
// 1. Make sure to import getAllAdminUsersAPI
import { getAllAdminBooksAPI, getAllAdminUsersAPI, getUpdateBookStatusAPI } from '../../services/allApi'
import { server_url } from '../../services/server_url'
import { ToastContainer, toast } from 'react-toastify';


function Admincollection() {
  const [bookListStatus, setBookListStatus] = useState(true)
  const [userListStatus, setUserListStatus] = useState(false)
  const [allBooks, setAllBooks] = useState([])
  const [allUsers, setAllUsers] = useState([])

  useEffect(() => {
    const token = sessionStorage.getItem("token")
    if (token) {
      getAllBooks(token)
      getAllUsers(token) // 2. Call this to load users on mount
    }
  }, [])

  const getAllBooks = async (token) => {
    const reqHeader = { "Authorization": `Bearer ${token}` }
    const result = await getAllAdminBooksAPI(reqHeader)
    if (result.status === 200) {
      setAllBooks(result.data)
    } else {
      console.log(result)
    }
  }

  const getAllUsers = async (token) => {
    const reqHeader = { "Authorization": `Bearer ${token}` }
    const result = await getAllAdminUsersAPI(reqHeader)
    if (result.status === 200) {

      setAllUsers(result.data)
    } else {
      console.log(result)
    }
  }

  const getUpdateBooks = async (bookId) => {
    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await getUpdateBookStatusAPI(bookId, reqHeader)
      if (result.status == 200) {
        toast.success("book approved")
        getAllBooks(token)
      } else {
        console.log(result);

      }
    }
  }
  // console.log(allUsers);

  return (
    <div>
      <Adminheader />
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <Adminsidebar />
        </div>
        <div className="col-span-4 p-10">
          <h1 className='text-3xl text-center font-bold'>All Collections</h1>

          {/* Tabs */}
          <div className='flex justify-center items-center my-8 font-medium text-lg'>
            <p
              onClick={() => { setBookListStatus(true); setUserListStatus(false) }}
              className={bookListStatus ? "text-blue-500 p-4 border-gray-200 border-t border border-r rounded cursor-pointer" : "p-4 border-b border-gray-200 cursor-pointer"}
            >
              Books
            </p>

            <p
              onClick={() => { setBookListStatus(false); setUserListStatus(true) }}
              // 5. Fix: Changed bookListStatus check to userListStatus
              className={userListStatus ? "text-blue-500 p-4 border-gray-200 border-t border border-r rounded cursor-pointer" : "p-4 border-b border-gray-200 cursor-pointer"}
            >
              Users
            </p>
          </div>

          {/* Books Content */}
          {bookListStatus && (
            <div className='md:grid grid-cols-4 w-full my-5'>
              {allBooks?.length > 0 ? allBooks.map((book) => (
                <div key={book?._id} className='shadow rounded p-3 m-4'>
                  <img width={"100%"} height={"300px"} src={book?.imageUrl} alt="book" />
                  <div className='flex flex-col justify-center items-center mt-4'>
                    <p className='text-blue-700 font-bold text-lg'>{book?.author}</p>
                    <p>{book?.title}</p>
                    <p className='text-red-500'>{book?.price}</p>
                    {book?.status != "Approved" ? <button onClick={() => getUpdateBooks(book?._id)} className='p-1 rounded border bg-green-700 w-25 text-white hover:border-green-600 hover:bg-white hover:text-green-700'>
                      Approve
                    </button> :
                      <div className="flex justify-end w-full">
                        <img width={'40px'} height={'40px'} src="https://upload.wikimedia.org/wikipedia/commons/0/08/Check-mark.png" alt="tickmark" />
                      </div>}
                  </div>
                </div>
              )) : <p>No books found.</p>}
            </div>
          )}

          {/* Users Content */}
          {userListStatus && (
            <div className='md:grid grid-cols-3 w-full my-5'>
              {allUsers?.length > 0 ? allUsers.map((user) => (
                <div key={user?._id} className="shadow rounded p-2 m-2 bg-gray-200">
                  <p className="text-red-700 font-bold text-md">ID: {user?._id}</p>

                  <div className="flex items-center mt-3">
                    {user?.picture ? (
                      <img
                        width="100px"
                        height="100px"
                        style={{ borderRadius: '50%' }}
                        src={user?.picture.startsWith('https://lh3.googleusercontent.com/')
                          ? user?.picture
                          : `${server_url}/uploads/${user?.picture}`
                        }
                        alt="user"
                      />
                    ) : (
                      <img
                        width="100px"
                        height="100px"
                        style={{ borderRadius: '50%' }}
                        src="https://img.freepik.com/premium-vector/man-character_665280-46970.jpg"
                        alt="user"
                      />
                    )}

                    <div className="flex flex-col ml-3 w-full">
                      <p className="text-blue-800 text-lg font-bold">{user?.username}</p>
                      <p>{user?.email}</p>
                    </div>
                  </div>
                </div>
              )) : <p>loading....</p>}
            </div>
          )}
        </div>
      </div>
      <ToastContainer position='top-center' autoClose={3000} theme='colored' />
    </div>
  )
}

export default Admincollection