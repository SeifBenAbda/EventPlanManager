import './styles/index.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SchedulePage from './pages/SchedulePage';
import LoginPage from './pages/LoginPage';

function App() {
 
  return (
  <Router>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/schedule" element={<SchedulePage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  </Router>
  )
}

export default App
