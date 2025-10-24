import React from 'react'
import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import LayoutOne from './Layouts/LayoutOne'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Register from './pages/Register'
import Login from './pages/login'
import Allproducts from './pages/All-products'

const App = () => {

  const myRoute = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<LayoutOne/>}>
      <Route index element={<Home/>}/>
      <Route path='/productdetails/:next' element={<ProductDetails/>} />
      <Route path='/Allproducts' element={<Allproducts/>} />
    <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>



    </Route>
  ))


  return (
    <>
    <RouterProvider router={myRoute}/>
    
    </>
  )
}

export default App