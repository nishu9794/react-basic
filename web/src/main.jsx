import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './component/Home.jsx'
import Layout from './Layout.jsx'
import About from './component/About.jsx'
import Contact from './component/Contact.jsx'
import {RouterProvider , createBrowserRouter , Route ,createRoutesFromElements} from "react-router-dom"
import Instagram from './component/Instagram.jsx'
import User from './component/User.jsx'
const router=  createBrowserRouter ( 
  createRoutesFromElements(
 <Route path='/' element={<Layout/>}>
<Route path='' element={<Home/>}/>
<Route path='About' element={<About/>}/>
<Route path='Contact' element={<Contact/>}/>
<Route path='User/:userid' element={<User/>}/>
<Route path='Instagram' element={<Instagram/>}/>

 </Route>

  )




)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    

    <RouterProvider router = {router}/>
  </StrictMode>,
)
