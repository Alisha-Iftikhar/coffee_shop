<template>
  <div class="gallery-page">
    <div class="container">
      <h1 class="page-title">Our gallery</h1>
      <p class="page-subtitle">A visual journey through the world of artisan coffee. From the careful selection of beans to the final pour, every moment is captured with care.</p>
      
      <div class="full-gallery-grid">
        <div v-for="i in 8" :key="i" class="gallery-item">
          <div class="image-placeholder">
            <span>📸 Coffee moment {{ i }}</span>
          </div>
          <p>Artisan craftsmanship</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gallery-page {
  padding: 4rem 0;
  min-height: 60vh;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
}

.page-title {
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 1rem;
  color: #2c2418;
}

.page-subtitle {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 3rem auto;
  font-size: 1.1rem;
  color: #5e4a34;
}

.full-gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.gallery-item {
  background: #fff9f2;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 6px 14px rgba(0,0,0,0.05);
}

.image-placeholder {
  background: #e6dacf;
  height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #886e51;
  font-weight: 500;
  font-size: 1rem;
}

.gallery-item p {
  padding: 1rem;
  text-align: center;
  font-weight: 500;
  background: white;
  margin: 0;
}

@media (max-width: 780px) {
  .page-title {
    font-size: 2.2rem;
  }
}
</style>