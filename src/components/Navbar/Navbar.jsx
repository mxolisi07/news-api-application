import './Navbar.css'
import { Search4 } from 'reicon-react'
import { Link } from 'react-router'

export default function NavBar() {
    
  return (
      <div className="navbar-container">
        <div className="logo-container">
            <h1 className="logo">My News App</h1>
        </div>
        <div className="nav-links-container">
            <ul className="nav-links">
                <li>
                    <Link className='nav-link-active'
                        aria-current='page' to={`/general`}>
                        General
                    </Link>
                </li>
                <li>
                    <Link className='nav-link'
                        aria-current='page' to={`/Technology`}>
                        Technology
                    </Link>
                </li>
                <li>
                    <Link className='nav-link'
                        aria-current='page' to={`/Business`}>
                        Business
                    </Link>
                </li>
                <li>
                    <Link className='nav-link'
                        aria-current='page' to={`/Sports`}>
                        Sports
                    </Link>
                </li>
                <li>
                    <Link className='nav-link'
                        aria-current='page' to={`/Entertainment`}>
                        Entertainment
                    </Link>
                </li>
                <li>
                    <Link className='nav-link'
                        aria-current='page' to={`/Health`}>
                        Health
                    </Link>
                </li>
                <li>
                    <Link className='nav-link'
                        aria-current='page' to={`/Science`}>
                        Science
                    </Link>
                </li>
                <div className="search-container">
                    <li><input type="text" placeholder="Search..." />
                    <button><Search4 size='17px' className='search-icon' /></button></li>
                </div>
            </ul>
            

        </div>
        
      </div>
  );
}
