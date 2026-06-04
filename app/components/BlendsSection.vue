<template>
  <section id="featured-blends" class="blends-section">
    <div class="container">
      <h2 class="section-title">Featured blends</h2>
      <p class="section-sub">Discover our carefully curated selection of premium coffees. Each blend is sourced from the world's finest growing regions and roasted to perfection.</p>

      <div class="blends-grid">
        <div v-for="blend in featuredBlends" :key="blend.name" class="blend-card">
          <div class="blend-image">
            <img :src="blend.image" :alt="blend.name">
            <div class="roast-badge">{{ blend.roast }}</div>
          </div>
          <div class="blend-content">
            <h3>{{ blend.name }}</h3>
            <p class="origin">📍 {{ blend.origin }}</p>
            <p class="description">{{ blend.description }}</p>
            <div class="flavor-notes">
              <span v-for="note in blend.notes" :key="note" class="flavor-note">{{ note }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="cta-card">
        <div class="cta-content">
          <h3>Can't decide?</h3>
          <p>Visit us in person and let our expert baristas guide you through a tasting journey. We'll help you find the perfect blend for your palate.</p>
          <div class="cta-info">
            <span>🕐 Open daily: 7am – 8pm</span>
            <span>📍 127 Coffee Lane, Portland, OR 97204</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const featuredBlends = [
  {
    name: 'Ethiopian Yirgacheffe',
    roast: 'Light Roast',
    origin: 'Yirgacheffe, Ethiopia',
    description: 'A bright, floral coffee with notes of bergamot and jasmine. Grown at high altitude, this single-origin offers a clean, tea-like body.',
    notes: ['Bergamot', 'Jasmine', 'Citrus'],
    image: 'https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=400&h=300&fit=crop'
  },
  {
    name: 'Colombian Supremo',
    roast: 'Medium Roast',
    origin: 'Huila, Colombia',
    description: 'Rich and balanced with caramel sweetness and nutty undertones. This classic Colombian coffee delivers a smooth, full-bodied experience.',
    notes: ['Caramel', 'Chocolate', 'Nutty'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop'
  },
  {
    name: 'Sumatra Mandheling',
    roast: 'Dark Roast',
    origin: 'Aceh, Sumatra',
    description: 'Bold and earthy with a syrupy body. Features deep, complex flavors of dark chocolate, cedar, and subtle spice notes.',
    notes: ['Dark Chocolate', 'Cedar', 'Spice'],
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop'
  }
]
</script>

<style scoped>
.blends-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #faf6f0 0%, #f0e8df 100%);
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
}

.blends-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  margin: 3rem 0;
}

.blend-card {
  background: white;
  border-radius: 24px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.blend-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

.blend-image {
  position: relative;
  height: 220px;
  overflow: hidden;
}

.blend-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.blend-card:hover .blend-image img {
  transform: scale(1.05);
}

.roast-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(107, 58, 42, 0.9);
  color: white;
  padding: 0.3rem 1rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
  backdrop-filter: blur(5px);
}

.blend-content {
  padding: 1.5rem;
}

.blend-content h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  color: #2c1810;
  margin-bottom: 0.5rem;
}

.origin {
  color: #8B5E3C;
  font-size: 0.85rem;
  margin-bottom: 1rem;
}

.description {
  color: #5a4a3a;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.flavor-notes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.flavor-note {
  background: #f5ede3;
  padding: 0.3rem 0.8rem;
  border-radius: 50px;
  font-size: 0.75rem;
  color: #6B3A2A;
  font-weight: 500;
}

.cta-card {
  background: linear-gradient(135deg, #8B5E3C 0%, #6B3A2A 100%);
  border-radius: 30px;
  padding: 3rem;
  margin-top: 3rem;
  color: white;
  text-align: center;
}

.cta-content h3 {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  margin-bottom: 1rem;
}

.cta-info {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 1.5rem;
  flex-wrap: wrap;
}

.cta-info span {
  font-size: 0.9rem;
  opacity: 0.9;
}

@media (max-width: 780px) {
  .blends-grid {
    grid-template-columns: 1fr;
  }
  .cta-info {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>