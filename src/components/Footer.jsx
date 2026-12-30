import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-white pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h5 className="fw-bold text-primary">
              <i className="bi bi-shop me-2"></i>GB7 Accessories Shop
            </h5>
            <p className="small text-secondary mb-0">
              Computer Accessories, storage,.. at fair price. Free delivery for
              orders of 100$ or more
            </p>
          </div>
          <div className="col-6 col-md-2">
            <h5 className="fw-semibold">QuickTech</h5>
            <ul className="list-unstyled">
              <li><Link to='/'>Home</Link></li>
              <li><Link to='/product'>Product</Link></li>
              <li><Link to='/about'>About</Link></li>
              <li><Link to='/contact'>Contact</Link></li>
            </ul>
          </div>
          <div className="col-6 col-md-2">
            <h5 className="fw-semibold">Shop</h5>
            <ul className="list-unstyled small mb-0">
              <i className="text-secondary text-decoration-none">Accessories</i><br />
              <i className="text-secondary text-decoration-none">Computer</i><br />
              <i className="text-secondary text-decoration-none">More</i>
            </ul>
          </div>
          <div className="col-6 col-md-3">
            <h5 className="fw-semibold">Contact</h5>
            <ul className="list-unstyled small text-secondary mb-0">
              <li>
                <i className="bi bi-geo-alt me-2"></i>+Phnom Penh, Cambodia
              </li>
              <li>
                <i className="bi bi-telephone me-2"></i>+855 95 635 735
              </li>
              <li>
                <i className="bi bi-envelope me-2"></i>quicktech@accessories.com
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5 className="fw-semibold">We accept</h5>
            <p className="small text-secondary mb-2">
              Cash on delivery - ABA KQOR - Credit Card
            </p>
          </div>
        </div>
      </div>

      <hr className="border-secondary my-4" />

      <p className="text-center small text-secondary mb-0">
        &copy; 2026 GB7 Accessories Shop. All rights reserved.
      </p>
      <div className="col-md-6 text-center text-md-end">
        <a href="/privacy" className="text-secondary me-3">Privacy Policy</a>
        <a href="/terms" className="text-secondary">Terms & Conditions</a>
      </div>
    </footer>
  );
}

export default Footer;