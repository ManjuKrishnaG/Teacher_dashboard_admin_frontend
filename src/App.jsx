import { useState } from 'react'
import AppRoute from './routes/routes.jsx'
import './App.css'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './hooks/authController.jsx'
import { ToastContainer } from 'react-toastify'
import ActivtyProvider from './hooks/teacherloginActivity.jsx'

function App() {

  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <AuthProvider>
            <ActivtyProvider>
            <ToastContainer />
            </ActivtyProvider>
            <AppRoute />
          </AuthProvider>
        </BrowserRouter>

      </Provider>
    </>
  )
}

export default App
