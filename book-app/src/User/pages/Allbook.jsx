import React, { useEffect, useState } from "react";
import { FaHome, FaBook, FaBriefcase, FaCog, FaEye } from "react-icons/fa";
import Header from '../components/Header'
import { getAllBooksAPI } from "../../services/allApi";
import { searchContext } from "../../ContextAPI/ShareContext";
import { useContext } from 'react';
import { Link } from "react-router-dom";
import { FaBarsProgress } from "react-icons/fa6";

function AllBook() {


  const { searchKey, setSearchKey } = useContext(searchContext)
  const [token, setToken] = useState('')
  const [allBooks, setAllBooks] = useState([])
  const [category, setCategory] = useState([])
  const [tempBooks, setTempBooks] = useState([])
  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const userToken = sessionStorage.getItem("token")
      setToken(userToken)
      getallBooks(userToken)
    }
  }, [searchKey])

  const getallBooks = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllBooksAPI(reqHeader, searchKey)
    if (result.status == 200) {
      setAllBooks(result.data)
      setTempBooks(result.data)

      // add categories
      const tempCategory = result.data.map(item => item.category)
      setCategory([...new Set(tempCategory)]);

    } else {
      console.log(result);

    }
  }

  console.log(allBooks);

  const filterBook = (category) => {
    if (category != 'no filter') {
      setAllBooks(tempBooks.filter(item => item.category == category))
    } else {
      setAllBooks(tempBooks)
    }
  }

  return (
    <>
      <Header />
      {token ? <div>
        <div className="flex min-h-screen bg-gray-100">

          {/* Sidebar */}
          <div className="col-span-1">
            <div className="flex justify-between">
              <h1 className="text-2xl font-semibold">Filter</h1>
              <button className="text-2xl md:hidden"><FaBarsProgress /></button>
            </div>
            <div className='md:block hidden'>
              {category?.map((item, index) => (
                <div key={index} className="mt-3">
                  <input type="radio" id={item} onClick={() => filterBook(item)} />
                  <label className="ms-3" htmlFor={item} >
                    {item}
                  </label>
                </div>
              ))}
              <div className="mt-3">
                <input type="radio" id="noFilter" name="filter" onClick={() => filterBook('no filter')} />
                <label className="ms-3">
                  No-Filter
                </label>
              </div>
            </div>
          </div>

          {/* Main Section */}
          <div className="flex-1">

            {/* Top Navbar */}
            <div className="bg-white shadow px-6 py-3 flex justify-between items-center">
              <h1 className="font-semibold text-lg">BOOK STORE</h1>
              <button className="border px-3 py-1 rounded">logout</button>
            </div>

            {/* Welcome Bar */}
            <div className="bg-[#0f172a] text-white px-6 py-2 text-right">

            </div>

            {/* Content */}
            <div className="p-6">

              <h2 className="text-center text-xl mb-4">All Books</h2>

              <div className="flex max-w-sm mx-auto mt- gap-2">
                <input
                  value={searchKey}
                  type="text"
                  placeholder="Search..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-gray-500"
                  onChange={e => setSearchKey(e.target.value)}
                />
                <button className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors">
                  Search
                </button>
              </div>

              {/* Book Grid */}
              <div className="grid grid-cols-4 gap-6">

                {/* Card 1 */}
                {allBooks?.length > 0 ? allBooks?.map(book => (<div key={book._id} className="bg-white p-3 rounded shadow relative" hidden={book.status == 'sold' || book.status == 'pending'}>
                  <FaEye className="absolute top-2 right-2 text-gray-500 cursor-pointer" />
                  <img
                    width={'100%'}
                    height={'300px'}
                    src={book?.imageUrl}
                    alt="book"

                  />
                  <h3 className="text-blue-600 text-sm">{book?.author}</h3>
                  <p className="text-sm">{book?.title}</p>
                  <Link to={`/view/${book?._id}`} className="bg-blue-800 p-2 text-white">view Book</Link>
                </div>)) : <p className='font-bold'>Loading....</p>}
              </div>

            </div>
          </div>
        </div>
      </div> :
        <p>Login to explore more</p>
      }
    </>
  );

}

export default AllBook;