import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import StudentPage from './pages/StudentPage'
import TeacherPage from './pages/TeacherPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="student" element={<StudentPage />} />
        <Route path="teacher" element={<TeacherPage />} />
      </Route>
    </Routes>
  )
}

export default App
