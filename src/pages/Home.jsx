import { Link } from "react-router-dom";
import '../Style.css'

function Home() {
    return (
        <>
        <section className="banner-section bg-white text-black">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6 text-center text-md-start">
                        <h3 className="banner-title fw-bold">Start With Our Shop</h3>
                        <p className="banner-desc">Quickly bunsiness shop and accessories for the design products.</p>
                        <div className="mt-4">
                            <Link className="btn btn-primary btn-lg me-2" to='/product'>Shop Now <i className="bi bi-arrow-right"></i></Link>
                            <Link className="btn btn-outline-dark btn-lg me-2" to='/about'>Explore More</Link>
                        </div>
                    </div>
                    <div className="col-md-6 text-center mt-4 mt-md-0">
                        <img src="/src/assets/images/banner/b1.png" alt="QuickTech Banner" className="img-fluid banner-image" />
                    </div>
                </div>
            </div>
        </section>
        <section className="container feature-section py-5">
            <div className="row g-4">
                <div className="col-md-4">
                    <div className="feature-icon">
                        <i className="bi bi-truck"></i>
                        <h5 className="feature-title">Free Delivery</h5>
                        <p>Enjoy free and fast delivery on selected orders. We deliver your computer accessories directly to your doorstep safely and conveniently.</p>
                        <Link className="feature-link" to='/about'>Learn More</Link>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="feature-icon">
                        <i className="bi bi-shield-check"></i>
                        <h5 className="feature-title">Secure Payment</h5>
                        <p>Shop with confidence using our secure payment method. Your personal and payment information is always protected.</p>
                        <Link className="feature-link" to='/about'>Learn More</Link>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="feature-icon">
                        <i className="bi bi-headset"></i>
                        <h5 className="feature-title">24/7 Support</h5>
                        <p>Our friendly customer support team is always ready to help you with product questions, technocal problem, and orders.</p>
                        <Link className="feature-link" to='/contact'>Contact US</Link>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}

export default Home;