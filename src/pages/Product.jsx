function Product() {
    return (
        <main className="container p-3 pb-5">
            <div id="categoryfilter" className="d-flex flex-wrap justify-content-center gap-2 mb-4">
                <button type="button" data-category="All" className="btn btn-sm btn-primary">All</button>
                <button type="button" data-category="Accessories" className="btn btn-sm btn-outline-primary">Accessories</button>
                <button type="button" data-category="Storage" className="btn btn-sm btn-outline-primary">Storage</button>
            </div>
        </main>
    );
}

export default Product;