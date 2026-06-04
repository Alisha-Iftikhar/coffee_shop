<template>
  <section id="contact" class="contact-section">
    <div class="container">
      <h2 class="section-title">Get in touch</h2>
      <p class="section-sub">We'd love to hear from you. Whether you have a question, feedback, or just want to chat about coffee, we're here.</p>

      <div class="contact-row">
        <div class="contact-info">
          <div class="info-card">
            <div class="info-icon">📍</div>
            <div>
              <h4>Visit us</h4>
              <p>127 Coffee Lane<br>Portland, OR 97204</p>
            </div>
          </div>
          <div class="info-card">
            <div class="info-icon">📞</div>
            <div>
              <h4>Call us</h4>
              <p>(503) 555-0142</p>
            </div>
          </div>
          <div class="info-card">
            <div class="info-icon">✉️</div>
            <div>
              <h4>Email</h4>
              <p>hello@artisanbrew.com</p>
            </div>
          </div>
          <div class="info-card">
            <div class="info-icon">🕐</div>
            <div>
              <h4>Hours</h4>
              <p>Mon-Fri: 7am - 8pm<br>Sat-Sun: 8am - 8pm</p>
            </div>
          </div>
        </div>

        <div class="contact-form">
          <form @submit.prevent="handleSubmit">
            <div class="form-group">
              <input type="text" v-model="formData.name" placeholder="Your name *" required>
            </div>
            <div class="form-group">
              <input type="email" v-model="formData.email" placeholder="Your email *" required>
            </div>
            <div class="form-group">
              <input type="text" v-model="formData.subject" placeholder="Subject">
            </div>
            <div class="form-group">
              <textarea v-model="formData.message" placeholder="Tell us what's on your mind..." rows="5"></textarea>
            </div>
            <button type="submit" class="btn">Send Message →</button>
          </form>
          <p v-if="feedback" class="feedback">{{ feedback }}</p>
        </div>
      </div>

      <div class="map-container">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.591264308057!2d-122.67952368444059!3d45.5223805791016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54950a023ad0fa73%3A0x5f2b8a8c8e8e8e8e!2sPortland%2C%20OR!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
          width="100%" 
          height="300" 
          style="border:0; border-radius: 20px;" 
          allowfullscreen="" 
          loading="lazy">
        </iframe>
      </div>

      <div class="community-card">
        <h3>Join our community</h3>
        <p>Follow us on social media for brewing tips, new blend announcements, and behind-the-scenes glimpses</p>
        <div class="social-icons">
          <a href="#" class="social-link">📷 Instagram</a>
          <a href="#" class="social-link">📘 Facebook</a>
          <a href="#" class="social-link">🐦 Twitter</a>
          <a href="#" class="social-link">🎵 TikTok</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const formData = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const feedback = ref('')

const handleSubmit = () => {
  feedback.value = '✨ Thank you! Your message has been received. We\'ll get back to you soon.'
  setTimeout(() => {
    feedback.value = ''
  }, 4000)
  
  formData.name = ''
  formData.email = ''
  formData.subject = ''
  formData.message = ''
}
</script>

<style scoped>
.contact-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #f0e8df 0%, #faf6f0 100%);
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
}

.contact-row {
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
  margin: 3rem 0;
}

.contact-info {
  flex: 1;
  background: white;
  padding: 2rem;
  border-radius: 30px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.info-card {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 1rem;
  border-bottom: 1px solid #f0e0d0;
}

.info-card:last-child {
  border-bottom: none;
}

.info-icon {
  font-size: 1.8rem;
}

.info-card h4 {
  font-family: 'Playfair Display', serif;
  color: #2c1810;
  margin-bottom: 0.2rem;
}

.info-card p {
  color: #6b4c3b;
  font-size: 0.9rem;
}

.contact-form {
  flex: 1.5;
  background: white;
  padding: 2rem;
  border-radius: 30px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1.2rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 1rem 1.2rem;
  border: 1px solid #e0d0c0;
  border-radius: 15px;
  font-family: inherit;
  background: #fffdfa;
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #8B5E3C;
  box-shadow: 0 0 0 3px rgba(139, 94, 60, 0.1);
}

.feedback {
  margin-top: 1rem;
  text-align: center;
  color: #8B5E3C;
  font-weight: 500;
}

.map-container {
  margin: 2rem 0;
}

.community-card {
  text-align: center;
  background: white;
  border-radius: 30px;
  padding: 2.5rem;
  margin-top: 2rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.community-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.8rem;
  color: #2c1810;
  margin-bottom: 1rem;
}

.social-icons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1.5rem;
}

.social-link {
  background: linear-gradient(135deg, #f5ede3 0%, #e8d9cc 100%);
  padding: 0.6rem 1.5rem;
  border-radius: 50px;
  text-decoration: none;
  color: #6B3A2A;
  font-weight: 500;
  transition: all 0.3s ease;
}

.social-link:hover {
  background: linear-gradient(135deg, #8B5E3C 0%, #6B3A2A 100%);
  color: white;
  transform: translateY(-2px);
}

@media (max-width: 780px) {
  .contact-row {
    flex-direction: column;
  }
}
</style>