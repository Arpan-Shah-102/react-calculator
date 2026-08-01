import { NavLink } from 'react-router-dom';
import './Nav.css';

export function Nav() {
  return (
    <nav>
      <ul>
        <li><NavLink to="/">Calculator</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
      </ul>
    </nav>
  );
}