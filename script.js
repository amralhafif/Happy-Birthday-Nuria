/* =========================================================
   PENGATURAN UTAMA (EDIT FOTO, PIN & KATA-KATA DI SINI)
========================================================= */
const CONFIG = {
  // 1. Kode PIN 4 digit untuk membuka layar kunci
  pinCode: "2912",

  // 2. File lagu latar di folder music/ (contoh: "music/lagu.mp3")
  musicFile: "music/lagu.mp3",

  // 3. File GIF / Gambar stiker (taruh di folder img/)
  //    Jika file belum ada, otomatis memakai ilustrasi lucu bawaan
  stickers: {
    pinDefault: "img/pin-photo.gif",
    pinWrong: "img/wrong-pin.gif",
    prank1: "img/prank-1.gif",
    prank2: "img/prank-2.gif",
    prank3: "img/prank-3.gif",
    giftMenu: "img/gift-menu.gif",
  },

  // 4. Foto-foto untuk Kotak 1 (Galeri KENANGAN)
  //    Bisa tambah atau kurangi sesuai jumlah foto kamu!
  memories: [
    {
      image: "img/foto1.jpg",
      caption: "Always be happy ✨",
      date: "12 Jan 2026",
    },
    {
      image: "img/foto2.jpg",
      caption: "Beautiful girl 💛",
      date: "24 Mar 2026",
    },
    {
      image: "img/foto3.jpg",
      caption: "Always cute 🌸",
      date: "18 Jul 2026",
    },
    {
      image: "img/foto4.jpg",
      caption: "Beautiful smile 🎂",
      date: "09 Agu 2026",
    },
  ],

  // 5. Pesan setelah lilin ditiup di Kotak 2 (Kue MAKE A WISH)
  cakeWishMessage:
    "Semoga semua doa baik, harapan, dan impianmu di tahun ini tercapai satu per satu! 🎂✨",

  // 6. Foto utama & surat ucapan efek mengetik di Kotak 3
  mainPhoto: "img/utama.jpg",
  letterTitle: "Happy birthday nrianimewwww 🤍",
  letterParagraphs: [
    "Semoga di umur yang sekarang makin banyak hal baik yang datang ke hidup kamu, makin lancar juga semua urusan dan apa pun yang lagi kamu usahain sekarang. Semoga satu per satu hal yang kamu pengenin bisa tercapai, meskipun mungkin jalannya nggak selalu mudah. Semoga selalu dikasih kesehatan, kebahagiaan, dan dikelilingi orang-orang baik. Kalau lagi banyak pikiran atau capek sama keadaan, jangan lupa istirahat juga, jangan terlalu keras sama diri sendiri. Tetap jadi diri kamu yang sekarang dan terus berkembang jadi lebih baik. 🥰",
    "Makasih juga udah jadi orang yang pernah dan masih bisa diajak baik sampai sekarang. Apa pun yang udah lewat, aku harap kita tetap bisa saling menghargai dan mendoakan hal-hal baik satu sama lain. Semoga ke depannya ada lebih banyak hal yang bisa bikin kamu bahagia, lebih banyak cerita baik yang bisa kamu temuin, dan semoga semua yang sedang kamu perjuangin bisa berakhir sesuai harapan kamu. Pokoknya wish you all the best yaa, enjoy your day, jangan lupa bahagia hari ini!",
    "Sekali lagi Happy birthday, nuriaaa. 🎂❤️",
    "from amoo"
  ],
};

/* =========================================================
   ILUSTRASI VEKTOR BAWAAN (CADANGAN JIKA FILE IMG BELUM DIISI)
========================================================= */
function getFallbackStickerSVG(type) {
  const styles = `style="width:100%;height:100%"`;
  if (type === "pinWrong") {
    return `<svg ${styles} viewBox="0 0 200 200">
      <rect width="200" height="200" rx="18" fill="#fff8e1"/>
      <circle cx="82" cy="108" r="42" fill="#ffe0b2" stroke="#5d4037" stroke-width="3"/>
      <path d="M44 92 Q82 54 120 92" fill="#3e2723"/>
      <path d="M55 96 Q68 90 78 96" stroke="#3e2723" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M88 96 Q98 90 110 96" stroke="#3e2723" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="67" cy="106" r="5" fill="#3e2723"/>
      <circle cx="98" cy="106" r="5" fill="#3e2723"/>
      <circle cx="82" cy="126" r="7" fill="#ef5350"/>
      <rect x="115" y="42" width="64" height="64" rx="10" fill="#ffffff" stroke="#1e88e5" stroke-width="4" transform="rotate(8 147 74)"/>
      <path d="M132 58 L162 88 M162 58 L132 88" stroke="#1e88e5" stroke-width="7" stroke-linecap="round"/>
    </svg>`;
  }
  if (type === "prank2") {
    return `<svg ${styles} viewBox="0 0 200 200">
      <circle cx="100" cy="105" r="56" fill="#ffe0b2" stroke="#5d4037" stroke-width="3"/>
      <path d="M48 86 Q100 42 152 86" fill="#3e2723"/>
      <ellipse cx="78" cy="106" rx="11" ry="13" fill="#3e2723"/>
      <ellipse cx="122" cy="106" rx="11" ry="13" fill="#3e2723"/>
      <circle cx="74" cy="101" r="4" fill="#fff"/>
      <circle cx="118" cy="101" r="4" fill="#fff"/>
      <circle cx="64" cy="122" r="8" fill="#ff8a80" opacity="0.65"/>
      <circle cx="136" cy="122" r="8" fill="#ff8a80" opacity="0.65"/>
      <path d="M90 132 Q100 124 110 132" stroke="#5d4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <text x="100" y="34" text-anchor="middle" font-size="22">🥺❤️</text>
    </svg>`;
  }
  if (type === "prank3") {
    return `<svg ${styles} viewBox="0 0 200 200">
      <rect x="28" y="30" width="144" height="140" rx="16" fill="#efebe9" stroke="#bcaaa4" stroke-width="3"/>
      <circle cx="114" cy="104" r="46" fill="#ffe0b2" stroke="#5d4037" stroke-width="3"/>
      <path d="M72 86 Q114 50 156 86" fill="#3e2723"/>
      <circle cx="96" cy="104" r="6" fill="#3e2723"/>
      <circle cx="130" cy="104" r="6" fill="#3e2723"/>
      <path d="M104 124 Q114 134 124 124" stroke="#d32f2f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <text x="52" y="64" font-size="24">👀</text>
    </svg>`;
  }
  return `<svg ${styles} viewBox="0 0 200 200">
    <rect width="200" height="200" rx="20" fill="#fff3e0"/>
    <circle cx="100" cy="96" r="48" fill="#ffe0b2" stroke="#5d4037" stroke-width="3"/>
    <path d="M55 80 Q100 40 145 80" fill="#3e2723"/>
    <circle cx="82" cy="96" r="5.5" fill="#3e2723"/>
    <circle cx="118" cy="96" r="5.5" fill="#3e2723"/>
    <circle cx="68" cy="110" r="7" fill="#ff8a80" opacity="0.6"/>
    <circle cx="132" cy="110" r="7" fill="#ff8a80" opacity="0.6"/>
    <path d="M88 116 Q100 128 112 116" stroke="#d32f2f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <rect x="64" y="144" width="72" height="34" rx="8" fill="#ff80ab"/>
    <rect x="96" y="128" width="8" height="16" fill="#ffd54f"/>
    <circle cx="100" cy="123" r="5" fill="#ff5722"/>
    <text x="100" y="34" text-anchor="middle" font-size="20">🎂✨🎉</text>
  </svg>`;
}

function getFallbackPhotoSVG(label) {
  return `<svg viewBox="0 0 240 240" style="width:100%;height:100%">
    <defs>
      <linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fce4ec"/>
        <stop offset="100%" stop-color="#ede7f6"/>
      </linearGradient>
    </defs>
    <rect width="240" height="240" fill="url(#phGrad)"/>
    <text x="120" y="106" text-anchor="middle" font-size="44">📸</text>
    <text x="120" y="142" text-anchor="middle" font-family="Poppins, sans-serif" font-size="13" font-weight="600" fill="#6a1b9a">Taruh Foto di</text>
    <text x="120" y="162" text-anchor="middle" font-family="Courier Prime, monospace" font-size="13" font-weight="700" fill="#ad1457">${label}</text>
  </svg>`;
}

function mountImageWithFallback(container, src, fallbackType, isPhoto = false) {
  container.innerHTML = "";
  const img = document.createElement("img");
  img.src = src;
  img.alt = fallbackType;
  img.onerror = () => {
    container.innerHTML = isPhoto
      ? getFallbackPhotoSVG(src)
      : getFallbackStickerSVG(fallbackType);
  };
  container.appendChild(img);
}

/* =========================================================
   SISTEM AUDIO (MP3 + CADANGAN KOTAK MUSIK OTOMATIS)
========================================================= */
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
let isMusicPlaying = false;
let fallbackSynthInterval = null;

function playFallbackMusicBox() {
  if (fallbackSynthInterval) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    // Nada lembut "Happy Birthday"
    const notes = [
      261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
      261.63, 261.63, 293.66, 261.63, 392.00, 349.23,
      261.63, 261.63, 523.25, 440.00, 349.23, 329.63, 293.66,
      466.16, 466.16, 440.00, 349.23, 392.00, 349.23,
    ];
    let step = 0;
    fallbackSynthInterval = setInterval(() => {
      if (!isMusicPlaying) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[step % notes.length];
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.46);
      step++;
    }, 520);
  } catch (e) {
    // Abaikan jika browser memblokir audio otomatis
  }
}

function startMusic() {
  musicToggle.classList.remove("hidden");
  bgMusic.src = CONFIG.musicFile;
  bgMusic
    .play()
    .then(() => {
      isMusicPlaying = true;
      musicToggle.textContent = "🔊";
    })
    .catch(() => {
      isMusicPlaying = true;
      musicToggle.textContent = "🔊";
      playFallbackMusicBox();
    });
}

musicToggle.addEventListener("click", () => {
  if (isMusicPlaying) {
    isMusicPlaying = false;
    bgMusic.pause();
    musicToggle.textContent = "🔇";
  } else {
    isMusicPlaying = true;
    musicToggle.textContent = "🔊";
    if (bgMusic.src && !bgMusic.error) {
      bgMusic.play().catch(() => playFallbackMusicBox());
    } else {
      playFallbackMusicBox();
    }
  }
});

/* =========================================================
   DEKORASI KONFETI MENGAMBANG & LEDAKAN KONFETI
========================================================= */
const confettiLayer = document.getElementById("confetti-layer");
const CONFETTI_COLORS = ["#ff5252", "#ffd740", "#69f0ae", "#40c4ff", "#ea80fc", "#ff80ab"];

function spawnAmbientConfetti() {
  confettiLayer.innerHTML = "";
  for (let i = 0; i < 42; i++) {
    const dot = document.createElement("span");
    dot.className = "confetti-dot";
    const size = Math.floor(Math.random() * 7) + 5;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    dot.style.animationDuration = `${3 + Math.random() * 4}s`;
    dot.style.animationDelay = `${Math.random() * 2}s`;
    confettiLayer.appendChild(dot);
  }
}

function triggerConfettiBurst() {
  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-burst-piece";
    piece.style.left = "50%";
    piece.style.top = "45%";
    piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    const angle = Math.random() * Math.PI * 2;
    const distance = 120 + Math.random() * 340;
    piece.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 2500);
  }
}

/* =========================================================
   HALAMAN 1: JAM ANALOG & HITUNG MUNDUR 11:59:55 -> 12:00:00
========================================================= */
const digitalTimeEl = document.getElementById("digital-time");
const hourHand = document.getElementById("hour-hand");
const minuteHand = document.getElementById("minute-hand");
const secondHand = document.getElementById("second-hand");
const screenCurtain = document.getElementById("screen-curtain");

let countdownSeconds = 55; // Mulai dari 11:59:55 menuju 12:00:00

function updateClockHands(sec) {
  const isMidnight = sec >= 60;
  const displaySec = isMidnight ? 0 : sec;
  const displayMin = isMidnight ? 0 : 59;
  const displayHour = isMidnight ? 12 : 11;

  const secDeg = displaySec * 6;
  const minDeg = displayMin * 6 + displaySec * 0.1;
  const hourDeg = (displayHour % 12) * 30 + displayMin * 0.5;

  secondHand.style.transform = `rotate(${secDeg}deg)`;
  minuteHand.style.transform = `rotate(${minDeg}deg)`;
  hourHand.style.transform = `rotate(${hourDeg}deg)`;

  digitalTimeEl.textContent = isMidnight
    ? "12:00:00"
    : `11:59:${String(displaySec).padStart(2, "0")}`;
}

function unlockSecret() {
  startMusic();
  screenCurtain.classList.add("open");
  setTimeout(() => {
    screenCurtain.classList.add("curtain-done");
  }, 1700);
}

updateClockHands(countdownSeconds);

const countdownTimer = setInterval(() => {
  countdownSeconds++;
  updateClockHands(countdownSeconds);

  if (countdownSeconds >= 60) {
    clearInterval(countdownTimer);
    setTimeout(unlockSecret, 650);
  }
}, 1000);

/* =========================================================
   HALAMAN 2: LAYAR KUNCI PIN
========================================================= */
const pinMediaSlot = document.getElementById("pin-media-slot");
const pinFrame = document.getElementById("pin-frame");
const pinBoxes = document.querySelectorAll(".pin-box");
const pinKeypad = document.getElementById("pin-keypad");
const pinRetryBtn = document.getElementById("pin-retry-btn");
const screenPin = document.getElementById("screen-pin");
const screenPrank = document.getElementById("screen-prank");

let enteredPin = "";

mountImageWithFallback(pinMediaSlot, CONFIG.stickers.pinDefault, "pinDefault");

function renderPinBoxes() {
  pinBoxes.forEach((box, idx) => {
    if (enteredPin[idx] !== undefined) {
      box.textContent = enteredPin[idx];
      box.classList.add("filled");
    } else {
      box.textContent = "";
      box.classList.remove("filled");
    }
  });
}

function handlePinInput(digit) {
  if (enteredPin.length >= 4) return;
  enteredPin += digit;
  renderPinBoxes();

  if (enteredPin.length === 4) {
    setTimeout(checkPinCode, 220);
  }
}

function checkPinCode() {
  if (enteredPin === CONFIG.pinCode) {
    // PIN Benar -> Lanjut ke Halaman 3
    screenPin.classList.add("hidden");
    screenPrank.classList.remove("hidden");
    spawnAmbientConfetti();
    triggerConfettiBurst();
  } else {
    // PIN Salah -> Tampilkan GIF silang biru & tombol Coba lagi
    pinFrame.classList.add("shake");
    mountImageWithFallback(pinMediaSlot, CONFIG.stickers.pinWrong, "pinWrong");
    pinKeypad.classList.add("hidden");
    pinRetryBtn.classList.remove("hidden");
    setTimeout(() => pinFrame.classList.remove("shake"), 500);
  }
}

pinKeypad.addEventListener("click", (e) => {
  const btn = e.target.closest(".key-btn");
  if (!btn) return;
  if (btn.id === "key-del") {
    enteredPin = enteredPin.slice(0, -1);
    renderPinBoxes();
    return;
  }
  const key = btn.dataset.key;
  if (key !== undefined) handlePinInput(key);
});

pinRetryBtn.addEventListener("click", () => {
  enteredPin = "";
  renderPinBoxes();
  mountImageWithFallback(pinMediaSlot, CONFIG.stickers.pinDefault, "pinDefault");
  pinRetryBtn.classList.add("hidden");
  pinKeypad.classList.remove("hidden");
});

// Dukungan keyboard fisik laptop saat di layar PIN
document.addEventListener("keydown", (e) => {
  if (screenPin.classList.contains("hidden") || !screenCurtain.classList.contains("open")) return;
  if (!pinRetryBtn.classList.contains("hidden")) {
    if (e.key === "Enter") pinRetryBtn.click();
    return;
  }
  if (/^[0-9]$/.test(e.key)) handlePinInput(e.key);
  if (e.key === "Backspace") {
    enteredPin = enteredPin.slice(0, -1);
    renderPinBoxes();
  }
});

/* =========================================================
   HALAMAN 3: PERTANYAAN PRANK MAU / NGGAK
========================================================= */
const prankTitle = document.getElementById("prank-title");
const prankStickerSlot = document.getElementById("prank-sticker-slot");
const prankQuestion = document.getElementById("prank-question");
const btnYes = document.getElementById("btn-yes");
const btnNo = document.getElementById("btn-no");
const screenGifts = document.getElementById("screen-gifts");
const giftStickerSlot = document.getElementById("gift-sticker-slot");

let noClickCount = 0;

mountImageWithFallback(prankStickerSlot, CONFIG.stickers.prank1, "prank1");
mountImageWithFallback(giftStickerSlot, CONFIG.stickers.giftMenu, "giftMenu");

function goToGiftMenu() {
  screenPrank.classList.add("hidden");
  screenGifts.classList.remove("hidden");
  triggerConfettiBurst();
}

btnYes.addEventListener("click", goToGiftMenu);

btnNo.addEventListener("click", () => {
  noClickCount++;
  if (noClickCount === 1) {
    mountImageWithFallback(prankStickerSlot, CONFIG.stickers.prank2, "prank2");
    prankQuestion.textContent = "Yakin nih? 🥺 Bilang MAU dong! ❤️";
  } else {
    prankTitle.textContent = "Kamu beneran penasaran kan?";
    mountImageWithFallback(prankStickerSlot, CONFIG.stickers.prank3, "prank3");
    prankQuestion.textContent = "Ayo buka sekarang, pasti suka! 🎁✨";
    btnYes.innerHTML = `<span>MAU BANGET!</span>`;
    btnNo.innerHTML = `<span>MAU BANGET!</span>`;
    btnNo.onclick = goToGiftMenu;
  }
});

/* =========================================================
   HALAMAN 4: MENU 3 KOTAK MISTERI HATI
========================================================= */
const modalMemories = document.getElementById("modal-memories");
const modalCake = document.getElementById("modal-cake");
const screenLetter = document.getElementById("screen-letter");

document.querySelectorAll(".heart-gift-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const boxNum = btn.dataset.box;
    const tag = document.getElementById(`tag-box-${boxNum}`);
    if (tag) {
      tag.classList.add("opened");
      tag.textContent = `Kotak ${boxNum} ✓`;
    }

    if (boxNum === "1") {
      openMemoriesModal();
    } else if (boxNum === "2") {
      openCakeModal();
    } else if (boxNum === "3") {
      openLetterScreen();
    }
  });
});

/* =========================================================
   KOTAK 1: SLIDER GALERI FOTO "KENANGAN"
========================================================= */
const polaroidTrack = document.getElementById("polaroid-track");
const prevPhotoBtn = document.getElementById("prev-photo");
const nextPhotoBtn = document.getElementById("next-photo");
let currentSlideIndex = 0;

function renderMemoriesGallery() {
  polaroidTrack.innerHTML = "";
  CONFIG.memories.forEach((item) => {
    const card = document.createElement("div");
    card.className = "memory-polaroid";

    const clip = document.createElement("div");
    clip.className = "polaroid-clip";
    clip.textContent = "🎀";

    const imgWrap = document.createElement("div");
    imgWrap.className = "memory-img-wrap";
    mountImageWithFallback(imgWrap, item.image, item.image, true);

    const caption = document.createElement("p");
    caption.className = "memory-caption";
    caption.textContent = item.caption;

    const date = document.createElement("p");
    date.className = "memory-date";
    date.textContent = item.date;

    card.append(clip, imgWrap, caption, date);
    polaroidTrack.appendChild(card);
  });
}

function updateSliderPosition() {
  const visibleCount = window.innerWidth <= 768 ? 1 : 3;
  const maxIndex = Math.max(0, CONFIG.memories.length - visibleCount);
  if (currentSlideIndex > maxIndex) currentSlideIndex = maxIndex;
  if (currentSlideIndex < 0) currentSlideIndex = 0;

  const firstCard = polaroidTrack.querySelector(".memory-polaroid");
  if (!firstCard) return;
  const stepWidth = firstCard.offsetWidth + 22;
  polaroidTrack.style.transform = `translateX(-${currentSlideIndex * stepWidth}px)`;
}

function openMemoriesModal() {
  currentSlideIndex = 0;
  renderMemoriesGallery();
  modalMemories.classList.remove("hidden");
  setTimeout(updateSliderPosition, 30);
}

prevPhotoBtn.addEventListener("click", () => {
  currentSlideIndex--;
  updateSliderPosition();
});

nextPhotoBtn.addEventListener("click", () => {
  currentSlideIndex++;
  updateSliderPosition();
});

window.addEventListener("resize", updateSliderPosition);

document.getElementById("close-memories").addEventListener("click", () => {
  modalMemories.classList.add("hidden");
});

/* =========================================================
   KOTAK 2: KUE TIUP LILIN "MAKE A WISH"
========================================================= */
const birthdayCake = document.getElementById("birthday-cake");
const cakeHeading = document.getElementById("cake-heading");
const cakeInstruction = document.getElementById("cake-instruction");
const cakeActions = document.getElementById("cake-actions");
const relightBtn = document.getElementById("relight-btn");
const backFromCakeBtn = document.getElementById("back-from-cake-btn");

function resetCakeState() {
  birthdayCake.classList.remove("blown");
  cakeHeading.textContent = "MAKE A WISH";
  cakeInstruction.textContent = "Klik kue untuk meniup lilin, lalu lihat apa yang terjadi! 🎂";
  cakeActions.classList.add("hidden");
}

function openCakeModal() {
  resetCakeState();
  modalCake.classList.remove("hidden");
}

birthdayCake.addEventListener("click", () => {
  if (birthdayCake.classList.contains("blown")) return;
  birthdayCake.classList.add("blown");
  cakeHeading.textContent = "HAPPY BIRTHDAY NURIANIMEWWWW!";
  cakeInstruction.textContent = CONFIG.cakeWishMessage;
  cakeActions.classList.remove("hidden");
  triggerConfettiBurst();
});

relightBtn.addEventListener("click", resetCakeState);

function closeCakeModal() {
  modalCake.classList.add("hidden");
}

document.getElementById("close-cake").addEventListener("click", closeCakeModal);
backFromCakeBtn.addEventListener("click", closeCakeModal);

/* =========================================================
   KOTAK 3: KARTU UCAPAN UTAMA EFEK MENGETIK
========================================================= */
const letterPhotoSlot = document.getElementById("letter-photo-slot");
const letterTypedTitle = document.getElementById("letter-typed-title");
const letterTypedBody = document.getElementById("letter-typed-body");
let typingTimeout = null;

function openLetterScreen() {
  screenGifts.classList.add("hidden");
  screenLetter.classList.remove("hidden");
  mountImageWithFallback(letterPhotoSlot, CONFIG.mainPhoto, CONFIG.mainPhoto, true);
  startTypewriter();
}

function startTypewriter() {
  if (typingTimeout) clearTimeout(typingTimeout);
  letterTypedTitle.innerHTML = `<span class="typing-cursor"></span>`;
  letterTypedBody.innerHTML = "";

  const titleText = CONFIG.letterTitle;
  const fullBodyText = CONFIG.letterParagraphs.join("\n\n");

  let titleIdx = 0;
  let bodyIdx = 0;

  function typeTitleStep() {
    if (titleIdx <= titleText.length) {
      letterTypedTitle.innerHTML =
        titleText.slice(0, titleIdx) + `<span class="typing-cursor"></span>`;
      titleIdx++;
      typingTimeout = setTimeout(typeTitleStep, 42);
    } else {
      letterTypedTitle.textContent = titleText;
      typeBodyStep();
    }
  }

  function typeBodyStep() {
    if (bodyIdx <= fullBodyText.length) {
      letterTypedBody.innerHTML =
        fullBodyText.slice(0, bodyIdx) + `<span class="typing-cursor"></span>`;
      bodyIdx++;
      typingTimeout = setTimeout(typeBodyStep, 26);
    } else {
      letterTypedBody.innerHTML =
        fullBodyText + `<span class="typing-cursor"></span>`;
    }
  }

  typeTitleStep();
}

document.getElementById("back-from-letter-btn").addEventListener("click", () => {
  if (typingTimeout) clearTimeout(typingTimeout);
  screenLetter.classList.add("hidden");
  screenGifts.classList.remove("hidden");
});