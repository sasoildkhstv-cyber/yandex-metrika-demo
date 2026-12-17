document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.getElementById('burger-btn');
  const navMenu = document.getElementById('nav-menu');

  burgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  const randomBtn = document.getElementById('random-route-btn');
  const randomResult = document.getElementById('random-result');
  const places = ['Горный Алтай', 'Озеро Байкал', 'Карелия и Ладога', 'Камчатка', 'Калининград'];

  randomBtn.addEventListener('click', () => {
    const choice = places[Math.floor(Math.random() * places.length)];
    randomResult.textContent = `Рекомендуем направление: ${choice}!`;
  });

  const bookButtons = document.querySelectorAll('.book-btn');
  const placeInput = document.getElementById('selected-place');

  bookButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const place = btn.getAttribute('data-place');
      placeInput.value = place;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  });

  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
  });

  const form = document.getElementById('booking-form');
  const statusText = document.getElementById('form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('user-name').value.trim();
    const place = placeInput.value.trim();
    statusText.textContent = `Спасибо, ${name}! Заявка по направлению «${place}» принята.`;
    form.reset();
  });

  document.querySelectorAll('.card-img').forEach((img) => {
    img.addEventListener('error', () => {
      const title = img.getAttribute('data-fallback') || 'Фото';
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
        <rect width="100%" height="100%" fill="#3b82f6"/>
        <text x="50%" y="50%" fill="#ffffff" font-family="sans-serif" font-size="32" font-weight="bold" text-anchor="middle" dominant-baseline="middle">${title}</text>
      </svg>`;
      img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    });
  });
});
