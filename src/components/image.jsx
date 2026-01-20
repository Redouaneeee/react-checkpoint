import React from 'react';
import product from '../product';
import { Image } from 'react-bootstrap';

function ProductImage() {
    return (
        <div className="image-container text-center p-4">
            <Image 
                src={product.image} 
                alt={product.name}
                className="product-image img-fluid rounded shadow-lg"
                style={{ 
                    maxHeight: '350px',
                    objectFit: 'contain',
                    border: '1px solid #e0e0e0',
                    transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
            <div className="mt-3 d-flex justify-content-center gap-2 flex-wrap">
                <span className="badge bg-info fs-6 p-2">🔥 Bestseller</span>
                <span className="badge bg-warning text-dark fs-6 p-2">⚡ Limited Stock</span>
                <span className="badge bg-danger fs-6 p-2">🎁 Free Gift Included</span>
            </div>
        </div>
    );
}

export default ProductImage;