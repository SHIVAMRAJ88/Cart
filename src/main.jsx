import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Commerce from './Components/Commerce/Commerce'
import Header from './Components/Header/Header'
import Home from './Components/Home/Home'
import Cart from './Components/Cart/Cart'

const router = createBrowserRouter(
  createRoutesFromElements(
      <Route path='/' element={<App/>}>
      <Route index element={<Home/>}/>
      <Route path='comm' element={<Commerce/>}/>
      <Route path='cart' element={<Cart/>}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
