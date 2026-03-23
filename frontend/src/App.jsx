import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Example fetch to the Express backend
  useEffect(() => {
    // Adding a slight delay to simulate network latency for the spinner
    setTimeout(() => {
      fetch("http://localhost:5000/api/items")
        .then((res) => {
          if (!res.ok) {
            throw new Error("Network response was not ok");
          }
          return res.json();
        })
        .then((data) => {
          setProducts(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching data:", err);
          setError("Failed to fetch products. Please check if the backend is running.");
          setLoading(false);
        });
    }, 1000); // 1-second delay to test the spinner
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Product Catalog</h1>
        <p>Experiment 3.1.1</p>
      </header>
      
      <main className="container">
        {/* Error Alert */}
        {error && (
          <div className="error-alert">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Loading Spinner */}
        {loading && !error && (
          <div className="spinner-container">
            <div className="loading-spinner"></div>
            <p>Loading products...</p>
          </div>
        )}

        {/* Responsive Grid of Products */}
        {!loading && !error && (
          <>
            {products.length === 0 ? (
              <div className="empty-state">
                <p>No products found in MongoDB.</p>
                <p>Use Postman to <code>POST http://localhost:5000/api/items</code></p>
                <p>Example JSON: <code>{`{"name": "Laptop", "description": "High performance laptop"}`}</code></p>
              </div>
            ) : (
              <div className="product-grid">
                {products.map((product, index) => (
                  <div className="product-card" key={index}>
                    <div className="product-image-placeholder">
                      {product.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
