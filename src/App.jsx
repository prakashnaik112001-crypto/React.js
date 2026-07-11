import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Homepage from './pages/Homepage'
import AddStudent from './pages/AddStudent'
import ViewStudent from './pages/ViewStudent'
import UpdateStudent from './Pages/UpdateStudent'
const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/addstudent' element={<AddStudent/>}/>
      <Route path='/viewstudent' element={<ViewStudent/>}/>
      <Route path='/updateStudent/:id' element={<UpdateStudent/>}/>

    </Routes>
    </>
  )
}

export default App