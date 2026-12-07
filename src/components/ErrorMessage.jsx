import "../styles/error.css";

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container">
      <div className="error-icon">!</div>

      <h2>Oops! Something went wrong.</h2>

      <p>{message || "Unable to load products. Please try again."}</p>

      {onRetry && (
        <button className="retry-btn" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;