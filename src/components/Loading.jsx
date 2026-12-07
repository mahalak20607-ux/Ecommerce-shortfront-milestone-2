import "../styles/loading.css";

function Loading() {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <h3>Loading Products</h3>
      <p>Please wait while we find the best products for you.</p>
    </div>
  );
}

export default Loading;