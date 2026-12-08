import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        SwiftParcel
      </Link>
      <div className="navbar-links">
        {!token && <Link to="/">Login</Link>}
        <Link to="/book">Book Parcel</Link>
        <Link to="/my-parcels">My Parcels</Link>
        {role === 'agent' && <Link to="/agent">Agent Panel</Link>}
        {token && (
          <button type="button" className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
