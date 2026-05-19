import React, { useState } from 'react'
import { CiUser } from 'react-icons/ci'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { googleLoginAPI, loginAPI, registerAPI } from '../services/allApi';
import { ToastContainer, toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';



function Auth({ register }) {
  const [viewPasswordStatus, setViewPasswordStatus] = useState(false)
  const navigate = useNavigate()

  const [userDetails, setUserDetails] = useState({
    username: "", email: "", password: ""


  })
  //  console.log(userDetails);

  const handleRegister = async (e) => {
    e.preventDefault();
    const { username, email, password } = userDetails;

    if (username && email && password) {
      try {
        const result = await registerAPI(userDetails);
        console.log(result);
        if (result.status == 200) {
          toast.success("registration successful")
          setUserDetails({ username: "", email: "", password: "" })
          navigate('/login')
        } else {
          toast.warn("somthing went wrong")
          setUserDetails({ username: "", email: "", password: "" })
        }


      } catch (err) {
        console.log(err);
      }

    }
  }

  //login
  const handleLogin = async (e) => {
    e.preventDefault()
    const { email, password } = userDetails
    console.log(userDetails);

    if (email && password) {
      const result = await loginAPI(userDetails)
      // console.log(result);

      if (result.status == 200) {
        toast.success("user logged in");
        sessionStorage.setItem("token", result.data.token);
        sessionStorage.setItem("user", JSON.stringify(result.data.user));
        setUserDetails({ email: "", password: "" });
        setTimeout(() => {
          if (result.data.user.role == "admin") {
            navigate('/admin/home');
          } else {
            navigate('/');
          }
        }, 2000);
      } else if (result.status == 401 || result.status == 404) {
        toast.warning(result.response.data);
        setUserDetails({ email: "", password: "" });
      } else {
        toast.error("something went wrong");
        console.log(result);
      }

    } else {
      toast.info("please fill the form")
    }
  }


  // google login
  const handleGoogleLogin = async (credentialResponse) => {
    console.log("inside google login");
    console.log(credentialResponse);
    const decode = jwtDecode(credentialResponse.credential)
    console.log(decode.email, decode.name, decode.picture);
    const result = await googleLoginAPI({ email: decode.email, password: 'googlepassword', username: decode.name, picture: decode.picture })
    if (result.status == 200) {
      toast.success("user logged in")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("user", JSON.stringify(result.data.user))

      setTimeout(() => {
        if (result.data.role == "admin") {
          navigate('/admin/home')
        } else {
          navigate('/')
        }
      }, 2000)

    } else {
      toast.error("something went wrong")
      console.log(result);

    }


  }


  return (
    <>

      <div className='w-full min-h-screen flex justify-center items-center flex-col bg-[url(https://img.freepik.com/free-photo/open-book-more-books_23-2148213810.jpg?t=st=1721778194~exp=1721781794~hmac=ccb27007259d20e3b0ac7ba53bfb8abba03070caa5b56b85535d3cbc7e9a87f9&w=1060)] bg-cover bg-center '>

        <div className='p-10'>
          <h1 className='text-3xl font-bold text-center text-white'>Book Store</h1>

          <div style={{ width: "400px" }} className='bg-black/55 text-white p-5 flex flex-col justify-center items-center my-5'>

            <div style={{ width: "100px", height: "100px", borderRadius: "50%" }} className='border mb-5 flex justify-center items-center'>
              <CiUser className="text-3xl" />

            </div>
            <h1 className='text-2xl'>{register ? "register" : "login"}</h1>
            <form className="my-5 w-full">
              {
                register &&
                <input onChange={e => setUserDetails({ ...userDetails, username: e.target.value })} placeholder='Username' type='text' className='bg-white p-3 w-full rounded placeholder-gray-500 my-5 text-black' />
              }

              <input onChange={e => setUserDetails({ ...userDetails, email: e.target.value })} placeholder='Email ID' type='email' className='bg-white p-3 w-full rounded placeholder-gray-500 my-5 text-black' />

              <div className='flex item-center'>

                <input onChange={e => setUserDetails({ ...userDetails, password: e.target.value })} placeholder='Password' type={viewPasswordStatus ? "text" : "password"}
                  className='bg-white mb-5 p-3 w-full rounded placeholder-gray-500 text-black' />
                {!viewPasswordStatus ?
                  <FaEye onClick={() => setViewPasswordStatus(!viewPasswordStatus)} style={{
                    marginLeft: "-30px"
                  }} className='text-gray-500 cursor-pointer' />
                  :
                  <FaEyeSlash onClick={() => setViewPasswordStatus(!viewPasswordStatus)} style={{
                    marginLeft: "-30px"
                  }} className='text-gray-500 cursor-pointer' />
                }

              </div>

              <div className='flex justify-between mb-5'>
                <p className='text-xs text-orange-300'>*Never share your password with others</p>
                <button className='text-xs underline'>Forget password</button>
              </div>

              <div className='text-center'>
                {
                  register ?
                    <button onClick={handleRegister} type='button' className='bg-green-700 p-2 w-full rounded'>Register</button>
                    :
                    <button onClick={handleLogin} type='button' className='bg-green-700 p-2 w-full rounded'>Login</button>
                }

              </div>

              <div className='my-5 text-center'>
                {
                  register ?
                    <p className='text-blue-600'>Are you Already a user<Link to={"/login"} className='underline ms-5'>Login</Link></p>
                    :
                    <p className='text-blue-600'>Are you a New user<Link to={"/register"} className='underline ms-5'>Register</Link></p>
                }

              </div>
              {/* {google auth} */}
             { register && <div className='my-5 text center'>
                <p >------------------or------------------</p>
                <div className='mt-2 flex justify-center items-center w-full'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      handleGoogleLogin(credentialResponse);
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />

                </div>

              </div>}
            </form>

          </div>
        </div>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        theme="light"

      />
    </>
  )
}

export default Auth


