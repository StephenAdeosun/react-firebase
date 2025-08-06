import { Routes, Route } from 'react-router-dom'
import './App.css'
import Signup from './pages/signup'
import LoginPage from './pages/login'

function App() {

  return (
    <>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </>
  )
}

export default App

      
 
