import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Dashboard from './Component/Dashboard'
import { Sidebar } from './components/ui/sidebar'
import Header from './Component/Header/Header'
function App() {


  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Dashboard/>}/>
    {/* <Route path='/side' element={<Sidebar/>}/> */}
    <Route path='/header' element={<Header/>}/>
  </Routes>
  </BrowserRouter>
    </>
  )
}

export default App
