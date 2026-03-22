import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const ProductList = () => {
    // Store products from backend
    const [products, setProducts] = useState([]);

    // Track loading state
    const [loading, setLoading] = useState(true);

    // Search term
    const [searchTerm, setSearchTerm] = useState("");

    // Price filtering
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(100000);

    // Sorting
    const [sort, setSort] = useState("");

    const [searchParams] = useSearchParams();
    const category = searchParams.get("category");

    // Fetch products when component loads
    useEffect(() => {
        fetch("https://react-snoopy-backend.onrender.com/api/products")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data); // Save API data into state
                setLoading(false);
            })
            .catch((error) => {
                console.error("API Fetch Error:", error);
                setLoading(false);
            });
    }, []);

    // Parse and validate min/max price
    const min = Math.max(0, parseFloat(minPrice) || 0);
    const max = Math.max(0, parseFloat(maxPrice) || Infinity);

    let filteredProducts = products
        .filter(product =>
            (!category || product.category === category) &&
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            product.price >= minPrice &&
            product.price <= maxPrice
        );

    if (sort === "low")
        filteredProducts.sort((a, b) => a.price - b.price);
    if (sort === "high")
        filteredProducts.sort((a, b) => b.price - a.price);
    if (sort === "name")
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    if (sort === "rating")
        filteredProducts.sort((a, b) =>
            b.rating - a.rating
        );

    if (loading) {
        return <h3 className="text-center">Loading products ...</h3>;
    }

    return (
        <div className="container mt-4">
            <div className="container">
                <div className="row">

                    {/* Sidebar */}
                    <div className="col-lg-2 col-md-3 mb-4">
                        <Sidebar />
                    </div>

                    {/* Products */}
                    <div className="col-lg-10 col-md-9">
                        <h2 className="mb-3">All Products</h2>
                        {/* Search */}
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="form-control mb-3"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        {/* Price Filters */}
                        <div className="row mb-3">
                            <div className="col">
                                <input
                                    type="number"
                                    min="0"
                                    placeholder="Min Price"
                                    className="form-control"
                                    value={minPrice}
                                    onChange={(e) => setMinPrice(e.target.value)}
                                />
                            </div>
                            <div className="col">
                                <input
                                    type="number"
                                    min="0"
                                    placeholder="Max Price"
                                    className="form-control"
                                    value={maxPrice}
                                    onChange={(e) => setMaxPrice(e.target.value)}
                                />
                            </div>
                        </div>
                        {/* Sorting */}
                        <select
                            className="form-select mb-3"
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="">Sort By</option>
                            <option value="low">
                                Price Low to High
                            </option>
                            <option value="high">
                                Price High to Low
                            </option>
                            <option value="name">
                                Product Name
                            </option>
                            <option value="rating">
                                Rating
                            </option>
                        </select>
                        <div className="row">
                            {filteredProducts.map(product => (
                                <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={product.id}>
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductList;
