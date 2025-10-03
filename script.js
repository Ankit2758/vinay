document.addEventListener('DOMContentLoaded', function() {
  const envelopeWrapper = document.querySelector('.envelope-wrapper');
  envelopeWrapper.addEventListener('click', () => {
    envelopeWrapper.classList.toggle('open');
  });

  // Hearts animation
  const heartBackground = document.querySelector('.heart-background');
  const heartsPerSecond = 2;

  function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    const heartSymbols = ['❤', '💖', '💕', '💗'];
    heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heartBackground.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }

  setInterval(createHeart, 1000 / heartsPerSecond);
});