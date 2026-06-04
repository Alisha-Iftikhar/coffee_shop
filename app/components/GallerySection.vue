<template>
  <section id="gallery" class="gallery-section">
    <div class="container">
      <h2 class="section-title">Featured moments</h2>
      <p class="section-sub">A glimpse into the world of artisan coffee craftsmanship.</p>
      <div class="gallery-grid">
        <div v-for="(item, idx) in galleryItems" :key="idx" class="gallery-card" @click="openLightbox(idx)">
          <div class="gallery-image">
            <img :src="item.image" :alt="item.title" loading="lazy">
            <div class="gallery-overlay">
              <span class="gallery-icon">🔍</span>
            </div>
          </div>
          <div class="gallery-info">
            <h4>{{ item.title }}</h4>
            <p>{{ item.subtitle }}</p>
          </div>
        </div>
      </div>
      <div class="gallery-btn-wrapper">
        <NuxtLink to="/gallery" class="btn btn-outline">View Full Gallery →</NuxtLink>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div v-if="lightboxOpen" class="lightbox" @click="closeLightbox">
        <div class="lightbox-content" @click.stop>
          <button class="lightbox-close" @click="closeLightbox">×</button>
          <img :src="galleryItems[currentImageIndex]?.image" :alt="galleryItems[currentImageIndex]?.title">
          <button class="lightbox-prev" @click="prevImage">‹</button>
          <button class="lightbox-next" @click="nextImage">›</button>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup>
const galleryItems = [
  {
    title: 'Precision Pour-over',
    subtitle: 'The art of slow brewing',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=400&fit=crop'
  },
  {
    title: 'Small Batch Roasting',
    subtitle: 'Carefully crafted in-house',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=400&fit=crop'
  },
  {
    title: 'Latte Art Mastery',
    subtitle: 'Every cup is a canvas',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510682a2?w=600&h=400&fit=crop'
  },
  {
    title: 'Bean Origin Journey',
    subtitle: 'From farm to cup',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop'
  }
]

const lightboxOpen = ref(false)
const currentImageIndex = ref(0)

const openLightbox = (index) => {
  currentImageIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

const prevImage = () => {
  currentImageIndex.value = (currentImageIndex.value - 1 + galleryItems.length) % galleryItems.length
}

const nextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % galleryItems.length
}
</script>

<style scoped>
.gallery-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #faf6f0 0%, #f5ede3 100%);
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.gallery-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.gallery-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.gallery-image {
  position: relative;
  overflow: hidden;
  height: 260px;
}

.gallery-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.gallery-card:hover .gallery-image img {
  transform: scale(1.05);
}

.gallery-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(107, 58, 42, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-card:hover .gallery-overlay {
  opacity: 1;
}

.gallery-icon {
  font-size: 2rem;
  color: white;
}

.gallery-info {
  padding: 1.2rem;
  text-align: center;
}

.gallery-info h4 {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  color: #2c1810;
  margin-bottom: 0.3rem;
}

.gallery-info p {
  color: #8B5E3C;
  font-size: 0.85rem;
}

.gallery-btn-wrapper {
  text-align: center;
  margin-top: 2rem;
}

/* Lightbox Styles */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.95);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-content {
  position: relative;
  max-width: 90%;
  max-height: 90%;
}

.lightbox-content img {
  max-width: 100%;
  max-height: 85vh;
  border-radius: 10px;
}

.lightbox-close {
  position: absolute;
  top: -40px;
  right: 0;
  background: none;
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
}

.lightbox-prev,
.lightbox-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  font-size: 3rem;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.lightbox-prev {
  left: -60px;
}

.lightbox-next {
  right: -60px;
}

.lightbox-prev:hover,
.lightbox-next:hover {
  background: rgba(255, 255, 255, 0.4);
}

@media (max-width: 780px) {
  .lightbox-prev {
    left: -30px;
  }
  .lightbox-next {
    right: -30px;
  }
}
</style>