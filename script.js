const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const ask = document.getElementById('ask');
const yes = document.getElementById('yes');
const card = document.querySelector('.card');

const hearts = document.querySelector('.hearts');
const heartsWeek = document.querySelector('.hearts-week');
const days = document.querySelectorAll('.day');

let music;
let emoji = '💖';
let color = '#ff69b4';
let loop;

/* spawn heart / emoji */
function spawn(symbol, container) {
  const el = document.createElement('div');
  el.textContent = symbol;
  el.style.left = Math.random() * window.innerWidth + 'px';
  el.style.fontSize = 16 + Math.random() * 20 + 'px';
  el.style.color = color;
  container.appendChild(el);
  setTimeout(() => el.remove(), 6000);
}

/* background hearts */
setInterval(() => spawn('💖', hearts), 900);

/* YES CLICK */
yesBtn.onclick = () => {
  ask.classList.remove('active');
  yes.classList.add('active');

  if (!music) {
    music = new Audio('romantic.mp3');
    music.loop = true;
    music.volume = 0.8;
    music.play();
  }
};

/* CALENDAR CLICK */
days.forEach(d => {
  d.onclick = () => {
    days.forEach(x => x.classList.remove('active'));
    d.classList.add('active');

    card.style.background = d.dataset.bg;
    emoji = d.dataset.emoji;
    color = d.dataset.color;

    clearInterval(loop);
    loop = setInterval(() => spawn(emoji, heartsWeek), 700);
  };
});

/* NO BUTTON DODGE - playful & faster */
noBtn.onmouseenter = () => {
  const x = Math.floor(Math.random() * 150 - 75); // -75px to 75px
  const y = Math.floor(Math.random() * 100 - 50); // -50px to 50px
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
};

noBtn.onmouseleave = () => {
  noBtn.style.transform = 'translate(0, 0)';
};
