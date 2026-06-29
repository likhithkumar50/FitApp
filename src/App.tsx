import './App.css';

const Navbar = () => (
  <nav className="navbar">
    <div className="nav-brand">FitApp</div>
    <div className="nav-links">
      <a href="#shop" className="nav-link">Shop</a>
      <a href="#about" className="nav-link">Our Roots</a>
      <a href="#journal" className="nav-link">Journal</a>
    </div>
    <div className="nav-actions">
      <button className="btn-secondary">Your Harvest (3)</button>
    </div>
  </nav>
);

const Hero = () => (
  <section className="hero">
    <div className="container">
      <div className="hero-content">
        <h1 className="hero-title">Nourish deeply.<br/>Hydrate naturally.</h1>
        <p className="hero-subtitle">
          Discover our summer collection of raw, organic hydration sourced directly from the earth. 
          Vibrant, healthy, and exceptionally fresh.
        </p>
        <button className="btn-primary">Shop Hydration</button>
      </div>
    </div>
  </section>
);

const FeaturedCollection = () => {
  const products = [
    {
      id: 1,
      name: "Organic Watermelon",
      price: "$6.99",
      image: "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?q=80&w=1000&auto=format&fit=crop",
      tag: "Seasonal"
    },
    {
      id: 2,
      name: "Raw Coconut Water",
      price: "$4.50",
      image: "https://images.unsplash.com/photo-1523428987114-1e0e8e9ea98b?q=80&w=1000&auto=format&fit=crop",
      tag: "Best Seller",
      sale: true
    },
    {
      id: 3,
      name: "English Cucumbers",
      price: "$3.99",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Tropical Pineapple",
      price: "$5.99",
      image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <section id="shop" className="collection">
      <div className="container">
        <h2 className="section-title">Summer Hydration</h2>
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              {product.sale && <span className="badge-sale">Sale</span>}
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                {product.tag && <span className="chip">{product.tag}</span>}
                <h3>{product.name}</h3>
                <div className="product-actions">
                  <span className="product-price">{product.price}</span>
                  <button className="btn-primary">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>FitApp</h2>
          <p>Rooted in wellness. Sourced with care.</p>
        </div>
        <div className="footer-links">
          <h4>Shop</h4>
          <ul>
            <li><a href="#">Hydration</a></li>
            <li><a href="#">Pantry</a></li>
            <li><a href="#">Bundles</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Company</h4>
          <ul>
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Sourcing</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 FitApp. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <FeaturedCollection />
      <Footer />
    </div>
  );
};

export default App;
