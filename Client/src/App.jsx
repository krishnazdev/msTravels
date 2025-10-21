import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CarRentalWebsite from './pages'
import CarDetailPage from './pages/cardetailespage'
import { Routes, Route } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<CarRentalWebsite />} />
        <Route path="/car/:id" element={<CarDetailPage />} />
        {/* Add more routes as needed */}
      </Routes>
    </>
  )
}

export default App