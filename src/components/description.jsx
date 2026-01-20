import React from 'react';
import product from '../product';
import { Card } from 'react-bootstrap';

function Description() {
    return (
        <Card.Body className="description-container">
            <Card.Text className="product-description fs-5">
                {product.description}
            </Card.Text>
            <div className="mt-4">
                <h5 className="text-secondary mb-3">✨ Key Features:</h5>
                <ul className="feature-list">
                    <li className="mb-2">
                        <i className="bi bi-cpu me-2 text-primary"></i>
                        M3 Pro or M3 Max chip with up to 16-core CPU
                    </li>
                    <li className="mb-2">
                        <i className="bi bi-display me-2 text-primary"></i>
                        16.2-inch Liquid Retina XDR display
                    </li>
                    <li className="mb-2">
                        <i className="bi bi-battery-full me-2 text-primary"></i>
                        Up to 22 hours of battery life
                    </li>
                    <li className="mb-2">
                        <i className="bi bi-lightning-charge me-2 text-primary"></i>
                        140W USB-C Power Adapter included
                    </li>
                    <li className="mb-2">
                        <i className="bi bi-speaker me-2 text-primary"></i>
                        Six-speaker sound system with Spatial Audio
                    </li>
                </ul>
            </div>
        </Card.Body>
    );
}

export default Description;