<template>
  <nav class="navbar" :class="{ 'scrolled': isScrolled }">
    <NuxtLink to="/" class="logo">
      <span class="logo-icon">☕</span>
      Artisan Brew
    </NuxtLink>
    <div class="menu-icon" @click="mobileMenuOpen = !mobileMenuOpen">
      <span></span>
      <span></span>
      <span></span>
    </div>
    <ul class="nav-links" :class="{ 'mobile-open': mobileMenuOpen }">
      <li><NuxtLink to="/#home" @click="mobileMenuOpen = false">Home</NuxtLink></li>
      <li><NuxtLink to="/#gallery" @click="mobileMenuOpen = false">Gallery</NuxtLink></li>
      <li><NuxtLink to="/#about-coffee" @click="mobileMenuOpen = false">About Coffee</NuxtLink></li>
      <li><NuxtLink to="/#featured-blends" @click="mobileMenuOpen = false">Featured Blends</NuxtLink></li>
      <li><NuxtLink to="/#contact" @click="mobileMenuOpen = false">Contact</NuxtLink></li>
    </ul>
  </nav>
</template>

<script setup>
const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 50
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', () => {})
})
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 2rem;
  flex-wrap: wrap;
  gap: 1rem;
  background: rgba(250, 246, 240, 0.95);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.3s ease;
  border-bottom: 1px solid rgba(139, 94, 60, 0.1);
}

.navbar.scrolled {
  padding: 0.8rem 2rem;
  background: rgba(250, 246, 240, 0.98);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.logo {
  font-family: 'Playfair Display', serif;
  font-size: 1.6rem;
  font-weight: 800;
  color: #6B3A2A;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo-icon {
  font-size: 1.8rem;
}

.nav-links {
  display: flex;
  gap: 2.5rem;
  flex-wrap: wrap;
  list-style: none;
  transition: all 0.3s ease;
}

.nav-links a {
  text-decoration: none;
  font-weight: 500;
  color: #4a2a1a;
  transition: all 0.3s ease;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  position: relative;
}

.nav-links a:after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #8B5E3C, #6B3A2A);
  transition: width 0.3s ease;
}

.nav-links a:hover:after {
  width: 100%;
}

.nav-links a:hover {
  color: #8B5E3C;
}

.menu-icon {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
}

.menu-icon span {
  width: 25px;
  height: 2px;
  background: #6B3A2A;
  transition: all 0.3s ease;
}

@media (max-width: 780px) {
  .menu-icon {
    display: flex;
  }
  
  .nav-links {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 1rem 0;
  }
  
  .nav-links.mobile-open {
    display: flex;
  }
}
</style>