export default function Nav() {
  return (
    <nav>
      <a href="#home" className="logo">
        LEAN<span className="logo-accent">ON</span>
      </a>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#creators">For Creators</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#apply" className="nav-apply">Apply Now</a></li>
      </ul>
    </nav>
  )
}
