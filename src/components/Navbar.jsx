import './Navbar.css'

export default function NavBar() {
  return (
      <div className="navbar-container">
        <div className="logo-container">
            <h1 className="logo">My News App</h1>
        </div>
        <div className="nav-links-container">
            <ul className="nav-links">
                <li><a href="#">General</a></li>
                <li><a href="#">Technology</a></li>
                <li><a href="#">Business</a></li>
                <li><a href="#">Sports</a></li>
                <li><a href="#">Entertainment</a></li>
                <li><a href="#">Health & Science</a></li>
            </ul>
        </div>
        
      </div>
  );
}
