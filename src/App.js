import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="wrapper">
      <nav className="nav">
        <div className="logo">
          <span className="logo-mark">V</span>
          Vascer Foods
        </div>
        <div className="nav-links">
          <a href="#heritage">Heritage</a>
          <a href="#products">Products</a>
          <a href="#sourcing">Sourcing</a>
          <button className="nav-cta">Contact</button>
        </div>
      </nav>

      <section className={`hero ${isVisible ? 'hero-visible' : ''}`}>
        <div className="hero-content">
          <div className="hero-label">Est. 2024 • Artisan Grains</div>
          <h1>
            <span className="hero-title-line">Redefining the</span>
            <span className="hero-title-line hero-title-accent">Morning Ritual.</span>
          </h1>
          <p className="hero-description">
            Experience the intersection of ancient grains and modern nutrition. 
            Crafted for those who demand excellence before the sun rises.
          </p>
          <div className="hero-cta-group">
            <button className="btn btn-primary">Shop the Collection</button>
            <button className="btn btn-secondary">Learn Our Story</button>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Organic</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">6hr</div>
              <div className="stat-label">Energy Release</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">Zero</div>
              <div className="stat-label">Additives</div>
            </div>
          </div>
        </div>
        
        <div className="hero-image-container">
          <div 
            className="hero-image-wrapper"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            <img 
              className="main-img" 
              src="https://images.unsplash.com/photo-1521483451569-e33803c0330c?auto=format&fit=crop&q=80&w=1000" 
              alt="Premium Artisan Cereal" 
            />
            <div className="image-accent-box"></div>
          </div>
          <div className="hero-badge">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="38" stroke="currentColor" strokeWidth="2"/>
              <text x="40" y="35" textAnchor="middle" fontSize="10" fontWeight="600" fill="currentColor">PREMIUM</text>
              <text x="40" y="48" textAnchor="middle" fontSize="10" fontWeight="600" fill="currentColor">QUALITY</text>
            </svg>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-header">
          <span className="section-label">Our Promise</span>
          <h2>Uncompromising Excellence</h2>
        </div>

        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <h3>Purity Guaranteed</h3>
            <p>Non-GMO, single-origin grains sourced directly from sustainable European cooperatives with full traceability.</p>
            <div className="feature-link">Learn more →</div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <h3>Sustained Release</h3>
            <p>Engineered complex carbohydrates providing up to 6 hours of focused cognitive energy throughout your day.</p>
            <div className="feature-link">Learn more →</div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3>Culinary Grade</h3>
            <p>Developed in collaboration with Michelin-starred nutritionists for an unrivaled texture and flavor profile.</p>
            <div className="feature-link">Learn more →</div>
          </div>
        </div>
      </section>

      <section className="products-showcase">
        <div className="section-header">
          <span className="section-label">Our Collection</span>
          <h2>Signature Blends</h2>
          <p className="section-description">
            Each blend is carefully crafted to deliver specific nutritional benefits 
            while maintaining exceptional taste and texture.
          </p>
        </div>

        <div className="products-grid">
          <div className="product-card">
            <div className="product-image">
              <img src="https://th.bing.com/th/id/OIP.9BvldJkB2sEGuMD-JjTAgwHaE7?w=301&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Ancient Grains" />
              <div className="product-badge">Bestseller</div>
            </div>
            <div className="product-info">
              <h3>Ancient Grains Reserve</h3>
              <p>Heritage quinoa, amaranth, and spelt with wild blueberries and maple crystals.</p>
              <div className="product-meta">
                <span className="product-price">$24.99</span>
              </div>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">
              <img src="https://true-north-kitchen.com/wp-content/uploads/2020/03/Baked-Nordic-Oat-and-Rye-Porridge-4.jpg" alt="Nordic Oats" />
              <div className="product-badge new">New</div>
            </div>
            <div className="product-info">
              <h3>Nordic Oats Collection</h3>
              <p>Steel-cut Scandinavian oats with toasted hazelnuts and wild lingonberries.</p>
              <div className="product-meta">
                <span className="product-price">$22.99</span><br></br>
              </div>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">
              <img src="https://th.bing.com/th/id/OIP.iaKXnfbeqRCHVSDHjASIYAHaGx?w=189&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Mediterranean Mix" />
            </div>
            <div className="product-info">
              <h3>Mediterranean Medley</h3>
              <p>Whole grain farro with sun-dried figs, almonds, and golden honey.</p>
              <div className="product-meta">
                <span className="product-price">$26.99</span>
              </div>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">
              <img src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800" alt="Protein Power" />
            </div>
            <div className="product-info">
              <h3>Protein Power Blend</h3>
              <p>Hemp hearts, chia seeds, and buckwheat with dark cacao nibs.</p>
              <div className="product-meta">
                <span className="product-price">$28.99</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="process-timeline">
        <div className="section-header dark">
          <span className="section-label">Our Process</span>
          <h2>From Field to Table</h2>
          <p className="section-description">
            Every batch undergoes rigorous quality control and artisanal preparation 
            to ensure the highest standards.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-number">01</div>
            <div className="timeline-content">
              <h3>Sustainable Sourcing</h3>
              <p>We partner with certified organic farms across Europe, selecting only the finest heritage grains grown in mineral-rich soil.</p>
            </div>
            <div className="timeline-image">
              <img src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=600" alt="Farming" />
            </div>
          </div>

          <div className="timeline-item reverse">
            <div className="timeline-number">02</div>
            <div className="timeline-content">
              <h3>Artisan Milling</h3>
              <p>Grains are stone-milled in small batches using traditional methods that preserve nutrients and enhance natural flavors.</p>
            </div>
            <div className="timeline-image">
              <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600" alt="Milling" />
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-number">03</div>
            <div className="timeline-content">
              <h3>Precision Blending</h3>
              <p>Each ingredient is carefully measured and combined by our master blenders to achieve perfect nutritional balance.</p>
            </div>
            <div className="timeline-image">
              <img src="https://images.unsplash.com/photo-1556910110-a5a63dfd393c?auto=format&fit=crop&q=80&w=600" alt="Blending" />
            </div>
          </div>

          <div className="timeline-item reverse">
            <div className="timeline-number">04</div>
            <div className="timeline-content">
              <h3>Quality Assurance</h3>
              <p>Every batch is tested for purity, nutritional content, and taste before being packaged in our eco-friendly containers.</p>
            </div>
            <div className="timeline-image">
              <img src="https://images.unsplash.com/photo-1532634922-8fe0b757fb13?auto=format&fit=crop&q=80&w=600" alt="Quality Control" />
            </div>
          </div>
        </div>
      </section>

      <section className="sustainability">
        <div className="sustainability-content">
          <div className="sustainability-text">
            <span className="section-label light">Sustainability</span>
            <h2>Committed to Our Planet</h2>
            <p>
              We believe exceptional quality shouldn't come at the expense of our environment. 
              That's why we've built our entire supply chain around sustainable practices.
            </p>
            
            <div className="sustainability-stats">
              <div className="sustain-stat">
                <div className="sustain-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 3v18h18"/>
                    <path d="M18 17V9"/>
                    <path d="M13 17V5"/>
                    <path d="M8 17v-3"/>
                  </svg>
                </div>
                <div className="sustain-info">
                  <div className="sustain-number">-45%</div>
                  <div className="sustain-label">Carbon Footprint Reduction</div>
                </div>
              </div>

              <div className="sustain-stat">
                <div className="sustain-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                  </svg>
                </div>
                <div className="sustain-info">
                  <div className="sustain-number">100%</div>
                  <div className="sustain-label">Renewable Energy</div>
                </div>
              </div>

              <div className="sustain-stat">
                <div className="sustain-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                    <line x1="12" y1="22.08" x2="12" y2="12"/>
                  </svg>
                </div>
                <div className="sustain-info">
                  <div className="sustain-number">Zero</div>
                  <div className="sustain-label">Plastic Packaging</div>
                </div>
              </div>
            </div>

            <button className="btn btn-light">Learn About Our Impact</button>
          </div>

          <div className="sustainability-image">
            <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800" alt="Sustainable Farming" />
          </div>
        </div>
      </section>

      <section className="testimonial">
        <div className="testimonial-content">
          <div className="quote-mark">"</div>
          <blockquote>
            Vascer has fundamentally changed how I approach morning nutrition. 
            The quality is immediately apparent, and the sustained energy is unmatched.
          </blockquote>
          <div className="testimonial-author">
            <div className="author-name">Dr. Sarah Chen</div>
            <div className="author-title">Performance Nutritionist</div>
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="newsletter-container">
          <div className="newsletter-content">
            <h2>Join the Vasces Community</h2>
            <p>
              Get exclusive access to new releases, nutrition insights, and special offers 
              delivered directly to your inbox.
            </p>
          </div>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button className="btn btn-primary">Subscribe</button>
          </div>
          <div className="newsletter-trust">
            <span>Join 50,000+ subscribers</span>
            <span>•</span>
            <span>No spam, unsubscribe anytime</span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-column">
            <div className="footer-logo">
              <span className="logo-mark">V</span>
              Vascer Foods
            </div>
            <p className="footer-tagline">
              Elevating the everyday through exceptional grain cultivation.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#products">Products</a>
            <a href="#heritage">Our Heritage</a>
            <a href="#sourcing">Sourcing</a>
            <a href="#sustainability">Sustainability</a>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <a href="#faq">FAQ</a>
            <a href="#shipping">Shipping</a>
            <a href="#returns">Returns</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h4>Connect</h4>
            <a href="#instagram">Instagram</a>
            <a href="#newsletter">Newsletter</a>
            <a href="#wholesale">Wholesale</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Vascer Foods International. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy</a>
            <span>•</span>
            <a href="#terms">Terms</a>
            <span>•</span>
            <a href="#tracking">Tracking</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;