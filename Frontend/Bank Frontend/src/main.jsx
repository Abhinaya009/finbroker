import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ServicesProvider } from './context/ServicesContext.jsx'
import { ApplicationsProvider } from './context/ApplicationsContext.jsx'
import { NotificationProvider } from './context/NotificationContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ServicesProvider>
        <ApplicationsProvider>
          <NotificationProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </NotificationProvider>
        </ApplicationsProvider>
      </ServicesProvider>
    </AuthProvider>
  </StrictMode>,
)
