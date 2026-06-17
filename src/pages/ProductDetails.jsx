import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockProducts } from '../data/mockProducts';
import { FiArrowLeft, FiShoppingCart, FiStar } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import ErrorComponent from '../components/ErrorComponent';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  const fetchProduct = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate network delay
      setTimeout(() => {
        const foundProduct = mockProducts.find(p => p.id === parseInt(id));
        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError('Product not found');
        }
        setLoading(false);
      }, 500);
    } catch (err) {
      setError(err.message || 'Failed to fetch product details');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorComponent message={error} onRetry={fetchProduct} />;
  if (!product) return <ErrorComponent message="Product not found" />;

  return (
    <div className="container page-container animate-fade-in">
      <Link to="/" className="back-link">
        <FiArrowLeft /> Back to Products
      </Link>
      
      <div className="product-details-grid">
        <div className="details-image-container">
          <img src={product.image} alt={product.title} className="details-image" />
        </div>
        <div className="details-info">
          <span className="product-category">{product.category}</span>
          <h1 className="details-title">{product.title}</h1>
          
          <div className="details-rating">
            <span className="rating-stars">
              <FiStar className="star-icon filled" />
              <span className="rating-rate">{product.rating?.rate}</span>
            </span>
            <span className="rating-count">({product.rating?.count} reviews)</span>
          </div>
          
          <div className="details-price">${product.price.toFixed(2)}</div>
          
          <p className="details-description">{product.description}</p>
          
          <div className="details-actions">
            <button 
              className="btn btn-primary btn-lg" 
              onClick={() => addToCart(product)}
            >
              <FiShoppingCart /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
