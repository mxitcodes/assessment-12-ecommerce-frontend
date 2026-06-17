import React from 'react';
import { FiAlertCircle } from 'react-icons/fi';

const ErrorComponent = ({ message, onRetry }) => {
  return (
    <div className="error-container">
      <FiAlertCircle className="error-icon" />
      <h2>Oops! Something went wrong.</h2>
      <p style={{ color: 'var(--text-muted)' }}>{message || 'Failed to fetch data'}</p>
      {onRetry && (
        <button className="btn btn-outline" onClick={onRetry} style={{ marginTop: '1rem' }}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorComponent;
