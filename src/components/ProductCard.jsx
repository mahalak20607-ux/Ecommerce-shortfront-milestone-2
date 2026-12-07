
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/product.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">

      <Link
        to={`/product/${product.id}`}
        className="product-image-link"
      >
        <div className="product-image">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
          />
        </div>
      </Link>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        <div className="product-rating">
          <span>★</span>
          {product.rating?.rate ?? "N/A"}
          <small>
            ({product.rating?.count ?? 0} reviews)
          </small>
        </div>

        <div className="product-bottom">
          <span className="product-price">
            ${product.price.toFixed(2)}
          </span>

          <button
            className="add-cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>

      </div>
    </article>
  );
}

export default ProductCard;
