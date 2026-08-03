import { NavLink } from 'react-router-dom';
import { playSound } from '../utils/sfx.js';
import './Nav.css';

export function Nav() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink
            to="/"
            onClick={() => { playSound('clk'); }}
          >
            Calculator
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            onClick={() => { playSound('clk'); }}
          >
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}