export default function NavBar() {
  return (
    <nav className="nav-bar">
      <div className="header-container">
        <h1 className="logo">My News App</h1>
        <ul>
            <li><a href="#">General</a></li>
            <li><a href="#">Technology</a></li>
            <li><a href="#">Business</a></li>
            <li><a href="#">Sports</a></li>
            <li><a href="#">Entertainment</a></li>
            <li><a href="#">Health & Science</a></li>
        </ul>
      </div>
    </nav>
  );
}
