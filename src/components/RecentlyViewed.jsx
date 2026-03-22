import { useContext } from "react";
import { RecentlyViewedContext } from "../context/RecentlyViewedContext";
import ProductCard from "./ProductCard";

const RecentlyViewed = () => {
  const { recentlyViewed } = useContext(RecentlyViewedContext);

  if (recentlyViewed.length === 0) return null;

  return (
    <div className="container mt-5">
      <h3 className="mb-3">Recently Snooped Products</h3>
      <div className="row">
        {recentlyViewed.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentlyViewed;