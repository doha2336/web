const loveLetterText = `hi hi Ashrooof,

I made this little page to remind you that you are deeply loved, and always on my mind. love you, and i whould to say to u that i will choose you again and again over anyone.

Always yours,
Forever and ever ❤️`;

const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const beginBtn = document.getElementById('beginBtn');
const loader = document.getElementById('loader');
const experience = document.getElementById('experience');
const heartsLayer = document.getElementById('heartsLayer');
const fxCanvas = document.getElementById('fxCanvas');
const ctx = fxCanvas.getContext('2d');
const typewriter = document.getElementById('typewriter');
const letterNextBtn = document.getElementById('letterNextBtn');
const restartBtn = document.getElementById('restartBtn');
const surpriseModal = document.getElementById('surpriseModal');
const closeModal = document.getElementById('closeModal');
const storyText = document.getElementById('storyText');
const storyChoices = document.getElementById('storyChoices');
const trueBtn = document.getElementById('trueBtn');
const falseBtn = document.getElementById('falseBtn');
const falseArea = document.getElementById('falseArea');
const pages = Array.from(document.querySelectorAll('#experience > .section'));
const falseHint = document.createElement('div');
falseHint.className = 'false-hint';
falseArea.appendChild(falseHint);
const answerReveal = document.getElementById('answerReveal');
const revealItems = document.querySelectorAll('.reveal');

let audioStarted = false;
let typeTimer = null;
let storyTimer = null;
let heartsTimer = null;
let sparklesTimer = null;
let activePageIndex = -1;
let pendingEndingPage = false;
let audioContext = null;
let musicPlaying = false;

const musicSourceUrl = 'https://www.youtube-nocookie.com/embed/NUISjkdzWio?enablejsapi=1&rel=0&playsinline=1&controls=0&modestbranding=1&loop=1&playlist=NUISjkdzWio&autoplay=1&origin=' + encodeURIComponent(window.location.origin);

const storyStages = [
  {
    text: "Hey...\n\nCan you stay here for just a minute? 🤍\n\nI promise it won't take long.",
    choices: [
      {
        label: 'اما نشوف ',
        effect: 'heart',
        response: "كلمني احسن من كده يا عسل \n\nهقولك بسرعة اللي عايز اقوله.",
        next: 1,
      },
      {
        label: "و ايه تاني",
        effect: 'sparkle',
        response: "طيب طيب، متزقش يا عسللل",
        next: 1,
      },
    ],
  },
  {
    text: "Good...\n\nBecause I wanted to say something sweet before I overthink it.\n\nYou make my days feel softer just by being in them.",
    choices: [
      {
        label: 'قولي يا فنانه.',
        effect: 'heart',
        response: "مانا بقووول اهووو الله\n\nاسمع اللي هقوله بصراحة.",
        next: 2,
      },
      {
        label: 'خلصيناااااي',
        effect: 'sparkle',
        response: "خلصنا؟ هي بقت كده يعني بس ماشي ياعم حقك",
        next: 2,
      },
    ],
  },
  {
    text: "The way you understand me, support me, and make me smile without even trying. 🤍",
    choices: [
      {
        label: "يعني عندي فضول",
        effect: 'sparkle',
        response: " ما تقلقش، مش هقصر بردو نيهاها",
        next: 3,
      },
      {
        label: 'كملي يختي',
        effect: 'heart',
        response:"فرهدتناااي يابناااييي.",
        next: 3,
      },
    ],
  },
  {
    text: "Honestly, you are the kind of person who makes ordinary moments feel worth remembering.\n\nWhich is mildly unfair, because now everything else feels less magical.",
    choices: [
      {
        label: 'يعني كان اوبشن?',
        effect: 'heart',
        response: "لحظه شيطان يااباا انا اقدر بردوو",
        next: 4,
      },
      {
        label: 'ايوه ايوه عارف 😌',
        effect: 'sparkle',
        response: "ماشي يا عم الواثق",
        next: 4,
      },
    ],
  },
  {
    text: "I keep realizing that the more I know you...\n\nThe more I adore you.\n\nSo if you were wondering, yes, I am definitely smitten.",
    choices: [
      {
        label: "و ايه بعد كده",
        effect: 'sparkle',
        response: "....بعد كده يا سيديييي\n\nخلصنا الكلام السخيف ده؟",        
        next: 5,
      },
      {
        label: "يعني مش هتقولي كلمه السر؟",
        effect: 'heart',
        response: "\n\nاسمع و خليني اكمل بجييييييي.",
        next: 5,
      },
    ],
  },
  {
    text: "So...\n\nThere's only one thing left to say.",
    choices: [
      {
        label: " جاهز ",
        effect: 'heart',
        response: "....جاهز؟ احم احم ",
        next: 6,
      },
      {
        label: 'ميين عارف',
        effect: 'sparkle',
        response: "فمين عارف؟ طب خليني ساااكته قال مين عااارف هه",
        next: 6,
      },
    ],
  },
];

const letterText = loveLetterText;
typewriter.textContent = '';
storyText.textContent = '';

function formatNumber(value) {
  return String(value).padStart(2, '0');
}

function startTypewriter() {
  if (typeTimer) {
    clearInterval(typeTimer);
  }

  typewriter.textContent = '';
  let index = 0;

  typeTimer = setInterval(() => {
    if (index >= letterText.length) {
      clearInterval(typeTimer);
      typeTimer = null;
      typewriter.setAttribute('contenteditable', 'true');
      letterNextBtn.hidden = false;
      letterNextBtn.classList.add('show');
      return;
    }

    typewriter.textContent += letterText[index];
    index += 1;
  }, 32);
}

function setPage(index) {
  pages.forEach((page, pageIndex) => {
    page.classList.toggle('is-active', pageIndex === index);
  });

  activePageIndex = index;

  if (index === 1) {
    letterNextBtn.hidden = true;
    startTypewriter();
  }

  if (index === 2) {
    renderStoryStep(0);
  }
}

function resetExperience() {
  answerReveal.classList.remove('show');
  answerReveal.textContent = 'نيهاهاهاهاها ';
  letterNextBtn.hidden = true;
  letterNextBtn.classList.remove('show');
  typewriter.textContent = '';
  typewriter.setAttribute('contenteditable', 'false');
  storyText.textContent = '';
  storyText.classList.remove('story-text--zoom');
  document.body.classList.remove('story-glow');
  clearStoryChoices();
  if (storyTimer) {
    clearInterval(storyTimer);
    storyTimer = null;
  }
  pendingEndingPage = false;
  falseBtn.style.left = '50%';
  falseBtn.style.top = '50%';
  falseBtn.style.transform = 'translate(-50%, -50%)';
  setPage(0);
}

function sleep(delay) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}

function getAudioContext() {
  if (!audioContext && (window.AudioContext || window.webkitAudioContext)) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  return audioContext;
}

function sendMusicCommand(command) {
  if (!music.contentWindow) {
    return;
  }

  music.contentWindow.postMessage(JSON.stringify({
    event: 'command',
    func: command,
    args: [],
  }), '*');
}

function playTone(frequency, duration = 0.08, gainValue = 0.04, waveform = 'sine') {
  const context = getAudioContext();

  if (!context) {
    return;
  }

  if (context.state === 'suspended') {
    context.resume();
  }

  const oscillator = context.createOscillator();
  const gainNode = context.createGain();
  const now = context.currentTime;

  oscillator.type = waveform;
  oscillator.frequency.value = frequency;
  gainNode.gain.setValueAtTime(0.0001, now);
  gainNode.gain.exponentialRampToValueAtTime(gainValue, now + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(gainNode);
  gainNode.connect(context.destination);

  oscillator.start(now);
  oscillator.stop(now + duration + 0.03);
}

function createHeart() {
  const heart = document.createElement('span');
  heart.className = 'heart-piece';
  heart.textContent = Math.random() > 0.6 ? '💗' : '❤️';

  const size = 0.75 + Math.random() * 1.2;
  const left = Math.random() * 100;
  const distance = (Math.random() * 160 - 80).toFixed(0) + 'px';
  const duration = 8 + Math.random() * 8;

  heart.style.left = `${left}vw`;
  heart.style.bottom = '-12px';
  heart.style.fontSize = `${size}rem`;
  heart.style.setProperty('--x', distance);
  heart.style.animationDuration = `${duration}s`;
  heart.style.opacity = `${0.45 + Math.random() * 0.45}`;

  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

function createSparkle() {
  const sparkle = document.createElement('span');
  sparkle.className = 'sparkle';
  sparkle.style.left = `${Math.random() * 100}vw`;
  sparkle.style.top = `${Math.random() * 100}vh`;
  sparkle.style.setProperty('--x', `${(Math.random() * 80 - 40).toFixed(0)}px`);
  sparkle.style.animationDuration = `${4 + Math.random() * 4}s`;
  sparkle.style.transform = `scale(${0.8 + Math.random() * 1.6})`;
  heartsLayer.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 8000);
}

function launchSparkleBurst(anchorX = window.innerWidth / 2, anchorY = window.innerHeight / 2) {
  for (let i = 0; i < 14; i += 1) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle sparkle--burst';
    sparkle.style.left = `${anchorX + (Math.random() * 180 - 90)}px`;
    sparkle.style.top = `${anchorY + (Math.random() * 100 - 50)}px`;
    sparkle.style.setProperty('--x', `${(Math.random() * 120 - 60).toFixed(0)}px`);
    sparkle.style.animationDuration = `${2.2 + Math.random() * 1.6}s`;
    heartsLayer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 5000);
  }
}

function launchHeartBurst(anchorX = window.innerWidth / 2, anchorY = window.innerHeight / 2) {
  const heartCount = 18;

  for (let i = 0; i < heartCount; i += 1) {
    const heart = document.createElement('div');
    heart.className = 'bounce-heart';
    heart.textContent = i % 3 === 0 ? '💗' : '❤️';
    heart.style.left = `${anchorX + (Math.random() * 240 - 120)}px`;
    heart.style.top = `${anchorY + (Math.random() * 120 - 60)}px`;
    heart.style.animationDelay = `${Math.random() * 0.35}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1400);
  }
}

function pulseMusic() {
  musicToggle.classList.add('music-bump');
  window.setTimeout(() => {
    musicToggle.classList.remove('music-bump');
  }, 900);
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  fxCanvas.width = window.innerWidth * ratio;
  fxCanvas.height = window.innerHeight * ratio;
  fxCanvas.style.width = `${window.innerWidth}px`;
  fxCanvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function launchConfetti() {
  const pieces = [];
  const colors = ['#ff6f91', '#ffb6d5', '#fff1f6', '#ffd166', '#c7f9cc'];

  for (let i = 0; i < 180; i += 1) {
    pieces.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 12 - 4,
      size: 4 + Math.random() * 6,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      gravity: 0.14 + Math.random() * 0.06,
    });
  }

  const start = performance.now();

  function animate(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    pieces.forEach((piece) => {
      piece.vy += piece.gravity;
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.rotation += piece.spin;
      piece.alpha = Math.max(0, piece.alpha - 0.0042);

      ctx.save();
      ctx.globalAlpha = piece.alpha;
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.rotation);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 1.4);
      ctx.restore();
    });

    if (elapsed < 4200) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  requestAnimationFrame(animate);
}

function drawFireworkBurst(x, y, hue) {
  const rays = 38;
  const particles = [];

  for (let i = 0; i < rays; i += 1) {
    const angle = (Math.PI * 2 * i) / rays;
    const speed = 1.4 + Math.random() * 4.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 100,
      hue,
      size: 2 + Math.random() * 2,
    });
  }

  return particles;
}

function launchFireworks() {
  const bursts = [];
  const palette = [340, 10, 290, 25, 320];

  const start = performance.now();

  function animate(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    if (elapsed < 1600 && Math.random() > 0.82) {
      const x = window.innerWidth * (0.2 + Math.random() * 0.6);
      const y = window.innerHeight * (0.12 + Math.random() * 0.28);
      bursts.push(...drawFireworkBurst(x, y, palette[Math.floor(Math.random() * palette.length)]));
    }

    for (let i = bursts.length - 1; i >= 0; i -= 1) {
      const burst = bursts[i];
      burst.x += burst.vx;
      burst.y += burst.vy;
      burst.vy += 0.03;
      burst.life -= 1.2;

      ctx.beginPath();
      ctx.fillStyle = `hsla(${burst.hue}, 100%, 72%, ${Math.max(0, burst.life / 100)})`;
      ctx.arc(burst.x, burst.y, burst.size, 0, Math.PI * 2);
      ctx.fill();

      if (burst.life <= 0) bursts.splice(i, 1);
    }

    if (elapsed < 4200) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  requestAnimationFrame(animate);
}

function openModal() {
  surpriseModal.classList.add('open');
  surpriseModal.setAttribute('aria-hidden', 'false');
}

function closeModalBox() {
  surpriseModal.classList.remove('open');
  surpriseModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('story-glow');

  if (pendingEndingPage) {
    pendingEndingPage = false;
    setPage(3);
  }
}

function clearStoryChoices() {
  storyChoices.innerHTML = '';
}

async function typeStoryText(text, append = false, speed = 26) {
  if (storyTimer) {
    clearInterval(storyTimer);
    storyTimer = null;
  }

  const startingText = append ? storyText.textContent : '';

  if (!append) {
    storyText.textContent = '';
  }

  let index = 0;

  return new Promise((resolve) => {
    storyTimer = setInterval(() => {
      if (index >= text.length) {
        clearInterval(storyTimer);
        storyTimer = null;
        resolve();
        return;
      }

      storyText.textContent = startingText + text.slice(0, index + 1);
      index += 1;
    }, speed);
  });
}

function makeChoiceButton(choice, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `story-choice-btn story-choice-btn--${choice.effect}`;
  button.textContent = choice.label;

  button.addEventListener('click', async (event) => {
    const buttonRect = event.currentTarget.getBoundingClientRect();
    await handleStoryChoice(choice, buttonRect, onClick);
  });

  return button;
}

async function handleStoryChoice(choice, buttonRect, onComplete) {
  clearStoryChoices();

  if (choice.effect === 'heart') {
    launchHeartBurst(buttonRect.left + buttonRect.width / 2, buttonRect.top + buttonRect.height / 2);
    playTone(880, 0.09, 0.04, 'triangle');
  } else {
    launchSparkleBurst(buttonRect.left + buttonRect.width / 2, buttonRect.top + buttonRect.height / 2);
    playTone(660, 0.07, 0.03, 'sine');
  }

  await typeStoryText(choice.response, false, 28);
  await sleep(2400);
  onComplete();
}

function renderStoryStep(stepIndex) {
  const step = storyStages[stepIndex];
  clearStoryChoices();
  storyText.classList.remove('story-text--zoom');

  typeStoryText(step.text, false, stepIndex === storyStages.length - 1 ? 34 : 26).then(() => {
    step.choices.forEach((choice) => {
      const button = makeChoiceButton(choice, () => {
        renderNextStoryStep(choice.next);
      });
      storyChoices.appendChild(button);
    });
  });
}

async function playLoveReveal() {
  clearStoryChoices();
  storyText.classList.add('story-text--zoom');
  document.body.classList.add('story-glow');

  await typeStoryText('...', false, 120);
  await sleep(550);
  await typeStoryText('\n\n...', true, 120);
  await sleep(550);
  await typeStoryText('\n\n...', true, 120);
  await sleep(700);

  await typeStoryText('\n\nI love you.', true, 65);
  pulseMusic();
  launchHeartBurst();
  launchConfetti();
  launchFireworks();
  playTone(523.25, 0.16, 0.05, 'sine');
  await sleep(300);
  playTone(659.25, 0.16, 0.045, 'sine');
  await sleep(300);
  playTone(783.99, 0.18, 0.05, 'triangle');
  await sleep(500);

  await typeStoryText('\n\nMore than words could ever explain.\n\nAnd if I had the chance to choose again...\n\nI\'d still choose you.\n\nEvery single time.\n\nForever. 🤍🫂✨', true, 24);

  const finalButton = document.createElement('button');
  finalButton.type = 'button';
  finalButton.id = 'surpriseBtn';
  finalButton.className = 'glow-btn glow-btn--large story-final-btn';
  finalButton.textContent = '💌 One Last Surprise';
  finalButton.addEventListener('click', () => {
    launchHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
    launchConfetti();
    pendingEndingPage = true;
    openModal();
  });

  storyChoices.appendChild(finalButton);
}

function renderNextStoryStep(nextIndex) {
  if (nextIndex >= storyStages.length) {
    playLoveReveal();
    return;
  }

  renderStoryStep(nextIndex);
}

function revealSections() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.16,
  });

  revealItems.forEach((item) => observer.observe(item));
}

function startAtmosphere() {
  heartsTimer = setInterval(createHeart, 520);
  sparklesTimer = setInterval(createSparkle, 900);
}

function stopAtmosphere() {
  clearInterval(heartsTimer);
  clearInterval(sparklesTimer);
}

async function startMusic() {
  if (audioStarted) return;

  audioStarted = true;
  try {
    if (!music.src) {
      music.src = musicSourceUrl;
      await sleep(350);
    }
    sendMusicCommand('playVideo');
    musicPlaying = true;
    musicToggle.innerHTML = '<i class="fa-solid fa-pause"></i><span>Music</span>';
  } catch (error) {
    musicToggle.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i><span>Tap to play</span>';
  }
}

function toggleMusic() {
  if (musicPlaying) {
    sendMusicCommand('pauseVideo');
    musicPlaying = false;
    musicToggle.innerHTML = '<i class="fa-solid fa-play"></i><span>Music</span>';
  } else {
    if (!music.src) {
      music.src = musicSourceUrl;
    }
    sendMusicCommand('playVideo');
    musicPlaying = true;
    musicToggle.innerHTML = '<i class="fa-solid fa-pause"></i><span>Music</span>';
  }
}

beginBtn.addEventListener('click', async () => {
  loader.classList.add('hidden');
  document.getElementById('welcome').scrollIntoView({ behavior: 'smooth' });
  experience.style.display = 'block';
  setPage(0);
  startAtmosphere();
  await sleep(250);
  await startMusic();
});

musicToggle.addEventListener('click', toggleMusic);
closeModal.addEventListener('click', closeModalBox);
surpriseModal.querySelector('.modal__backdrop').addEventListener('click', closeModalBox);

function moveFalseButton() {
  const areaRect = falseArea.getBoundingClientRect();
  const buttonRect = falseBtn.getBoundingClientRect();
  const pointerX = window.__lastPointerX ?? window.innerWidth / 2;
  const pointerY = window.__lastPointerY ?? window.innerHeight / 2;
  const areaLeft = areaRect.left;
  const areaTop = areaRect.top;
  const areaRight = areaRect.right - buttonRect.width;
  const areaBottom = areaRect.bottom - buttonRect.height;

  const centerX = areaRect.left + areaRect.width / 2;
  const centerY = areaRect.top + areaRect.height / 2;
  const directionX = centerX - pointerX;
  const directionY = centerY - pointerY;
  const magnitude = Math.max(Math.hypot(directionX, directionY), 1);

  const pushX = directionX / magnitude;
  const pushY = directionY / magnitude;
  const rawX = (buttonRect.left - areaLeft) + pushX * 120 + (Math.random() * 120 - 60);
  const rawY = (buttonRect.top - areaTop) + pushY * 90 + (Math.random() * 80 - 40);
  const x = Math.min(Math.max(0, rawX), Math.max(0, areaRight - areaLeft));
  const y = Math.min(Math.max(0, rawY), Math.max(0, areaBottom - areaTop));

  falseBtn.style.left = `${x}px`;
  falseBtn.style.top = `${y}px`;
  falseBtn.style.transform = 'none';

  const messages = [
    'غلط يا عسل',
    'متأكد يعني؟',
    'اهون  يا اشروووف',
    'من ورا قلبك أنا عارفة ',
    'ركز ركز يا حبيبى نياها',
   ' وايه تاني يا سكر ',
   'اختار يا حبيبي اختار'

  ];

  const message = messages[Math.floor(Math.random() * messages.length)];
  falseHint.textContent = message;
  falseHint.style.left = `${Math.min(Math.max(10, x + 24), Math.max(10, areaRect.width - 140))}px`;
  falseHint.style.top = `${Math.max(0, y - 52)}px`;
  falseHint.classList.add('is-visible');

  clearTimeout(falseHint.hideTimer);
  falseHint.hideTimer = setTimeout(() => {
    falseHint.classList.remove('is-visible');
  }, 1000);
}

function showTrueAnswer() {
  answerReveal.textContent = ' ❤️ نيهاهاها وانا كمان يا أشروف ';
  answerReveal.classList.add('show');
  launchHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
  launchConfetti();
  launchFireworks();

  window.setTimeout(() => {
    setPage(1);
  }, 2500);
}

function resetExperience() {
  answerReveal.classList.remove('show');
  answerReveal.textContent = 'Yaaay ❤️';
  letterNextBtn.hidden = true;
  letterNextBtn.classList.remove('show');
  typewriter.textContent = '';
  typewriter.setAttribute('contenteditable', 'false');
  storyText.textContent = '';
  storyText.classList.remove('story-text--zoom');
  document.body.classList.remove('story-glow');
  clearStoryChoices();
  if (storyTimer) {
    clearInterval(storyTimer);
    storyTimer = null;
  }
  pendingEndingPage = false;
  falseBtn.style.left = '50%';
  falseBtn.style.top = '50%';
  falseBtn.style.transform = 'translate(-50%, -50%)';
  setPage(0);
}

trueBtn.addEventListener('click', showTrueAnswer);
falseBtn.addEventListener('mouseenter', moveFalseButton);
falseBtn.addEventListener('pointerenter', moveFalseButton);
document.addEventListener('pointermove', (event) => {
  window.__lastPointerX = event.clientX;
  window.__lastPointerY = event.clientY;
});
falseBtn.addEventListener('focus', moveFalseButton);
falseBtn.addEventListener('click', (event) => {
  event.preventDefault();
  moveFalseButton();
});

window.addEventListener('resize', resizeCanvas);
window.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopAtmosphere();
  } else if (audioStarted && musicPlaying) {
    sendMusicCommand('playVideo');
    startAtmosphere();
  }
});

resizeCanvas();
revealSections();

setTimeout(() => {
  loader.classList.add('hidden');
}, 1800);

surpriseModal.addEventListener('transitionend', () => {
  if (!surpriseModal.classList.contains('open')) {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModalBox();
  }
});

typewriter.addEventListener('focus', () => {
  if (typeTimer) {
    clearInterval(typeTimer);
    typeTimer = null;
  }
});

typewriter.addEventListener('blur', () => {
  if (!typewriter.textContent.trim()) {
    typewriter.textContent = '';
  }
});

letterNextBtn.addEventListener('click', () => {
  setPage(2);
});

restartBtn.addEventListener('click', () => {
  resetExperience();
});

setPage(0);

window.addEventListener('beforeunload', () => {
  stopAtmosphere();
});