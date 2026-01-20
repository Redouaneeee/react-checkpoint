import React from 'react';
import product from '../product';

function Name() {
    return (
        <h2 className="product-name text-primary mb-3" style={{ 
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            fontWeight: '700'
        }}>
            {product.name}
        </h2>
    );
}

export default Name;