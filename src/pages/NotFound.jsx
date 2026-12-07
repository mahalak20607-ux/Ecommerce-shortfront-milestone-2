
import { Link } from "react-router-dom";
import "../styles/not-found.css";

function NotFound() {
  return (
    <main className="not-found-page">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>
        Sorry! The page you're looking for doesn't exist
        or may have been moved.
      </p>

      <Link to="/" className="home-button">
        Back to Home
      </Link>
    </main>
  );
}

export default NotFound;
