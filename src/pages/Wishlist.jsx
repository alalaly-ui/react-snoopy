import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

/* ADDED wishlist page */
const Wishlist = () => {
    const { wishlist } = useContext(WishlistContext);

    return (
        <div className="container mt-4">
            <h2 className="mb-4">
                Wishlist
            </h2>

            <div className="row">
                {wishlist.map(product => (
                    <div
                        className="col-lg-4" key={product.id}
                    >
                        <ProductCard
                            product={product} 
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Wishlist;