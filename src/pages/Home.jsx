import { Link } from "react-router-dom";

function Home() {
    return (
        <>
        <section className="home-section">
            <div className="container">
                <div className="row align-items-center min-vh-75">
                    <div className="col-lg-6">
                        <span className="badge text-dark mb-3 p-2">
                            WELCOME TO GB7 SHOP
                        </span>
                        <h4 className="display-3 fw-bold text-dark">Upgrade Your <span className="text-info">GB7</span>Experience</h4>
                        <p className="text-dark fs-5 mt-3">Discover premium computer accessories, laptop, storage, keyboards, mouse, headsets, and more.</p>
                        <div className="mt-4">
                            <Link className="btn btn-primary btn-lg me-2" to='/product'>Shop Now <i className="bi bi-arrow-right"></i></Link>
                            <Link className="btn btn-outline-dark btn-lg me-2" to='/about'>Explore More</Link>
                        </div>
                    </div>
                    <div className="col-lg-6 text-center mt-5 mt-lg-0">
                        <img src="src/assets/images/banner/b3.jpg" alt="" className="img-fluid b3.jpg" />
                    </div>
                </div>
            </div>
        </section>

        <section className="container py-5">
            <div className="row g-4">
                <div className="col-md-3">
                    <div className="feature-box">
                        <i className="bi bi-truck"></i>
                        <h5>Free Delivery</h5>
                        <p>On selected orders</p>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="feature-box">
                        <i className="bi bi-shield-check"></i>
                        <h5>Source Payment</h5>
                        <p>Safe shopping experience</p>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="feature-box">
                        <i className="bi bi-arrow-repeat"></i>
                        <h5>Easy Returns</h5>
                        <p>Simple rerturn process</p>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="feature-box">
                        <i className="bi bi-headset"></i>
                        <h5>24/7 Support</h5>
                        <p>We're here to help</p>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}

export default Home;