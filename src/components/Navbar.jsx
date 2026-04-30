import { Link, useNavigate } from 'react-router-dom';
import { removeToken } from '../services/authService';

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/home">
          🎬 Movie Explorer
        </Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/home">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/list">Movies</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add">Add Movie</Link>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-outline-danger btn-sm ms-2"
                onClick={handleLogout}
              >
                🚪 Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;