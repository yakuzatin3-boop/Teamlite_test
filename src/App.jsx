import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Haompage from './page/Haompage'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route>
        <Route path='/' element={<Haompage/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
