import React, { useEffect, useState } from 'react';
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { FaBarsProgress } from "react-icons/fa6";
import { CiUser } from 'react-icons/ci';
import { server_url } from '../../services/server_url';

function Header() {
    const [liststatus, setListstate] = useState(false);
    const [token, setToken] = useState("");
    const [dp, setDp] = useState("");
    const [dropDown, setDropDown] = useState(false);
    
    const navigate = useNavigate(); // Corrected hook usage

    useEffect(() => {
        const storedToken = sessionStorage.getItem("token");
        const storedUser = sessionStorage.getItem("user");

        if (storedToken && storedUser) {
            setToken(storedToken);
            try {
                const user = JSON.parse(storedUser);
                setDp(user.picture);
            } catch (e) {
                console.error("Error parsing user data", e);
            }
        }
    }, []); // Removed [token] to prevent unnecessary re-renders

    const logout = () => {
        sessionStorage.clear();
        setToken("");
        setDp("");
        setDropDown(false);
        setListstate(false);
        navigate('/'); // Use navigate instance
    };

    return (
        <>
            <div className='flex items-center justify-between p-3 bg-sky-900 text-white w-full'>
                {/* 1. Logo Section */}
                <div className='flex items-center gap-2 shrink-0'>
                    <img
                        className="w-[50px] h-[50px]"
                        src="https://icon2.cleanpng.com/ci2/ztl/nav/abkw87ez9.webp"
                        alt="logo"
                    />
                    <h1 className='text-xl font-bold'>BOOKSTORE</h1>
                </div>

                {/* 2. Center Title Section */}
                <div className='hidden md:flex justify-center flex-1 mx-4'>
                    <h1 className='text-2xl font-bold whitespace-nowrap'>BOOK STORE</h1>
                </div>

                {/* 3. Right Side (Desktop Icons + Dropdown) */}
                <div className='flex items-center gap-4 shrink-0'>
                    <div className='hidden sm:flex gap-3 text-lg'>
                        <FaInstagram className="cursor-pointer" />
                        <FaTwitter className="cursor-pointer" />
                        <FaFacebook className="cursor-pointer" />
                    </div>

                    {!token ? (
                        <Link to="/login" className="hidden md:block">
                            <button className="bg-red-600 text-white px-4 py-2 rounded font-medium">Log-in</button>
                        </Link>
                    ) : (
                        <div className="relative hidden md:inline-block">
                            <button onClick={() => setDropDown(!dropDown)} className="bg-transparent border-none focus:outline-none">
                                <img width='40px' height='40px' className="rounded-full border-2 border-white" src={dp == "" ? "https://cdn-icons-png.flaticon.com/512/149/149071.png" : dp.startsWith('https://lh3.googleusercontent.com/')
                                            ? dp : `${server_url}/uploads/${dp}`} alt="user" />
                            </button>
                            {dropDown && (
                                <div className="absolute right-0 z-20 mt-2 w-40 rounded-md bg-white shadow-lg text-black">
                                    <Link className="block px-4 py-2 text-sm hover:bg-gray-100" to='/profile' onClick={() => setDropDown(false)}>Profile</Link>
                                    <button onClick={logout} className="w-full text-left block px-4 py-2 text-sm hover:bg-gray-100">Logout</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation Bar */}
            <nav className='w-full p-3 bg-black text-white relative'>
                <div className='flex justify-between items-center md:hidden'>
                    <button onClick={() => setListstate(!liststatus)} className="text-2xl"><FaBarsProgress /></button>

                    {!token ? (
                        <Link to="/login" className='flex items-center gap-1 border border-white rounded px-3 py-1'>
                            <CiUser /> Login
                        </Link>
                    ) : (
                        <div className="relative">
                            <button onClick={() => setDropDown(!dropDown)} className="focus:outline-none">
                                <img width='35px' height='35px' className="rounded-full border border-white" src={dp == "" ? "https://cdn-icons-png.flaticon.com/512/149/149071.png" : dp.startsWith('https://lh3.googleusercontent.com/')
                                            ? dp : `${server_url}/uploads/${dp}`} alt="user" />
                            </button>
                            {/* Mobile Dropdown Menu */}
                            {dropDown && (
                                <div className="absolute right-0 z-30 mt-2 w-40 rounded-md bg-white shadow-lg text-black">
                                    <Link className="block px-4 py-2 text-sm hover:bg-gray-100" to='/profile' onClick={() => {setDropDown(false); setListstate(false);}}>Profile</Link>
                                    <button onClick={logout} className="w-full text-left block px-4 py-2 text-sm hover:bg-gray-100">Logout</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <ul className={`${liststatus ? "flex flex-col" : "hidden"} md:flex md:flex-row justify-center items-center`}>
                    <li className='md:mx-4 mt-3 md:mt-0 hover:text-sky-400'><Link to="/" onClick={() => setListstate(false)}>Home</Link></li>
                    <li className='md:mx-4 mt-3 md:mt-0 hover:text-sky-400'><Link to="/all-books" onClick={() => setListstate(false)}>BOOKS</Link></li>
                    <li className='md:mx-4 mt-3 md:mt-0 hover:text-sky-400'><Link to="/careers" onClick={() => setListstate(false)}>CAREERS</Link></li>
                    <li className='md:mx-4 mt-3 md:mt-0 hover:text-sky-400'><Link to="/contact" onClick={() => setListstate(false)}>CONTACT</Link></li>
                </ul>
            </nav>
        </>
    );
}

export default Header;