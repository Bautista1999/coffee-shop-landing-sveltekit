<script>
  import Hero from '$lib/components/Hero.svelte';
  import MenuPreview from '$lib/components/MenuPreview.svelte';
  import About from '$lib/components/About.svelte';
  import Location from '$lib/components/Location.svelte';
</script>

<svelte:head>
  <title>Aroma Haven - Artisanal Coffee Shop</title>
  <meta name="description" content="Experience artisanal coffee crafted with passion at Aroma Haven. Sustainable beans, expert baristas, and cozy atmosphere in the heart of downtown. Open daily with fresh-roasted coffee and gourmet treats." />
  <meta name="keywords" content="coffee shop, artisanal coffee, espresso, latte, downtown coffee, sustainable coffee, fresh roasted" />
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Aroma Haven - Artisanal Coffee Shop" />
  <meta property="og:description" content="Experience artisanal coffee crafted with passion at Aroma Haven. Sustainable beans, expert baristas, and cozy atmosphere in the heart of downtown." />
  <meta property="og:image" content="/hero-coffee-shop.png" />
  <meta property="og:url" content="https://aromahaven.com" />
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Aroma Haven - Artisanal Coffee Shop" />
  <meta name="twitter:description" content="Experience artisanal coffee crafted with passion at Aroma Haven. Sustainable beans, expert baristas, and cozy atmosphere in the heart of downtown." />
  <meta name="twitter:image" content="/hero-coffee-shop.png" />
  
  <!-- Additional SEO -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://aromahaven.com" />
</svelte:head>

<main>
  <!-- Hero Section -->
  <section id="home">
    <Hero />
  </section>

  <!-- Menu Preview Section -->
  <section id="menu">
    <MenuPreview />
  </section>

  <!-- About Section -->
  <section id="about">
    <About />
  </section>

  <!-- Location Section -->
  <section id="location">
    <Location />
  </section>

  <!-- Contact Section -->
  <section id="contact" class="py-16 md:py-24 bg-cream">
    <div class="max-w-6xl mx-auto px-6 lg:px-8">
      <div class="text-center">
        <h2 class="font-playfair text-4xl font-bold text-dark-coffee mb-6">Get in Touch</h2>
        <p class="font-inter text-lg text-dark-coffee/80 mb-8 max-w-2xl mx-auto">
          Ready to experience the perfect cup? Visit us today or reach out with any questions about our coffee, catering services, or private events.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <!-- Phone -->
          <div class="text-center">
            <div class="w-12 h-12 bg-coffee/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-coffee" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
            </div>
            <h3 class="font-playfair text-xl font-semibold text-dark-coffee mb-2">Call Us</h3>
            <p class="font-inter text-base text-dark-coffee/80">(555) 123-COFFEE</p>
          </div>
          
          <!-- Email -->
          <div class="text-center">
            <div class="w-12 h-12 bg-coffee/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-coffee" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 class="font-playfair text-xl font-semibold text-dark-coffee mb-2">Email Us</h3>
            <p class="font-inter text-base text-dark-coffee/80">hello@aromahaven.com</p>
          </div>
          
          <!-- Visit -->
          <div class="text-center">
            <div class="w-12 h-12 bg-coffee/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-coffee" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <h3 class="font-playfair text-xl font-semibold text-dark-coffee mb-2">Visit Us</h3>
            <p class="font-inter text-base text-dark-coffee/80">123 Coffee Lane, Downtown</p>
          </div>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="tel:(555)123-2633"
            class="inline-block bg-coffee hover:bg-dark-coffee text-cream font-inter font-medium text-lg rounded-full px-8 py-4 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Call Now
          </a>
          <a 
            href="mailto:hello@aromahaven.com"
            class="inline-block bg-transparent border-2 border-coffee text-coffee hover:bg-coffee hover:text-cream font-inter font-medium text-lg rounded-full px-8 py-4 transition-all duration-300"
          >
            Send Email
          </a>
        </div>
      </div>
    </div>
  </section>
</main>