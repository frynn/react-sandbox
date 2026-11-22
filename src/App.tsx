import { Route, Routes } from 'react-router'
import './App.css'
import NotFoundPage from './pages/NotFoundPage'
import HomePage from './pages/HomePage'

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/*" element={<NotFoundPage />} />
    </Routes>
    </>
  )
}

export default App
