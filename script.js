document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card-hover').forEach((card) => {
    card.addEventListener('mouseenter', () => card.classList.add('is-active'));
    card.addEventListener('mouseleave', () => card.classList.remove('is-active'));
  });
});

function halo() {
  const button = document.querySelector('.btn-primary');
  if (button) {
    button.classList.add('pulse');
    setTimeout(() => button.classList.remove('pulse'), 400);
  }

  alert('Terima kasih sudah mengunjungi website saya!');
}
