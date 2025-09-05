
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
  hamburger.classList.toggle('active');
});

document.addEventListener('DOMContentLoaded', () => {
  const statsTitle = document.getElementById('stats-title');
  const aboutSliders = document.querySelector('.about-sliders');

  if (statsTitle && aboutSliders) {
    statsTitle.addEventListener('click', () => {
      aboutSliders.classList.add('active');
    });
  }
});
