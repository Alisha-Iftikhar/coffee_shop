<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  background: linear-gradient(135deg, #faf6f0 0%, #f5ede3 100%);
  color: #2c1810;
  line-height: 1.5;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
}

.btn {
  display: inline-block;
  background: linear-gradient(135deg, #8B5E3C 0%, #6B3A2A 100%);
  color: white;
  padding: 0.8rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  font-family: inherit;
  box-shadow: 0 4px 12px rgba(107, 58, 42, 0.2);
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(107, 58, 42, 0.3);
  background: linear-gradient(135deg, #9B6E4C 0%, #7B4A3A 100%);
}

.btn-outline {
  background: transparent;
  border: 2px solid #8B5E3C;
  color: #8B5E3C;
  box-shadow: none;
}

.btn-outline:hover {
  background: linear-gradient(135deg, #8B5E3C 0%, #6B3A2A 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(107, 58, 42, 0.2);
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-align: center;
  color: #2c1810;
  position: relative;
}

.section-title:after {
  content: '☕';
  display: block;
  font-size: 1.8rem;
  margin-top: 0.5rem;
  opacity: 0.6;
}

.section-sub {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 3rem auto;
  font-size: 1.1rem;
  color: #6b4c3b;
  line-height: 1.6;
}

@media (max-width: 780px) {
  .section-title {
    font-size: 2rem;
  }
  .section-title:after {
    font-size: 1.4rem;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeInUp 0.6s ease-out;
}
</style>