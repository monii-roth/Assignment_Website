import { Link } from "react-router-dom";

function Home() {
    return (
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
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Home;