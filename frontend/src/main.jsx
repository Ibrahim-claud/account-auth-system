import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter, 
        Route, 
        createRoutesFromElements, 
        RouterProvider} from 'react-router-dom'

import store from './store.js'
import { Provider } from 'react-redux'

import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'


import PrivateRoute from './components/PrivateRoute.jsx'

//===== Import Pages =====//
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ProfileScreen from './pages/ProfileScreen.jsx'
 


//===== Router =====//
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />} >
      <Route index={true} path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />

      {/*===== Private Routes =====*/}
      <Route path='' element={<PrivateRoute />}>
        <Route path='/profile' element={<ProfileScreen />} />
      </Route>
    </Route>

  )
)

createRoot(document.getElementById('root')).render(

  <Provider store={store}>
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  </Provider>

)
