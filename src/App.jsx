// src/App.jsx
import { Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage.jsx'
import QuestionForm from './components/QuestionForm.jsx'
import Results from './components/Results.jsx'
import NotFound from './components/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/question" element={<QuestionForm />} />
      <Route path="/results" element={<Results />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
