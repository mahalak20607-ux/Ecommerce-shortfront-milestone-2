
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import "../styles/product-details.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProductById(id);
      setProduct(data);
    } catch (err) {
      setError(err.message || "Unable to load product details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (loading) return <Loading />;

  if (error) {
    return <ErrorMessage message={error} onRetry={loadProduct} />;
  }

  if (!product || !product.id) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <main className="details-page">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <section className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p className="details-category">{product.category}</p>

          <h1>{product.title}</h1>

          <div className="details-rating">
            <span>★</span> {product.rating?.rate ?? "N/A"}
            <small>
              ({product.rating?.count ?? 0} reviews)
            </small>
          </div>

          <p className="details-description">
            {product.description}
          </p>

          <h2 className="details-price">
            ${product.price.toFixed(2)}
          </h2>

          <button
            className="details-cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
