<template>
  <section id="home" class="hero-section">
    <div class="hero-overlay"></div>
    <video autoplay muted loop playsinline class="hero-video">
      <source src="https://cdn.coverr.co/videos/coverr-pouring-coffee-into-a-cup-221183/720.mp4" type="video/mp4">
    </video>
    <div class="hero-content">
      <div class="hero-badge">Est. 2015</div>
      <h1 class="fade-in">The art of coffee<br><span>perfected</span></h1>
      <p>Every bean tells a story, every brew is a journey. Experience coffee crafted with passion, precision, and an unwavering commitment to excellence.</p>
      <NuxtLink to="#about-coffee" class="btn">Learn Our Story →</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  height: 90vh;
  min-height: 600px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(44, 24, 16, 0.7) 0%, rgba(107, 58, 42, 0.5) 100%);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: white;
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.hero-badge {
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(5px);
  padding: 0.5rem 1.2rem;
  border-radius: 50px;
  font-size: 0.85rem;
  letter-spacing: 2px;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.hero-content h1 {
  font-family: 'Playfair Display', serif;
  font-size: 4.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-content h1 span {
  color: #E8B87A;
}

.hero-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.95;
  line-height: 1.6;
}

@media (max-width: 780px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }
  .hero-content p {
    font-size: 1rem;
  }
}
</style>