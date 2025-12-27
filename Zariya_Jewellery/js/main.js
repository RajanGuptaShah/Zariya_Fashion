<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ZARIYA - Luxury Fashion Jewellery</title>
    <meta name="description" content="ZARIYA offers luxury-inspired fashion jewellery for modern style. Explore our collection of elegant earrings, necklaces, rings, and bracelets.">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- Custom CSS -->
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/pages.css">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar">
        <div class="nav-container">
            <a href="index.html" class="logo">ZARIYA</a>
            
            <ul class="nav-menu">
                <li><a href="index.html" class="active">Home</a></li>
                <li><a href="shop.html">Shop</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>

            <div class="nav-icons">
                <a href="cart.html" class="nav-icon">
                    <i class="fas fa-shopping-cart"></i>
                    <span class="cart-count">0</span>
                </a>
                <div class="mobile-menu-toggle">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-content">
            <h1 class="hero-logo">ZARIYA</h1>
            <p class="hero-tagline">Luxury-Inspired Fashion Jewellery</p>
            <p class="hero-description">
                Discover our curated collection of contemporary fashion jewellery<br>
                where modern elegance meets timeless design
            </p>
            <a href="shop.html" class="btn btn-primary">Explore Collection</a>
        </div>
    </section>

    <!-- Featured Collections -->
    <section class="section">
        <div class="container">
            <div class="section-title">
                <h2>Featured Collections</h2>
            </div>

            <div class="collection-categories">
                <a href="shop.html?category=earrings" class="category-card">
                    <div class="category-image">
                        <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600" alt="Earrings">
                    </div>
                    <h3>Earrings</h3>
                    <p>Statement pieces for every occasion</p>
                </a>

                <a href="shop.html?category=necklaces" class="category-card">
                    <div class="category-image">
                        <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600" alt="Necklaces">
                    </div>
                    <h3>Necklaces</h3>
                    <p>Bold designs that make an impact</p>
                </a>

                <a href="shop.html?category=rings" class="category-card">
                    <div class="category-image">
                        <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600" alt="Rings">
                    </div>
                    <h3>Rings</h3>
                    <p>Elegant styles for everyday luxury</p>
                </a>

                <a href="shop.html?category=bracelets" class="category-card">
                    <div class="category-image">
                        <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600" alt="Bracelets">
                    </div>
                    <h3>Bracelets</h3>
                    <p>Sophisticated accessories to elevate your style</p>
                </a>
            </div>
        </div>
    </section>

    <!-- New Arrivals -->
    <section class="section" style="background: var(--color-primary);">
        <div class="container">
            <div class="section-title">
                <h2>New Arrivals</h2>
                <p style="color: var(--color-text-dim); margin-top: 1rem;">Latest additions to our luxury collection</p>
            </div>

            <div class="product-grid" id="featured-products"></div>

            <div class="text-center" style="margin-top: 3rem;">
                <a href="shop.html" class="btn btn-secondary">View All Products</a>
            </div>
        </div>
    </section>

    <!-- Why Choose ZARIYA -->
    <section class="section">
        <div class="container">
            <div class="section-title">
                <h2>Why Choose ZARIYA</h2>
            </div>

            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-gem"></i>
                    </div>
                    <h3>Premium Quality</h3>
                    <p>High-quality fashion jewellery with exquisite finishes and attention to detail</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-truck"></i>
                    </div>
                    <h3>Free Shipping</h3>
                    <p>Complimentary delivery on all orders above NPR 5,000 across Nepal</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-shield-alt"></i>
                    </div>
                    <h3>Secure Shopping</h3>
                    <p>Safe and secure checkout with multiple payment options including COD</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-redo"></i>
                    </div>
                    <h3>Easy Returns</h3>
                    <p>Hassle-free 7-day return policy for unworn items</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Instagram Section -->
    <section class="section" style="background: var(--color-primary);">
        <div class="container">
            <div class="section-title">
                <h2>Follow Us on Instagram</h2>
                <p style="color: var(--color-text-dim); margin-top: 1rem;">
                    <a href="https://www.instagram.com/zariya.luxury/" target="_blank" style="color: var(--color-gold);">
                        @zariya.luxury
                    </a>
                </p>
            </div>

            <div class="instagram-grid">
                <a href="https://www.instagram.com/zariya.luxury/" target="_blank" class="instagram-item">
                    <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400" alt="ZARIYA Instagram">
                    <div class="instagram-overlay">
                        <i class="fab fa-instagram"></i>
                    </div>
                </a>
                <a href="https://www.instagram.com/zariya.luxury/" target="_blank" class="instagram-item">
                    <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400" alt="ZARIYA Instagram">
                    <div class="instagram-overlay">
                        <i class="fab fa-instagram"></i>
                    </div>
                </a>
                <a href="https://www.instagram.com/zariya.luxury/" target="_blank" class="instagram-item">
                    <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400" alt="ZARIYA Instagram">
                    <div class="instagram-overlay">
                        <i class="fab fa-instagram"></i>
                    </div>
                </a>
                <a href="https://www.instagram.com/zariya.luxury/" target="_blank" class="instagram-item">
                    <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400" alt="ZARIYA Instagram">
                    <div class="instagram-overlay">
                        <i class="fab fa-instagram"></i>
                    </div>
                </a>
                <a href="https://www.instagram.com/zariya.luxury/" target="_blank" class="instagram-item">
                    <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400" alt="ZARIYA Instagram">
                    <div class="instagram-overlay">
                        <i class="fab fa-instagram"></i>
                    </div>
                </a>
                <a href="https://www.instagram.com/zariya.luxury/" target="_blank" class="instagram-item">
                    <img src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400" alt="ZARIYA Instagram">
                    <div class="instagram-overlay">
                        <i class="fab fa-instagram"></i>
                    </div>
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>ZARIYA</h3>
                    <p>Luxury-inspired fashion jewellery for the modern woman. Elevate your style with our curated collection of elegant pieces.</p>
                    <div class="social-links">
                        <a href="https://www.instagram.com/zariya.luxury/" target="_blank" class="social-icon">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="https://wa.me/919508141514" target="_blank" class="social-icon">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                </div>

                <div class="footer-section">
                    <h3>Quick Links</h3>
                    <p><a href="index.html">Home</a></p>
                    <p><a href="shop.html">Shop</a></p>
                    <p><a href="about.html">About Us</a></p>
                    <p><a href="contact.html">Contact</a></p>
                </div>

                <div class="footer-section">
                    <h3>Customer Service</h3>
                    <p><a href="contact.html">Shipping Information</a></p>
                    <p><a href="contact.html">Returns & Exchanges</a></p>
                    <p><a href="contact.html">Payment Options</a></p>
                    <p><a href="contact.html">FAQs</a></p>
                </div>

                <div class="footer-section">
                    <h3>Contact Us</h3>
                    <p><i class="fas fa-phone"></i> 9818761149</p>
                    <p><i class="fab fa-whatsapp"></i> +91 9508141514</p>
                    <p><i class="fas fa-envelope"></i> rajang1201@gmail.com</p>
                    <p><i class="fab fa-instagram"></i> @zariya.luxury</p>
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; 2024 ZARIYA. All rights reserved. | Luxury Fashion Jewellery</p>
            </div>
        </div>
    </footer>

    <!-- Chatbot -->
    <div class="chatbot-trigger">
        <i class="fas fa-comment-dots"></i>
    </div>

    <div class="chatbot-window">
        <div class="chatbot-header">
            <h3>ZARIYA Assistant</h3>
            <span class="chatbot-close"><i class="fas fa-times"></i></span>
        </div>
        <div class="chatbot-messages"></div>
        <div class="chatbot-input">
            <input type="text" placeholder="Type your message...">
            <button><i class="fas fa-paper-plane"></i></button>
        </div>
    </div>

    <!-- JavaScript -->
    <script src="js/main.js"></script>
    <script>
        // Load featured products on home page
        document.addEventListener('DOMContentLoaded', () => {
            const featuredProducts = products.filter(p => p.badge).slice(0, 4);
            renderProducts(featuredProducts, 'featured-products');
        });
    </script>
</body>
</html>
