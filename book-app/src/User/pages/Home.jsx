import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import { FaInstagram, FaTwitter, FaFacebook, FaLinkedin, FaSearch, FaArrowRight } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { theme } from 'flowbite-react';
import { getHomeBooksAPI } from '../../services/allApi';
import { searchContext } from '../../ContextAPI/ShareContext';


function Home() {

  // const [searchKey, setSearchKey] = useState("")
  const {searchKey, setSearchKey} = useContext(searchContext)
  const navigate = useNavigate();
  const [homeBook, setHomeBooks] = useState({})

  useEffect(() => {
    getHomeBooks()
  }, [])

  const handleSearch = () => {
    if (!searchKey) {
      toast.warning("Please input Book title here!!");
    } else if (!sessionStorage.getItem("token")) {
      toast.warning("Please Login!!");
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } else if (sessionStorage.getItem("token") && searchKey) {
      navigate('/all-books');
    } else {
      toast.error("Something went wrong!!!");
    }
  };

  const getHomeBooks = async () => {
    const result = await getHomeBooksAPI()
    if (result.status == 200) {
      setHomeBooks(result.data)
    } else {
      console.log(result);

    }
  }

  console.log(homeBook);

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header />

        <div className="font-sans text-gray-900">

          {/* 1. SECONDARY NAV */}
          {/* <nav className="bg-slate-900 text-white py-4 border-t border-slate-800">
          <ul className="flex justify-center gap-10 text-sm font-semibold tracking-wide uppercase">
            <li className="cursor-pointer hover:text-sky-400 transition-colors">Home</li>
            <li className="cursor-pointer hover:text-sky-400 transition-colors">Books</li>
            <li className="cursor-pointer hover:text-sky-400 transition-colors">Careers</li>
            <Link to="/contact"><li className="cursor-pointer hover:text-sky-400 transition-colors">Contact</li></Link>
          </ul>
        </nav> */}

          {/* 2. HERO SECTION */}
          <section className="relative bg-gray-400 h-150 flex flex-col items-center justify-center text-white px-4 shadow-inner">
            <h2 className="text-6xl font-serif mb-4 drop-shadow-md">Wonderful Gifts</h2>
            <p className="text-xl mb-10 opacity-90 font-light italic">Give your family and friends a book</p>

            <div className="relative w-full max-w-2xl">
              <input onChange={e => setSearchKey(e.target.value)}
                type="text"
                placeholder="Search Books"
                className="w-full h-14 py-3 px-8 rounded-full text-gray-800 outline-none shadow-2xl text-lg"
              />
              <FaSearch onClick={handleSearch} className="absolute right-6 top-1/2 -translate-y-1/2 text-sky-900 text-xl cursor-pointer hover:scale-110 transition-transform" />
            </div>
          </section>

          {/* 3. NEW ARRIVALS */}

          {/* 3. NEW ARRIVALS SECTION */}
          <section className="py-20 px-10 bg-white flex flex-col items-center">

            {/* Section Titles */}
            <div className="text-center mb-12">
              <p className="uppercase text-xs tracking-[0.3em] text-gray-400 mb-2 font-bold">New Arrivals</p>
              <h3 className="text-4xl font-serif text-slate-800">Explore Our Latest Collection</h3>
            </div>

            {/* --- START OF ROW MODEL --- */}
            <div className="grid grid-cols-4 gap-8 w-full max-w-7xl mb-16">

              {/* Card 1 */}
              {homeBook?.length > 0 ? homeBook?.map(book => (
                <div key={book?._id} className="group flex flex-col items-center">
                  <div className="relative bg-gray-200 w-full aspect-3/4 mb-4 overflow-hidden rounded-sm shadow-md">
                    <img src={book?.imageUrl} alt="book" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h4 className="text-gray-900 font-serif text-lg">{book?.author}</h4>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mt-1">{book?.title}</p>
                  <p className="text-sky-700 font-bold mt-2">Discount Price:{book?.discountPrice}</p>
                </div>
              )) : <p className='font-bold'>Loading....</p>}



            </div>
            {/* --- END OF ROW MODEL --- */}
            <button className="bg-sky-900 text-white px-12 py-3 rounded-md font-bold uppercase tracking-widest text-sm hover:bg-sky-800 shadow-xl transition-all active:scale-95">
              Explore More
            </button>
          </section>


        </div>

        {/* 4. FEATURED AUTHOR */}
        <section className="py-24 px-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 min-h-[80vh]">
          <div className="md:w-1/2 text-left space-y-6">
            <div>
              <p className="uppercase text-xs tracking-widest text-gray-400 font-bold mb-2">Featured Authors</p>
              <h3 className="text-5xl font-serif text-slate-900 leading-tight">Captivates with <br /> every word</h3>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed text-lg font-light">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio eum quidem recusandae soluta aliquam laboriosam odit quas.</p>
              <p>Modi, molestias. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio.</p>
            </div>
          </div>
          <div className="md:w-1/2 w-full">
            <img src="https://via.placeholder.com/500x350" alt="author" className="w-full rounded-sm shadow-2xl border-8 border-white" />
          </div>
        </section>

        {/* 5. TESTIMONIALS */}
        <section className="flex flex-col justify-center items-center h-screen bg-white text-center px-4 border-t border-gray-50">
          <div className="mb-12">
            <p className="uppercase text-xs tracking-[0.4em] text-gray-400 mb-2 font-black">Testimonials</p>
            <h3 className="text-4xl font-serif text-slate-900">See What Others Are Saying</h3>
          </div>

          <div className="max-w-3xl w-full flex flex-col items-center">
            <img
              src="https://via.placeholder.com/150"
              alt="user"
              className="w-32 h-32 rounded-full mb-8 object-cover border-4 border-sky-50 shadow-xl"
            />
            <p className="font-black text-slate-800 text-lg mb-6 uppercase tracking-wider">User Name</p>
            <p className="text-gray-500 italic leading-loose text-xl max-w-2xl font-serif">
              "Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore perspiciatis porro eveniet. Optio necessitatibus provident autem, quam qui, dicta molestiae quis quia deleniti aliquam magnam temporibus mollitia ex repellendus!"
            </p>
          </div>
        </section>

        {/* 6. FOOTER */}
        <footer className="bg-slate-950 text-white pt-20 pb-8 px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-7xl mx-auto mb-20">
            <div className="space-y-6">
              <h4 className="uppercase text-sm font-black tracking-[0.2em] border-b border-slate-800 pb-2 inline-block">About Us</h4>
              <p className="text-gray-400 text-sm leading-loose">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate dolorem veniam deserunt quisquam eius ad hic maxime dicta ipsum nemo itaque necessitatibus quas nobis.
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="uppercase text-sm font-black tracking-[0.2em] border-b border-slate-800 pb-2 inline-block">Newsletter</h4>
              <p className="text-gray-400 text-sm italic">Stay updated with our latest trends</p>
              <div className="flex shadow-2xl">
                <input
                  type="email"
                  placeholder="Email ID"
                  className="flex-1 px-5 py-3 text-gray-900 outline-none rounded-l-sm"
                />
                <button className="bg-yellow-400 px-6 py-3 text-slate-900 hover:bg-yellow-500 transition-colors rounded-r-sm">
                  <FaArrowRight />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="uppercase text-sm font-black tracking-[0.2em] border-b border-slate-800 pb-2 inline-block">Follow Us</h4>
              <p className="text-gray-400 text-sm">Let us be social</p>
              <div className="flex gap-6 text-2xl">
                <FaInstagram className="cursor-pointer hover:text-yellow-400 transition-colors" />
                <FaTwitter className="cursor-pointer hover:text-yellow-400 transition-colors" />
                <FaFacebook className="cursor-pointer hover:text-yellow-400 transition-colors" />
                <FaLinkedin className="cursor-pointer hover:text-yellow-400 transition-colors" />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-900 pt-10 text-center text-[11px] text-gray-600 font-medium tracking-widest">
            COPYRIGHT © 2026 ALL RIGHTS RESERVED | THIS WEBSITE IS MADE WITH ❤️ BY THUSHAR C S
          </div>
        </footer>
      </div>
      <ToastContainer position='top-center' autoClose={3000} theme='colored' />
    </>
  )
}

export default Home