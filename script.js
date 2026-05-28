
const toggle = document.getElementById('themeToggle');
const body = document.body;
const hero = document.querySelector('.hero');

const darkImage = `
linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.75)),
url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1800&auto=format&fit=crop')
`;

const lightImage = `
linear-gradient(rgba(255,255,255,.35), rgba(255,255,255,.45)),
url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1800&auto=format&fit=crop')
`;

hero.style.backgroundImage = darkImage;

toggle.addEventListener('click', () => {

  body.classList.toggle('light');

  if(body.classList.contains('light')){
    toggle.innerHTML = '☀️';
    hero.style.backgroundImage = lightImage;
  } else {
    toggle.innerHTML = '🌙';
    hero.style.backgroundImage = darkImage;
  }

});
