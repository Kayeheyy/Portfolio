// ===== STAR PARTICLE BACKGROUND =====
document.addEventListener('DOMContentLoaded', function() {
  createStarfield();
  
  // Recreate stars when theme changes
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      // Small delay to ensure theme has changed
      setTimeout(createStarfield, 100);
    });
  }
});

function createStarfield() {
  const starfield = document.getElementById('starfield');
  if (!starfield) return;
  
  // Clear existing stars
  starfield.innerHTML = '';
  
  // Get current theme
  const isLightTheme = document.body.getAttribute('data-theme') === 'light';
  
  // Create stars based on theme (more stars for dark theme)
  const starCount = isLightTheme ? 80 : 150;
  
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    
    // Random properties for each star
    const size = Math.random() * 1 + 0.5; 
    const left = Math.random() * 100;
    const top = Math.random() * 100; 
    const twinkleDuration = (Math.random() * 5 + 3) + 's';
    const twinkleDelay = (Math.random() * 5) + 's';
    
    // Set star properties
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = left + '%';
    star.style.top = top + '%';
    star.style.setProperty('--twinkle-duration', twinkleDuration);
    star.style.setProperty('--twinkle-delay', twinkleDelay);
    
    // Add subtle color variation for dark theme
    if (!isLightTheme) {
      const hue = Math.random() * 60 + 200; 
      const saturation = Math.random() * 30 + 70; 
      star.style.backgroundColor = `hsl(${hue}, ${saturation}%, 90%)`;
      star.style.boxShadow = `0 0 ${size * 3}px ${size}px hsl(${hue}, ${saturation}%, 70%)`;
    }
    
    starfield.appendChild(star);
  }
}

// Mouse Light Trail Effect
document.addEventListener('DOMContentLoaded', function() {
  const mouseLight = document.getElementById('mouseLight');
  if (!mouseLight) return;
  
  let mouseX = 0;
  let mouseY = 0;
  let lightX = 0;
  let lightY = 0;
  
  // Track mouse movement
  document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Smooth animation for the light trail
  function animateLight() {
    // Smooth follow effect
    lightX += (mouseX - lightX) * 0.1;
    lightY += (mouseY - lightY) * 0.1;
    
    // Update light position
    mouseLight.style.left = lightX + 'px';
    mouseLight.style.top = lightY + 'px';
    
    // Create trail particles occasionally
    if (Math.random() > 0.3) {
      createTrailParticle(lightX, lightY);
    }
    
    requestAnimationFrame(animateLight);
  }
  
  // Create trail particles
  function createTrailParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'trail-particle';
    document.body.appendChild(particle);
    
    // Set particle position
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    // Random size and color variation
    const size = Math.random() * 6 + 3;
    const hue = Math.random() * 60 - 30; // Variation around accent color
    
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = `radial-gradient(circle, 
      hsl(${getHue() + hue}, 100%, 70%) 0%, 
      transparent 80%)`;
    particle.style.boxShadow = `0 0 ${size * 2}px ${size}px 
      hsl(${getHue() + hue}, 100%, 50%)`;
    
    // Animate particle
    const animation = particle.animate([
      { 
        transform: 'scale(1) translate(0, 0)',
        opacity: 0.8
      },
      { 
        transform: `scale(0) translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px)`,
        opacity: 0
      }
    ], {
      duration: Math.random() * 600 + 400,
      easing: 'ease-out'
    });
    
    // Remove particle after animation
    animation.onfinish = () => {
      if (particle && particle.parentNode) {
        particle.remove();
      }
    };
  }
  
  // Get current theme's hue value
  function getHue() {
    const isLight = document.body.getAttribute('data-theme') === 'light';
    return isLight ? 30 : 260; // Orange for light, Purple for dark
  }
  
  // Start animation
  animateLight();
});

// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;
  
  const themeIcon = themeToggle.querySelector('i');
  
  // Function to update role text based on theme
  function updateRoleText() {
    const roleText = document.getElementById('role-text');
    if (!roleText) return;
    
    const currentTheme = document.body.getAttribute('data-theme');
    
    if (currentTheme === 'light') {
      roleText.textContent = "🚀 Future Programmer";
    } else {
      roleText.textContent = "🚀 Information Technology Student";
    }
  }
  
  // Check for saved theme preference or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);
  
  // Update icon and role text based on current theme
  if (savedTheme === 'light') {
    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  }
  
  // Update role text on page load
  updateRoleText();
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update icon
    if (themeIcon) {
      if (newTheme === 'light') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      }
    }
    
    // Update role text
    updateRoleText();
  });
});

// About Section Toggle
document.addEventListener('DOMContentLoaded', function() {
  const aboutToggle = document.getElementById('about-toggle');
  if (!aboutToggle) return;
  
  const aboutExtra = document.querySelector('.about-extra');
  const btnText = aboutToggle.querySelector('.btn-text');
  const icon = aboutToggle.querySelector('i');
  
  aboutToggle.addEventListener('click', function() {
    aboutExtra.classList.toggle('active');
    
    if (aboutExtra.classList.contains('active')) {
      btnText.textContent = 'Show less';
      icon.classList.remove('fa-chevron-down');
      icon.classList.add('fa-chevron-up');
    } else {
      btnText.textContent = 'Show more';
      icon.classList.remove('fa-chevron-up');
      icon.classList.add('fa-chevron-down');
    }
  });
});

// Robot Image Tilt Effect
document.addEventListener('DOMContentLoaded', function() {
  const robot = document.querySelector('.robot');
  if (!robot) return;
  
  // Add event listeners for mouse movement
  robot.addEventListener('mouseenter', function() {
    robot.style.transition = 'transform 0.3s ease';
  });
  
  robot.addEventListener('mousemove', function(e) {
    // Get the position of the mouse relative to the robot image
    const rect = robot.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate the center of the image
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate how far the mouse is from the center (normalized values)
    const rotateX = ((y - centerY) / centerY) * 10; // Max 10 degrees tilt
    const rotateY = ((centerX - x) / centerX) * 10; // Max 10 degrees tilt
    
    // Apply the transform with a slight scale for a "lift" effect
    robot.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    
    // Add a glow effect
    robot.style.boxShadow = `
      0 25px 50px rgba(139, 92, 246, 0.4),
      0 0 0 1px rgba(139, 92, 246, 0.1)
    `;
  });
  
  robot.addEventListener('mouseleave', function() {
    // Reset the transform and shadow when mouse leaves
    robot.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    robot.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
    robot.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
  });
});

// Activities Section Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Tab functionality for activities
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const tabId = this.getAttribute('data-tab');
      const parent = this.closest('.activity-card');
      
      // Remove active class from all tabs in this activity card
      parent.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
      });
      
      // Add active class to clicked tab
      this.classList.add('active');
      
      // Hide all code panels in this activity card
      parent.querySelectorAll('.code-panel').forEach(panel => {
        panel.classList.remove('active');
      });
      
      // Show the selected code panel
      parent.querySelector(`#${tabId}`).classList.add('active');
    });
  });
  
  // Activity 1: Card Hover functionality
  const previewBtn = document.querySelector('.preview-btn');
  const previewInfo = document.querySelector('.preview-info');
  
  if (previewBtn && previewInfo) {
    previewBtn.addEventListener('click', function() {
      if (previewInfo.classList.contains('hide')) {
        previewInfo.classList.remove('hide');
        previewBtn.textContent = "Show less";
      } else {
        previewInfo.classList.add('hide');
        previewBtn.textContent = "ABOUT ME";
      }
    });
  }
  
  // Activity 2: Dark Mode Toggle
  const darkModeToggle = document.querySelector('.preview-toggle');
  const darkModePreview = document.querySelector('.dark-mode-preview');
  
  if (darkModeToggle && darkModePreview) {
    darkModeToggle.addEventListener('click', function() {
      darkModePreview.classList.toggle('dark');
    });
  }
  
  // Activity 3: Dark Mode with Text Change
  const darkModeTextToggle = document.querySelector('.preview-toggle-text');
  const darkModeTextPreview = document.querySelector('.dark-mode-text-preview');
  const modeText = document.getElementById('preview-modeText');
  
  if (darkModeTextToggle && darkModeTextPreview && modeText) {
    darkModeTextToggle.addEventListener('click', function() {
      darkModeTextPreview.classList.toggle('dark');
      
      if (darkModeTextPreview.classList.contains('dark')) {
        modeText.innerText = "Welcome!";
      } else {
        modeText.innerText = "Light and Dark Mode Toggle example";
      }
    });
  }
  
  // Activity 4: Grocery List
  const addItemBtn = document.getElementById('preview-addItem');
  const highlightAllBtn = document.getElementById('preview-highlightAll');
  const removeAllBtn = document.getElementById('preview-removeAll');
  const textbox = document.getElementById('preview-textbox');
  const container = document.getElementById('preview-container');
  
  if (addItemBtn && container && textbox) {
    addItemBtn.addEventListener('click', function() {
      if (textbox.value.trim() !== '') {
        let li = document.createElement('li');
        li.textContent = textbox.value;
        container.appendChild(li);
        textbox.value = '';
      }
    });
    
    // Allow adding items with Enter key
    textbox.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        addItemBtn.click();
      }
    });
  }
  
  if (highlightAllBtn && container) {
    highlightAllBtn.addEventListener('click', function() {
      const items = container.querySelectorAll('li');
      items.forEach(item => {
        item.classList.toggle('highlighted');
      });
    });
  }
  
  if (removeAllBtn && container) {
    removeAllBtn.addEventListener('click', function() {
      container.innerHTML = '';
    });
  }
});

// Scroll to Top and Bottom
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function scrollToBottom() {
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

// Scroll Reveal Animation
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", revealOnScroll);
// Trigger on load
document.addEventListener('DOMContentLoaded', revealOnScroll);

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      // Only prevent default for internal links
      if (this.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
});