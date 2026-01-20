import React from 'react';
import { Container, Card, Button, Row, Col, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import components
import Name from './components/name';
import Price from './components/price';
import Description from './components/description';
import ProductImage from './components/image';
import redouane from './redo.jpg'
// Import the product data
import product from './product'; 


const firstName = "Redouane"; 


const profileImage = redouane;

function App() {
    return (
        <Container className="my-5 py-4">
            {/* Header */}
            <header className="text-center mb-5">
                <h1 className="display-4 fw-bold gradient-text mb-3">
                    🚀 Premium Tech Store
                </h1>
                <p className="lead text-muted">
                    Discover cutting-edge technology with exclusive deals
                </p>
            </header>
            
            {/* Main Product Card */}
            <Row className="justify-content-center">
                <Col lg={10} xl={8}>
                    <Card className="shadow-lg border-0 product-card">
                        {/* Card Header */}
                        <Card.Header className="card-header-gradient text-white py-3">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <Badge bg="light" text="dark" className="me-2">🏆 Editor's Choice</Badge>
                                    <Badge bg="warning" text="dark">#1 Best Seller</Badge>
                                </div>
                                <span className="fst-italic">🔥 456 bought in last 24 hours</span>
                            </div>
                        </Card.Header>
                        
                        {/* Card Body */}
                        <Row className="g-0">
                            <Col md={6} className="border-end">
                                <ProductImage />
                            </Col>
                            <Col md={6}>
                                <Card.Body className="p-4 p-md-5">
                                    <Name />
                                    
                                    <div className="rating mb-3">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className="text-warning fs-4">★</span>
                                        ))}
                                        <span className="ms-2 text-muted">(2,456 reviews)</span>
                                    </div>
                                    
                                    <hr className="my-4" />
                                    
                                    <Price />
                                    
                                    <div className="mb-4">
                                        <span className="text-success fw-bold me-3">
                                            <i className="bi bi-check-circle-fill me-1"></i>
                                            In Stock
                                        </span>
                                        <span className="text-muted">
                                            <i className="bi bi-truck me-1"></i>
                                            Delivery by tomorrow
                                        </span>
                                    </div>
                                    
                                    <Description />
                                    
                                    {/* Action Buttons */}
                                    <div className="d-grid gap-3 mt-5">
                                        <Button 
                                            variant="primary" 
                                            size="lg" 
                                            className="shadow-sm py-3 fw-bold"
                                        >
                                            <i className="bi bi-cart-plus me-2"></i>
                                            Add to Cart - {product.price} {/* FIXED: Now product is imported */}
                                        </Button>
                                        
                                        <div className="d-flex gap-2">
                                            <Button 
                                                variant="outline-primary" 
                                                size="lg"
                                                className="flex-fill"
                                            >
                                                <i className="bi bi-heart me-2"></i>
                                                Wishlist
                                            </Button>
                                            <Button 
                                                variant="outline-success" 
                                                size="lg"
                                                className="flex-fill"
                                            >
                                                <i className="bi bi-lightning me-2"></i>
                                                Buy Now
                                            </Button>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Col>
                        </Row>
                        
                        {/* Card Footer */}
                        <Card.Footer className="text-muted d-flex justify-content-between align-items-center py-3">
                            <small>
                                <i className="bi bi-shield-check text-success me-1"></i>
                                2-Year Warranty Included
                            </small>
                            <small>
                                <i className="bi bi-arrow-repeat text-primary me-1"></i>
                                30-Day Return Policy
                            </small>
                            <small>
                                <i className="bi bi-credit-card text-info me-1"></i>
                                Secure Payment
                            </small>
                        </Card.Footer>
                    </Card>
                </Col>
            </Row>

            {/* Personal Greeting Section */}
            <div className="greeting-section mt-5 p-5 rounded-4 shadow">
                <Row className="align-items-center">
                    <Col md={8}>
                        <div className="mb-4">
                            <h2 className="display-6 fw-bold mb-3">
                                {firstName 
                                    ? `🎉 Welcome back, ${firstName}!` 
                                    : "👋 Hello there, Stranger!"
                                }
                            </h2>
                            <p className="fs-5 text-muted">
                                {firstName 
                                    ? `We've curated some exclusive deals just for you, ${firstName}. Check out personalized recommendations below!`
                                    : "Sign in to unlock personalized recommendations, track orders, and enjoy member-only discounts!"
                                }
                            </p>
                        </div>
                        
                        {firstName ? (
                            <div className="d-flex gap-3 flex-wrap">
                                <Button variant="success" size="lg" className="px-4">
                                    <i className="bi bi-gift me-2"></i>
                                    Your Exclusive Offers
                                </Button>
                                <Button variant="outline-primary" size="lg" className="px-4">
                                    <i className="bi bi-clock-history me-2"></i>
                                    Order History
                                </Button>
                                <Button variant="outline-secondary" size="lg" className="px-4">
                                    <i className="bi bi-gear me-2"></i>
                                    Account Settings
                                </Button>
                            </div>
                        ) : (
                            <div className="d-flex gap-3 flex-wrap">
                                <Button variant="primary" size="lg" className="px-4">
                                    <i className="bi bi-box-arrow-in-right me-2"></i>
                                    Sign In to Your Account
                                </Button>
                                <Button variant="outline-success" size="lg" className="px-4">
                                    <i className="bi bi-person-plus me-2"></i>
                                    Create New Account
                                </Button>
                            </div>
                        )}
                    </Col>
                    
                    <Col md={4} className="text-center">
                        {firstName ? (
                            <div className="profile-display">
                                <div className="profile-image-container mx-auto">
                                    <img 
                                        src={profileImage} 
                                        alt={`${firstName}'s profile`}
                                        className="img-fluid rounded-circle border border-4 border-primary shadow"
                                        style={{
                                            width: '150px',
                                            height: '150px',
                                            objectFit: 'cover'
                                        }}
                                    />
                                </div>
                                <div className="mt-3">
                                    <h4 className="fw-bold">{firstName}</h4>
                                    <p className="text-muted mb-0">Premium Member</p>
                                    <Badge bg="info" className="mt-2">
                                        <i className="bi bi-star-fill me-1"></i>
                                        Elite Customer
                                    </Badge>
                                </div>
                            </div>
                        ) : (
                            <div className="anonymous-user">
                                <div className="mb-3">
                                    <div className="anonymous-avatar mx-auto">
                                        <div style={{
                                            width: '120px',
                                            height: '120px',
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '3rem',
                                            color: 'white',
                                            margin: '0 auto'
                                        }}>
                                            ?
                                        </div>
                                    </div>
                                </div>
                                <p className="text-muted">
                                    Sign in to see your profile
                                </p>
                            </div>
                        )}
                    </Col>
                </Row>
            </div>

            {/* Footer */}
            <footer className="text-center mt-5 pt-5 border-top">
                <div className="mb-4">
                    <h5 className="fw-bold mb-3">Tech Features Used:</h5>
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                        <Badge bg="dark" className="px-3 py-2 fs-6">
                            <i className="bi bi-react me-1"></i>
                            React 18 + Vite
                        </Badge>
                        <Badge bg="info" className="px-3 py-2 fs-6">
                            <i className="bi bi-bootstrap me-1"></i>
                            React Bootstrap
                        </Badge>
                        <Badge bg="success" className="px-3 py-2 fs-6">
                            <i className="bi bi-code-slash me-1"></i>
                            JSX Components
                        </Badge>
                        <Badge bg="warning" text="dark" className="px-3 py-2 fs-6">
                            <i className="bi bi-palette me-1"></i>
                            Custom CSS
                        </Badge>
                    </div>
                </div>
                <p className="text-muted">
                    Made with ❤️ using React & Vite | 
                    <span className="ms-2">Components: Name, Price, Description, Image</span>
                </p>
                <p className="text-muted small">
                    This project demonstrates React components, props, conditional rendering, and styling
                </p>
            </footer>
        </Container>
    );
}

export default App;