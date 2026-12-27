const beginBtn = document.getElementById('beginBtn');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const song = document.getElementById('loveSong');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

beginBtn.addEventListener('click', () => {
  document.querySelectorAll('.hidden-section').forEach(section => section.classList.add('visible'));
  document.getElementById('story').scrollIntoView({ behavior: 'smooth' });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.hidden-section').forEach(section => observer.observe(section));

document.querySelectorAll('.reason-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.reason-card').forEach(item => item.classList.remove('active'));
    card.classList.add('active');
    document.getElementById('reasonReveal').textContent = card.dataset.message;
  });
});

musicToggle.addEventListener('click', async () => {
  if (song.paused) {
    try {
      await song.play();
      musicLabel.textContent = 'Pause our song';
    } catch (error) {
      showToast('Song file abhi add nahi hui. README mein steps diye hain. ♡');
    }
  } else {
    song.pause();
    musicLabel.textContent = 'Play our song';
  }
});

song.addEventListener('pause', () => musicLabel.textContent = 'Play our song');
song.addEventListener('play', () => musicLabel.textContent = 'Pause our song');

document.getElementById('yesBtn').addEventListener('click', () => {
  document.getElementById('yesMessage').textContent = 'Yayyy! Tum aur main, aur dher saari Chijjiyan. I love you, meri Bhaalu! ❤️';
  for (let i = 0; i < 18; i++) createHeart();
});

function createHeart() {
  const heart = document.createElement('span');
  heart.className = 'heart-particle';
  heart.textContent = ['♡', '♥', '✦'][Math.floor(Math.random() * 3)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (14 + Math.random() * 18) + 'px';
  heart.style.animationDuration = (4 + Math.random() * 4) + 's';
  document.querySelector('.floating-hearts').appendChild(heart);
  setTimeout(() => heart.remove(), 8500);
}
setInterval(createHeart, 1600);
