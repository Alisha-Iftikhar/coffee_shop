<template>
  <section id="about-coffee" class="about-section">
    <div class="container">
      <h2 class="section-title">The art of coffee</h2>
      <div class="intro-text">
        Coffee is more than a beverage — it's a ritual, a culture, and a craft that has been perfected over centuries.
      </div>

      <div class="story-block">
        <div class="story-image">
          <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop" alt="Coffee story">
        </div>
        <div class="story-content">
          <h3>Our story</h3>
          <p>Artisan Brew was born from a simple belief: that coffee should be an experience, not just a commodity. Founded in 2015 by a group of passionate coffee enthusiasts, we set out to create a space where quality, craftsmanship, and community converge.</p>
          <p>Our journey began with a single question: What makes a truly exceptional cup of coffee? The answer led us across continents, from the misty highlands of Ethiopia to the volcanic slopes of Guatemala, forging relationships with farmers who share our commitment to excellence.</p>
          <p>Today, we continue that journey every day, roasting small batches with meticulous care, training our baristas in the finest techniques, and serving each cup with the respect it deserves.</p>
        </div>
      </div>

      <div class="tradition-row">
        <div class="tradition-card">
          <div class="card-icon">🔥</div>
          <h3>The brewing tradition</h3>
          <p>Coffee brewing is an ancient art that has evolved across cultures and centuries. From the traditional Ethiopian coffee ceremony to the precision of Japanese pour-over, each method tells a story of innovation and reverence.</p>
          <p>At Artisan Brew, we honor these traditions while embracing modern techniques. Our baristas are trained in multiple brewing methods — espresso, pour-over, French press, and cold brew — each chosen to highlight the unique characteristics of our carefully sourced beans.</p>
        </div>
        <div class="craftsmanship-card">
          <div class="card-icon">✨</div>
          <h3>Craftsmanship in every cup</h3>
          <p>True craftsmanship lies in the details. The temperature of the water, the grind size of the beans, the timing of the extraction — each variable is carefully controlled to unlock the full potential of every blend.</p>
          <p>Our roasting process is equally meticulous. We roast in small batches, monitoring temperature curves to bring out nuanced flavors. Light roasts preserve delicate floral notes, while darker roasts develop rich, caramelized sweetness.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #f5ede3 0%, #faf6f0 100%);
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
}

.intro-text {
  max-width: 800px;
  margin: 0 auto 3rem auto;
  text-align: center;
  font-size: 1.2rem;
  color: #6b4c3b;
  font-style: italic;
}

.story-block {
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
  background: white;
  border-radius: 30px;
  overflow: hidden;
  margin-bottom: 3rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.story-image {
  flex: 1;
  min-width: 250px;
}

.story-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.story-content {
  flex: 1.5;
  padding: 2rem;
}

.story-content h3 {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  color: #2c1810;
  margin-bottom: 1rem;
}

.story-content p {
  margin-bottom: 1rem;
  color: #4a3a2a;
  line-height: 1.7;
}

.tradition-row {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin: 2rem 0;
}

.tradition-card,
.craftsmanship-card {
  flex: 1;
  background: white;
  border-radius: 24px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.tradition-card:hover,
.craftsmanship-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.card-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.tradition-card h3,
.craftsmanship-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  color: #2c1810;
  margin-bottom: 1rem;
}

.tradition-card p,
.craftsmanship-card p {
  color: #5a4a3a;
  line-height: 1.6;
  margin-top: 0.5rem;
}

@media (max-width: 780px) {
  .story-block {
    flex-direction: column;
  }
  .story-image {
    height: 250px;
  }
}
</style>