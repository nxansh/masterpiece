// --- THEME SWITCHER LOGIC ---
const themeBtn = document.getElementById('themeBtn');
const themeMenu = document.getElementById('themeMenu');
const themeOptions = document.querySelectorAll('.theme-option');

// Toggle Menu
themeBtn.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevents document click event from firing immediately
  themeMenu.classList.toggle('show');
});

// Close menu when clicking completely outside of it
document.addEventListener('click', (e) => {
  if (!themeBtn.contains(e.target) && !themeMenu.contains(e.target)) {
    themeMenu.classList.remove('show');
  }
});

// Apply Theme
themeOptions.forEach(option => {
  option.addEventListener('click', () => {
    const selectedTheme = option.getAttribute('data-theme');
    
    // Smooth global theme swap
    document.body.className = selectedTheme;
    localStorage.setItem('lunaris-theme', selectedTheme);
    
    // Auto-close menu after selecting
    themeMenu.classList.remove('show');
  });
});

// Load Saved Theme on Refresh
const savedTheme = localStorage.getItem('lunaris-theme');
if (savedTheme) {
  document.body.className = savedTheme;
}

// --- MASTERPIECE SCROLL REVEAL (Intersection Observer) ---
// This is 100x better for performance than listening to the 'scroll' event.
const reveals = document.querySelectorAll('.reveal');

// Prep elements for animation
reveals.forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(50px)';
  section.style.transition = 'all 0.8s cubic-bezier(0.5, 0, 0, 1)';
});

// Create the observer
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target); // Stop tracking once revealed for better performance
    }
  });
}, { 
  threshold: 0.15, // Trigger when 15% of the element is visible
  rootMargin: "0px 0px -50px 0px"
});

// Start observing
reveals.forEach(section => revealObserver.observe(section));


// --- MOON PARALLAX EFFECT ---
const moon = document.querySelector('.moon');

// Only run mouse tracking on desktop to save mobile battery/performance
if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener('mousemove', (e) => {
    // Calculate distance from center of screen
    const x = (window.innerWidth / 2 - e.pageX) / 35;
    const y = (window.innerHeight / 2 - e.pageY) / 35;
    
    // Apply transform (transition property in CSS makes it smooth)
    moon.style.transform = `translate(${x}px, ${y}px)`;
  });
}