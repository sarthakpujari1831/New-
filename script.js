// Tab switching functionality - Scroll to section
function openTab(tabName) {
  const section = document.getElementById(tabName);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
    
    // Update active nav item
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    const navItem = Array.from(navItems).find(item => 
      item.textContent.toLowerCase().includes(tabName === 'home' ? 'home' : 
                                              tabName === 'about' ? 'about' :
                                              tabName === 'experience' ? 'experience' :
                                              tabName === 'projects' ? 'projects' :
                                              tabName === 'skills' ? 'skills' :
                                              tabName === 'contact' ? 'contact' : '')
    );
    
    if (navItem) {
      navItem.classList.add('active');
    }
    
    updateIndicator();
  }
}

// Update indicator position
function updateIndicator() {
  const activeItem = document.querySelector('.nav-item.active');
  const indicator = document.querySelector('.indicator');
  
  if (activeItem && indicator) {
    const rect = activeItem.getBoundingClientRect();
    const navList = document.querySelector('.nav-list');
    const navListRect = navList.getBoundingClientRect();
    
    indicator.style.left = (rect.left - navListRect.left) + 'px';
    indicator.style.width = rect.width + 'px';
  }
}

// Load theme on startup
function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  const html = document.documentElement;
  const themeBtn = document.querySelector('.theme-btn');
  
  if (savedTheme === 'dark') {
    html.classList.add('dark');
    themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    html.classList.remove('dark');
    themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
  }
}

// Theme toggle
function toggleTheme() {
  const html = document.documentElement;
  const themeBtn = document.querySelector('.theme-btn');
  
  if (html.classList.contains('dark')) {
    html.classList.remove('dark');
    localStorage.setItem('theme', 'light');
    themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
  } else {
    html.classList.add('dark');
    localStorage.setItem('theme', 'dark');
    themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
  }
}

// Mobile menu toggle
function toggleMenu() {
  const navList = document.querySelector('.nav-list');
  navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
}

// Scroll reveal animation
const revealElements = document.querySelectorAll('.reveal');

function reveal() {
  revealElements.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

// Highlight nav item on scroll
window.addEventListener('scroll', () => {
  reveal();
  
  const sections = document.querySelectorAll('.tab-content');
  const navItems = document.querySelectorAll('.nav-item');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navItems.forEach(item => {
    item.classList.remove('active');
    const itemText = item.textContent.toLowerCase();
    
    if (current === 'home' && itemText === 'home') item.classList.add('active');
    else if (current === 'about' && itemText === 'about') item.classList.add('active');
    else if (current === 'experience' && itemText === 'experience') item.classList.add('active');
    else if (current === 'projects' && itemText === 'projects') item.classList.add('active');
    else if (current === 'skills' && itemText === 'skills') item.classList.add('active');
    else if (current === 'contact' && itemText === 'contact') item.classList.add('active');
  });
  
  updateIndicator();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  updateIndicator();
  reveal();
});
