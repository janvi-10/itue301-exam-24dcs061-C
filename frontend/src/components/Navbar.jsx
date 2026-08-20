import { NavLink } from "react-router-dom";

// Task 2 - Navigation component with links to all three routes.
// Uses React Router's NavLink, so navigation happens without a full page reload.
function Navbar() {
  const linkClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <nav className="navbar">
      <span className="brand">MedCare Plus</span>
      <NavLink to="/" className={linkClass} end>
        Home
      </NavLink>
      <NavLink to="/doctors" className={linkClass}>
        Doctors
      </NavLink>
      <NavLink to="/booking" className={linkClass}>
        Book Appointment
      </NavLink>
    </nav>
  );
}

export default Navbar;
