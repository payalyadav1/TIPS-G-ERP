import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './Component/Login/Login'
import logo from '../public/Logo.png'
import { Sidebar } from './components/ui/sidebar'
import Header from './Component/Header/Header'
import Page from './Component/Header/Page';
import Courses from './Component/Courses/Courses';
import Invoice_list from './Component/Invoice_work/Invoice_list';
import CourseCreate from './Component/Courses/CourseCreate';
import { ThemeProvider } from './components/ui/Theme-provider';
import Create_invoice from './Component/Invoice_work/Create_invoice';
import AdmissionList from './Component/Admission/AdmissionList';
import View_profile from './Component/Admission/Action/View_profile';
import CollectionDashboard from './Component/Dashboard/Dashboard';
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating site load time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Show loader while loading
  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black text-white">
        <div className="relative flex  justify-center items-center">
          <div className="absolute animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-blue-500"></div>
          <img
            src={logo}
            alt="Loading"
            className="rounded-full h-28 w-28"
          />
        </div>
      </div>
    );
  }
  return (
    <>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Login/>}/>
    <Route path='/side' element={<Sidebar/>}/>
    <Route path='/page' element={<Page/>}/>
    <Route path='/Course-List' element={<Courses/>}/>
    <Route path='/Courses-Form' element={<CourseCreate/>}/>
    <Route path='/Invoice' element={<Invoice_list/>}/>
    <Route path='/Ad' element={<AdmissionList/>}/>
    <Route path='/profile' element={<View_profile/>}/>
    <Route path='/CollectionDashboard' element={<CollectionDashboard/>}/>
  </Routes>
  </BrowserRouter>
  </ThemeProvider>
      {/* <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme"> */}
{/* 
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/side' element={<Sidebar/>}/>
            <Route path='/page' element={<Page />} />
            <Route path='/Courses' element={<Courses />} />
            <Route path='/Invoice' element={<Invoice_list />} />
            <Route path='/Create_Invoice' element={<Create_invoice />} />

          </Routes>
        </BrowserRouter> */}
      {/* </ThemeProvider> */}
    </>
  )
}

export default App
