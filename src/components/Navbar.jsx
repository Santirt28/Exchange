import { Link, NavLink } from 'react-router-dom';
import { useExchange } from '../hooks/useExchange';

function navClass({ isActive }) {
  return isActive ? 'nav-link active' : 'nav-link';
}

export default function Navbar() {
  const { history } = useExchange();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          Currency Converter
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end className={navClass}>
            Converter
          </NavLink>
          <NavLink to="/rates" className={navClass}>
            Rates
          </NavLink>
          <NavLink to="/history" className={navClass}>
            History
            {history.length > 0 && <span className="badge">{history.length}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
