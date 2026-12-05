// Находим кнопку меню и само меню
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

// Открываем и закрываем меню по клику
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');

  const isOpen = nav.classList.contains('active');

  menuToggle.textContent = isOpen ? '✕' : '☰';
  menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

// Закрываем меню после перехода по ссылке
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
    menuToggle.textContent = '☰';
    menuToggle.setAttribute('aria-label', 'Открыть меню');
  });
});

// Увеличение скриншотов
document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');

  if (!lightbox || !lightboxImage) {
    console.error('Lightbox: элементы не найдены');
    return;
  }

  document.querySelectorAll('.practice-image').forEach(button => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');

      if (!image) return;

      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;

      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
  }

  lightbox.querySelector('.lightbox-close')
    .addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeLightbox();
    }
  });
});