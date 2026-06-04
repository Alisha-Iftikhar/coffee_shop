export default defineNuxtConfig({
  compatibilityDate: '2024-06-04',
  devtools: { enabled: true },
  
  css: [],
  
  app: {
    head: {
      title: 'Artisan Brew | Craft Coffee Excellence',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'description', content: 'Experience coffee crafted with passion, precision, and an unwavering commitment to excellence.' }
      ]
    }
  },
  
  googleFonts: {
    families: {
      Inter: [300, 400, 500, 600, 700],
      'Playfair+Display': [400, 500, 600, 700, 800]
    }
  },
  
  nitro: {
    preset: 'static'
  }
})