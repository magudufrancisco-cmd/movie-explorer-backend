import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MovieList from './pages/MovieList';
import MovieDetails from './pages/MovieDetails';
import AddMovie from './pages/AddMovie';
import Login from './pages/Login';
import { isLoggedIn } from './services/authService';

function ProtectedRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/home" element={
          <ProtectedRoute>
            <Navbar />
            <Home />
          </ProtectedRoute>
        } />
        <Route path="/list" element={
          <ProtectedRoute>
            <Navbar />
            <MovieList />
          </ProtectedRoute>
        } />
        <Route path="/details/:id" element={
          <ProtectedRoute>
            <Navbar />
            <MovieDetails />
          </ProtectedRoute>
        } />
        <Route path="/add" element={
          <ProtectedRoute>
            <Navbar />
            <AddMovie />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;