import './App.css'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/homePage'
import Navbar from './components/navbar'
import VideoPage from './pages/videoPage'
import ImagesPage from './pages/imagesPage'
import TopNav from './components/topNavbar'
import { useState } from 'react'
import Login from './pages/login'

function App() {
  const [isLogged, setIsLogged] = useState(false)

  if (!isLogged) {
    return <Login onLogin={() => setIsLogged(!isLogged)}/>
  }

  return (
    <div className='container__app'>
    <Navbar />
      <div className='container__info'>
        <TopNav />
        <Routes>
          <Route path='/' element={<HomePage />}/>
          <Route path='/images' element={<ImagesPage />}/>
          <Route path='/videos' element={<VideoPage />}/>
        </Routes>
      </div>
    </div>
  )
}

export default App
