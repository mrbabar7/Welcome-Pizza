import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import 'aos/dist/aos.css';
import App from './App.jsx'
import Features from './components/Features';
import About from './components/About';
import Home from './Home';
import MyOrders from './components/MyOrders.jsx'
import AccountCart from './components/AccountCart.jsx'
import PasswordModal from './components/PasswordModal.jsx'
 const router = createBrowserRouter([
  
  {path:'/' , element:<App /> 
    , children :[
    {path: '/', element : <Home></Home> },
    {path: '/features', element : <Features></Features>},
    {path: '/about', element : <About/>},
    {path: '/password', element : <PasswordModal></PasswordModal> },
    {path: '/myorder', element : <MyOrders></MyOrders> },
    {path: '/myaccount', element : <AccountCart></AccountCart> }
  ]
}

 ])
 
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router}></RouterProvider>
    
  </StrictMode>,
)
