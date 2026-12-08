import './Navbar.css'
import { useState } from 'react'
import { Search4 } from 'reicon-react'
import { Link, useNavigate } from 'react-router'

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [term, setTerm] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (!term.trim()) return
    navigate(`/search?q=${encodeURIComponent(term.trim())}`)
    setMenuOpen(false)
  }

  return (
      <div className="navbar-container">
        <div className="logo-container">
            <h1 className="logo">My News App</h1>
        </div>

        <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
        </button>

        <div className={`nav-links-container ${menuOpen ? 'show' : ''}`}>
            <ul className="nav-links" onClick={() => setMenuOpen(false)}>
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
                
                <form className="search-container" onSubmit={handleSearch}>
                    <li><input type="text" placeholder="Search..."
                        value={term} onChange={(e) => setTerm(e.target.value)} />
                    <button type="submit"><Search4 size='17px' className='search-icon' /></button></li>
                </form>
            </ul>
        </div>

      </div>
  );
}