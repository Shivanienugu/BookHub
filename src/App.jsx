import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LoginRoute from './components/LoginRoute/index.jsx'
import ProtectedRoute from './components/ProtectedRoute/index.jsx'
import HomeRoute from './components/HomeRoute/index.jsx'
import BookshelvesRoute from './components/BookshelvesRoute/index.jsx'
import BookItemDetailsRoute from './components/BookItemDetailsRoute/index.jsx'
import NotFound from './components/NotFound/index.jsx'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginRoute />} />
      <Route path="/" element={<ProtectedRoute><HomeRoute /></ProtectedRoute>} />
      <Route path="/shelf" element={<ProtectedRoute><BookshelvesRoute /></ProtectedRoute>} />
      <Route path="/books/:id" element={<ProtectedRoute><BookItemDetailsRoute /></ProtectedRoute>} />
      <Route path="/bad-path" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/bad-path" replace />} />
    </Routes>
  </BrowserRouter>
)

export default App
