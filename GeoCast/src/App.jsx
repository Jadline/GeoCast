import { useState } from 'react'
import HomePage from './Pages/HomePage'
import {BrowserRouter,Routes,Route, Navigate} from 'react-router-dom'
import History from './Pages/History'
import Favourites from './Pages/Favourites'
import Login from './Pages/Login'
import AppLayout from './Pages/AppLayout'
import Cities from './Components/Cities'


function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='history' element={<History/>}/>
        <Route path='favourites' element={<Favourites/>} />
        <Route path='login' element={<Login/>}/>
        <Route path='app' element={<AppLayout/>}>
        <Route index element={<Navigate replace to ='cities'/>}/>
        <Route path='cities' element={<Cities/>}/>
        </Route>
      </Routes>
      </BrowserRouter>
      
     {/* <HomePage/> */}
    </div>
  )
}

export default App
