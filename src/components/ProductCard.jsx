import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from "../context/WishlistContext";
import { RecentlyViewedContext } from "../context/RecentlyViewedContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const { wishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);
  const inWishlist = wishlist.find(item => item.id === product.id);
  const handleWishlistClick = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const { addToRecentlyViewed } = useContext(RecentlyViewedContext); 
  const handleView = () => {
    addToRecentlyViewed(product);
  };

  return (
    <div className="card h-100 shadow-sm">

      {/* Image wrapper for zoom and badge */}
      <div className="product-img-wrapper position-relative">
        {/* Sale badge */}
        {product.discount && (
          <div className="sale-badge">-{product.discount}%
          </div>
        )}

        <img
          src={product.image}
          className="card-img-top product-img"
          alt={product.name}
        />
      </div>

      <div className="card-body d-flex flex-column">

        <h6 className="card-title" onClick={handleView}>{product.name}</h6>

        {/* Star rating */}
        <div className="mb-2 text-warning">
          {[...Array(5)].map((star, index) => (
            <i
              key={index}
              className={`fa-star ${index < product.rating ? 'fas' : 'far'} fa`}
            ></i>
          ))}
        </div>

        {/* Price section */}
        <div className="mb-2">
          <span className="text-muted text-decoration-line-through me-2">
            ₱{product.oldPrice.toFixed(2)}
          </span>
          <span className="fw-bold text-danger">
            ₱{product.price.toFixed(2)}
          </span>
        </div>

        {/* Add to Cart */}
        <button className="btn btn-primary mt-auto"
          onClick={() => addToCart(product)}>
          <i className="fas fa-shopping-cart me-2"></i>
          Add to Cart
        </button>

        {/* Add to Wishlist */}
        <button
          className={`w-100 ${inWishlist ? 'btn btn-danger' : 'btn btn-outline-danger'}`}
          onClick={handleWishlistClick}
        >
          {inWishlist ? '🗑 Remove from Wishlist' : '❤ Add to Wishlist'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
