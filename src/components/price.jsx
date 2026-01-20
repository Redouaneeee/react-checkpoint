import React from 'react';
import product from '../product';

function Price() {
    return (
        <div className="price-container mb-3">
            <span className="price-tag badge bg-success fs-5 p-3 shadow">
                {product.price}
            </span>
            <div className="mt-2">
                <span className="text-muted">Free shipping • 24-month financing available</span>
            </div>
        </div>
    );
}

export default Price;