import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import CollectionDashboard from './Component/Dashboard/Dashboard'
// import Dashboard from './Component/Dashboard'
function App() {


  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<CollectionDashboard/>}/>
  </Routes>
  </BrowserRouter>
    </>
  )
}

export default App
