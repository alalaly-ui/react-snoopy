import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Sidebar() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetch("https://react-snoopy-backend.onrender.com/api/categories")
            .then((res) => res.json())
            .then((data) => {
                setCategories(data);
            })
            .catch((err) => {
                console.error("Error fetching categories:", err);
            });
    }, []);

    return (
        <div className="sidebar">
            <h3>Categories</h3>
            <div className="list-group">
                <Link
                    to="/products"
                    className="list-group-item list-group-item-action"
                >
                    All Products
                </Link>

                {categories.map((category, index) => (
                    <Link
                        key={index}
                        to={`/products?category=${category}`}
                        className="list-group-item list-group-item-action"
                    >
                        {category}
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default Sidebar;