const photos = [
  'assets/images/Screenshot 2026-08-06 111203.png',
  'assets/images/Screenshot 2026-08-06 111216.png',
  'assets/images/Screenshot 2026-08-06 111249.png'
];

let currentPhotoIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card-hover').forEach((card) => {
    card.addEventListener('mouseenter', () => card.classList.add('is-active'));
    card.addEventListener('mouseleave', () => card.classList.remove('is-active'));
  });
});

function openLightbox(index) {
  currentPhotoIndex = index;
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  img.src = photos[index];
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = 'auto';
}

function nextPhoto() {
  currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
  document.getElementById('lightbox-img').src = photos[currentPhotoIndex];
}

function prevPhoto() {
  currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
  document.getElementById('lightbox-img').src = photos[currentPhotoIndex];
}

document.addEventListener('keydown', (e) => {
  const lightbox = document.getElementById('lightbox');
  if (lightbox.classList.contains('active')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextPhoto();
    if (e.key === 'ArrowLeft') prevPhoto();
  }
});

function halo() {
  const button = document.querySelector('.btn-primary');
  if (button) {
    button.classList.add('pulse');
    setTimeout(() => button.classList.remove('pulse'), 400);
  }

  alert('Terima kasih sudah mengunjungi website saya!');
}
