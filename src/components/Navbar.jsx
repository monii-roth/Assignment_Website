import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark modern-navbar sticky-top bg-black">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <span className="brand-icon">
            <i className="bi bi-pc-display"></i>
          </span>
          <span className='fw-bold'>
            GB7 <span className='brand-highlight'>QuickTech</span>
          </span>
        </Link>
        <button className='navbar-toggler border-0 shadow-none' type='button' data-bs-toggle="collapse" data-bs-target="#mainMenu">
          <span className='navbar-toggler-icon'></span>
        </button>
        <div className='collapse navbar-collapse' id='mainNavbar'>
          <ul className='navbar-nav mx-xl-auto gap-lg-3'>
            <li className='nav-item'>
              <NavLink to='/' className='nav-link'>Home</NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/product' className='nav-link'>Product</NavLink>
            </li> 
            <li className='nav-item'>
              <NavLink to='/about' className='nav-link'>About</NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/contact' className='nav-link'>Contact</NavLink>
            </li>
          </ul>
          <form className='d-flex ms-lg-4 mt-3 mt-lg-0'>
            <input type="search" className='form-control me-2' placeholder='Search Product...' />
            <button className='btn btn-primary' type='submit'>
              <i className='bi bi-search'>Search</i>
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;