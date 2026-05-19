import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import ShareContext from './ContextAPI/ShareContext.jsx'
import AuthContext from './ContextAPI/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId='241278136005-lr0ekfksu8vara5cpk83o00si1qeaomv.apps.googleusercontent.com'>
        <ShareContext>
          <AuthContext>
            <App />
          </AuthContext>
        </ShareContext>
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>
)
