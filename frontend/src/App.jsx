import React from 'react'
import Login from './components/Login'
import Nav from './components/Nav'
import Homes from './components/Homes'
import Add from './components/Add'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Nav/><br />
     
      <Routes>
        <Route path='/login'element={<Login/>}  ></Route>
        <Route path='/add'element={<Add/>}  ></Route>
        <Route path='/'element={<Homes/>}  ></Route>
        
      </Routes>
      
      
      
       
       </div>
  )
}

export default App
