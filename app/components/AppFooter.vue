<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h3><span class="logo-icon">☕</span> Artisan Brew</h3>
        <p>Crafting exceptional coffee experiences since 2015. Every cup tells a story of passion, precision, and the pursuit of perfection.</p>
      </div>
      <div class="footer-section">
        <h4>Quick Links</h4>
        <ul>
          <li><NuxtLink to="/#home">Home</NuxtLink></li>
          <li><NuxtLink to="/#gallery">Gallery</NuxtLink></li>
          <li><NuxtLink to="/#about-coffee">About Coffee</NuxtLink></li>
          <li><NuxtLink to="/#featured-blends">Featured Blends</NuxtLink></li>
          <li><NuxtLink to="/#contact">Contact</NuxtLink></li>
        </ul>
      </div>
      <div class="footer-section">
        <h4>Contact Info</h4>
        <p>📍 127 Coffee Lane, Portland, OR 97204</p>
        <p>📞 (503) 555-0142</p>
        <p>✉️ hello@artisanbrew.com</p>
        <p>⏰ Open daily: 7am–8pm</p>
      </div>
      <div class="footer-section">
        <h4>Newsletter</h4>
        <div class="newsletter">
          <input type="email" placeholder="Your email address">
          <button>Subscribe</button>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Artisan Brew. All rights reserved.</p>
      <div class="footer-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(135deg, #2c1810 0%, #1a0f0a 100%);
  color: #d4bca8;
  padding: 3rem 2rem 1.5rem;
}

.footer-content {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-section h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo-icon {
  font-size: 1.5rem;
}

.footer-section h4 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #e8d0b8;
}

.footer-section ul {
  list-style: none;
}

.footer-section ul li {
  margin-bottom: 0.5rem;
}

.footer-section a {
  color: #d4bca8;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-section a:hover {
  color: #E8B87A;
}

.footer-section p {
  margin-bottom: 0.5rem;
  line-height: 1.6;
}

.newsletter {
  display: flex;
  gap: 0.5rem;
}

.newsletter input {
  flex: 1;
  padding: 0.6rem 1rem;
  border: 1px solid #5a3a2a;
  border-radius: 50px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.newsletter input::placeholder {
  color: #a08060;
}

.newsletter button {
  padding: 0.6rem 1.2rem;
  background: linear-gradient(135deg, #8B5E3C 0%, #6B3A2A 100%);
  border: none;
  border-radius: 50px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.newsletter button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.footer-bottom {
  max-width: 1280px;
  margin: 0 auto;
  padding-top: 1.5rem;
  border-top: 1px solid #5a3a2a;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.8rem;
}

.footer-links {
  display: flex;
  gap: 1.5rem;
}

.footer-links a {
  color: #d4bca8;
  text-decoration: none;
}

@media (max-width: 780px) {
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>