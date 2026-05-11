<script>
  import { onMount } from 'svelte';
  
  let scrollY = 0;
  let isScrolled = false;

  onMount(() => {
    const handleScroll = () => {
      scrollY = window.scrollY;
      isScrolled = scrollY > 50;
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  });
</script>

<nav 
  class="fixed top-0 w-full z-50 transition-all duration-300 {isScrolled 
    ? 'bg-coffee/95 backdrop-blur-sm shadow-md' 
    : 'bg-transparent'}"
>
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="flex items-center justify-between h-20">
      <!-- Logo -->
      <div class="flex-shrink-0">
        <a 
          href="/" 
          class="font-playfair text-2xl font-bold transition-colors duration-200 {isScrolled 
            ? 'text-cream hover:text-gold' 
            : 'text-dark-coffee hover:text-gold'}"
        >
          Aroma Haven
        </a>
      </div>

      <!-- Desktop Navigation Menu -->
      <div class="hidden md:block">
        <div class="ml-10 flex items-baseline space-x-8">
          <a 
            href="#menu" 
            class="font-inter font-medium text-base transition-colors duration-200 {isScrolled 
              ? 'text-cream hover:text-gold' 
              : 'text-dark-coffee hover:text-gold'}"
          >
            Menu
          </a>
          <a 
            href="#about" 
            class="font-inter font-medium text-base transition-colors duration-200 {isScrolled 
              ? 'text-cream hover:text-gold' 
              : 'text-dark-coffee hover:text-gold'}"
          >
            About
          </a>
          <a 
            href="#location" 
            class="font-inter font-medium text-base transition-colors duration-200 {isScrolled 
              ? 'text-cream hover:text-gold' 
              : 'text-dark-coffee hover:text-gold'}"
          >
            Location
          </a>
          <a 
            href="#contact" 
            class="font-inter font-medium text-base transition-colors duration-200 {isScrolled 
              ? 'text-cream hover:text-gold' 
              : 'text-dark-coffee hover:text-gold'}"
          >
            Contact
          </a>
        </div>
      </div>
    </div>
  </div>
</nav>