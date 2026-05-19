
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Allbook from './User/pages/Allbook'
import Contact from './User/pages/Contact'
import Auth from './Pages/Auth'
import Home from './User/pages/Home'
import Profile from './User/pages/Profile'
import Viewbook from './User/pages/Viewbook'
import Adminhome from './Admin/Pages/Adminhome'
import Admincollection from './Admin/Pages/Admincollection'
import Adminprofile from './Admin/Pages/Adminprofile'
import { useContext, useState } from 'react'
import Preloader from './Components/Preloader'
import Paymenterr from './User/pages/Paymenterr'
import Paymentsucc from './User/pages/Paymentsucc'
import { routeGuardContext } from './ContextAPI/AuthContext'
import Pnf from './Pages/Pnf'


function App() {

  const [loader, setloader] = useState(true)
  const { role, authorized, setAuthorized } = useContext(routeGuardContext)

  setTimeout(() => {
    setloader(false)
  }, 5000)

  return (
    <>
      <Routes>
        <Route path='/' element={loader ? <Preloader /> : <Home />} />
        <Route path='/all-books' element={<Allbook />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />

        {/* user */}
        {role == "user" &&
          <>
            <Route path='/profile' element={<Profile />} />
            <Route path='/view/:id' element={<Viewbook />} />
            <Route path='/payment-success' element={<Paymentsucc />} />
            <Route path='/payment-failed' element={<Paymenterr />} />
          </>
        }
        {/* admin */}
        {role == "admin" &&
          <>
            <Route path='/admin/home' element={<Adminhome />} />
            <Route path='/admin/collection' element={<Admincollection />} />
            <Route path='/admin/profile' element={<Adminprofile />} />
          </>
        }
        <Route path='/*' element={<Pnf />} />
      </Routes>
    </>
  )
}

export default App
