import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './RTK/store.js'
import AuthenticationProvider from './Context/AuthenticationContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <AuthenticationProvider>
          <App />
        </AuthenticationProvider>
      </Provider>
    </BrowserRouter>
  </StrictMode>
)
