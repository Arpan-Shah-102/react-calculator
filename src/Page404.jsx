import { NavLink } from 'react-router-dom';
import { playSound } from './utils/sfx.js';
import './Page404.css';

export function Page404() {
  return (
    <>
      <p>
        Please go back to the main page
        <NavLink
          to="/"
          onClick={() => { playSound('clk'); }}
        >
          here
        </NavLink>.
      </p>
    </>
  );
}

export default Page404;