import React, { useEffect, useState } from 'react';
import { mockProducts } from '../data/mockProducts';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorComponent from '../components/ErrorComponent';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate network delay
      setTimeout(() => {
        setProducts(mockProducts);
        setLoading(false);
      }, 500);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorComponent message={error} onRetry={fetchProducts} />;

  return (
    <div className="container page-container">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Discover Products</h1>
        <p style={{ color: 'var(--text-muted)' }}>Explore our latest collection of premium items.</p>
      </div>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
