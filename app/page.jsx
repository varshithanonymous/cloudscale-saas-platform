export default function Home() {
  return (
    <>
      <nav>
        <div className="container">
          <h2>CloudScale SaaS Platform</h2>
        </div>
      </nav>

      <div className="hero">
        <div>
          <h1>CloudScale SaaS Platform</h1>
          <p>Build, scale, and manage your SaaS application with ease using our all-in-one platform.</p>
          <a href="#contact" className="btn">Get Started</a>
        </div>
      </div>

      <section>
        <div className="container">
          <h2>Features</h2>
          <div className="grid">
            <div className="card"><h3>User Onboarding</h3><p>Simplify account creation, email verification, and profile setup seamlessly.</p></div>
        <div className="card"><h3>Subscription Management</h3><p>Streamline billing and subscriptions with secure Stripe integration.</p></div>
        <div className="card"><h3>Admin Dashboard</h3><p>Monitor users, analytics, and manage subscriptions in one place.</p></div>
        <div className="card"><h3>Custom Analytics</h3><p>Track user behavior and key metrics for better insights.</p></div>
        <div className="card"><h3>Secure Authentication</h3><p>Enable secure logins with email, password, and OAuth support.</p></div>
        <div className="card"><h3>API Rate-Limiting</h3><p>Prevent misuse with scalable API request rate management.</p></div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <h2>Our Services</h2>
          <div className="grid">
            <div className="card"><h3>SaaS Development</h3><p>We help you design and launch a fully functional SaaS platform quickly.</p></div>
        <div className="card"><h3>Subscription Integration</h3><p>Implement secure billing and payment systems with Stripe integration.</p></div>
        <div className="card"><h3>Custom Analytics</h3><p>Set up comprehensive analytics to monitor performance and user behavior.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2>What People Say</h2>
          <div className="grid">
            <div className="card testimonial"><p>"This platform made launching our SaaS product incredibly easy and stress-free."</p><h4>Jane Smith</h4><span>Startup Founder</span></div>
        <div className="card testimonial"><p>"The subscription management tools saved us countless hours of development time."</p><h4>John Doe</h4><span>Product Manager</span></div>
        <div className="card testimonial"><p>"A complete solution for startups looking to build and scale quickly."</p><h4>Emily Davis</h4><span>Tech Consultant</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="about">
            <h2>About Us</h2>
            <p>Our platform empowers businesses to build, launch, and scale SaaS applications with cutting-edge tools and seamless integrations.</p>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="cta">
            <h2>Start building your SaaS today!</h2>
            <a href="#" className="btn">Contact Us</a>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2024 CloudScale SaaS Platform. All rights reserved.</p>
      </footer>
    </>
  );
}