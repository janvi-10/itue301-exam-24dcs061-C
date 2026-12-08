import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export default function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const nav = useNavigate();
  return (
    <header className="nav">
      <Link to={token ? '/my-parcels' : '/'} className="brand"><span className="brand-mark" />SwiftParcel</Link>
      {token && (
        <nav>
          <NavLink to="/book">Book a parcel</NavLink>
          <NavLink to="/my-parcels">My parcels</NavLink>
          {role === 'agent' && <NavLink to="/agent">Agent panel</NavLink>}
          <span className="who">{customer?.name}</span>
          <button className="btn ghost" onClick={() => { logout(); nav('/'); }}>Log out</button>
        </nav>
      )}
    </header>
  );
}
