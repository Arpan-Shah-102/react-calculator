import { NavLink } from 'react-router-dom';
import './Page404.css';

export function Page404() {
  return (
    <>
      <p>Please go back to the main page <NavLink to="/">here</NavLink>.</p>
    </>
  );
}

export default Page404;