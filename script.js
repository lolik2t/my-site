const features = document.querySelector('.features');

window.addEventListener('scroll', () => {
  const trigger = window.innerHeight * 0.8;
  const featureTop = features.getBoundingClientRect().top;

  if (featureTop < trigger) {
    features.classList.add('visible');
  }
});// Анимация появления CTA при прокрутке
const cta = document.querySelector('.cta');

window.addEventListener('scroll', () => {
  const trigger = window.innerHeight * 0.8;
  const ctaTop = cta.getBoundingClientRect().top;

  if (ctaTop < trigger) {
    cta.classList.add('visible');
  }
});