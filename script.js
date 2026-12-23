// ==========================================
// 1. Falling Snow Particle Effect
// ==========================================
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
let snowflakes = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createSnowflakes() {
  const count = Math.min(110, Math.floor(window.innerWidth / 14));
  snowflakes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.4 + 0.8,
    speedY: Math.random() * 0.8 + 0.35,
    speedX: Math.random() * 0.4 - 0.2,
    opacity: Math.random() * 0.55 + 0.25,
  }));
}

function animateSnow() {
  if (!document.body.classList.contains("video-playing")) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const flake of snowflakes) {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      ctx.fill();

      flake.y += flake.speedY;
      flake.x += flake.speedX;

      if (flake.y > canvas.height) {
        flake.y = -4;
        flake.x = Math.random() * canvas.width;
      }
      if (flake.x > canvas.width) flake.x = 0;
      if (flake.x < 0) flake.x = canvas.width;
    }
  }
  requestAnimationFrame(animateSnow);
}

resizeCanvas();
createSnowflakes();
animateSnow();
window.addEventListener("resize", () => {
  resizeCanvas();
  createSnowflakes();
});

// ==========================================
// 2. Navbar & Mobile Menu
// ==========================================
const navLinks = document.querySelectorAll(".nav-link");
const mobileLinks = document.querySelectorAll(".mobile-link");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");

function handleNavClick(e, link) {
  const href = link.getAttribute("href");
  if (href && href !== "#home") {
    e.preventDefault();
    showToast(`🎄 ${link.textContent.trim()} page is coming soon!`);
  }
}

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => handleNavClick(e, link));
});

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

mobileLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    handleNavClick(e, link);
    mobileNav.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// ==========================================
// 3. Bell & Demo Video Controls
// ==========================================
const navDemoBtn = document.getElementById("nav-demo-btn");
const heroDemoBtn = document.getElementById("hero-demo-btn");
const heroBellImg = document.getElementById("hero-bell-img");
const brandLogo = document.querySelector(".brand-logo");
const demoVideoOverlay = document.getElementById("demo-video-overlay");
const demoVideoPlayer = document.getElementById("demo-video-player");
const demoVideoClose = document.getElementById("demo-video-close");
const demoVideoPlayPause = document.getElementById("demo-video-play-pause");
const demoVideoMute = document.getElementById("demo-video-mute");
const demoVideoTime = document.getElementById("demo-video-time");
const videoEndPopup = document.getElementById("video-end-popup");
const videoReplayBtn = document.getElementById("video-replay-btn");

function showVideoEndPopup() {
  if (!videoEndPopup) return;
  videoEndPopup.classList.add("open");
  videoEndPopup.setAttribute("aria-hidden", "false");
}

function hideVideoEndPopup() {
  if (!videoEndPopup) return;
  videoEndPopup.classList.remove("open");
  videoEndPopup.setAttribute("aria-hidden", "true");
}

function formatVideoTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function updateVideoTime() {
  if (!demoVideoTime || !demoVideoPlayer) return;
  const current = formatVideoTime(demoVideoPlayer.currentTime);
  const total = formatVideoTime(demoVideoPlayer.duration);
  demoVideoTime.textContent = `${current} / ${total}`;
  if (demoVideoPlayer.ended) {
    showVideoEndPopup();
  }
}

function updateVideoPlayBtn() {
  if (!demoVideoPlayPause || !demoVideoPlayer) return;
  if (demoVideoPlayer.paused) {
    demoVideoPlayPause.textContent = "▶ Play";
    demoVideoPlayPause.setAttribute("aria-label", "Play video");
  } else {
    demoVideoPlayPause.textContent = "⏸ Pause";
    demoVideoPlayPause.setAttribute("aria-label", "Pause video");
  }
}

function toggleDemoVideoPlay() {
  if (!demoVideoPlayer) return;
  if (demoVideoPlayer.paused) {
    demoVideoPlayer.play().catch(() => {});
  } else {
    demoVideoPlayer.pause();
  }
}

function updateVideoMuteBtn() {
  if (!demoVideoMute || !demoVideoPlayer) return;
  if (demoVideoPlayer.muted) {
    demoVideoMute.textContent = "🔇 Unmute";
    demoVideoMute.setAttribute("aria-label", "Unmute video");
  } else {
    demoVideoMute.textContent = "🔊 Mute";
    demoVideoMute.setAttribute("aria-label", "Mute video");
  }
}

function toggleDemoVideoMute() {
  if (!demoVideoPlayer) return;
  demoVideoPlayer.muted = !demoVideoPlayer.muted;
  updateVideoMuteBtn();
}

const bellSound = new Audio("bell1.mp3");
bellSound.preload = "auto";

const bgMusic = document.getElementById("bg-music-audio") || new Audio("background.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.45;
bgMusic.preload = "auto";

const bgMusicBtn = document.getElementById("bg-music-btn");
let isMusicMuted = false;

function updateMusicBtn() {
  if (!bgMusicBtn) return;
  const icon = bgMusicBtn.querySelector(".music-icon");
  if (isMusicMuted) {
    bgMusicBtn.classList.add("muted");
    if (icon) icon.textContent = "🔇";
  } else {
    bgMusicBtn.classList.remove("muted");
    if (icon) icon.textContent = "🎵";
  }
}

function unlockAndUnmuteBgMusic() {
  if (isMusicMuted || demoVideoOverlay?.classList.contains("open")) return;
  bgMusic.muted = false;
  bgMusic.play().then(() => {
    updateMusicBtn();
    document.removeEventListener("pointerdown", unlockAndUnmuteBgMusic);
    document.removeEventListener("touchstart", unlockAndUnmuteBgMusic);
    document.removeEventListener("click", unlockAndUnmuteBgMusic);
    document.removeEventListener("keydown", unlockAndUnmuteBgMusic);
  }).catch(() => {});
}

function tryPlayBgMusic() {
  if (isMusicMuted || demoVideoOverlay?.classList.contains("open")) return;
  bgMusic.muted = false;
  bgMusic.play().then(() => {
    updateMusicBtn();
  }).catch(() => {
    updateMusicBtn();
  });
}

tryPlayBgMusic();
window.addEventListener("load", tryPlayBgMusic);
document.addEventListener("pointerdown", unlockAndUnmuteBgMusic);
document.addEventListener("touchstart", unlockAndUnmuteBgMusic, { passive: true });
document.addEventListener("click", unlockAndUnmuteBgMusic);
document.addEventListener("keydown", unlockAndUnmuteBgMusic);

if (bgMusicBtn) {
  bgMusicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    isMusicMuted = !isMusicMuted;
    if (isMusicMuted) {
      bgMusic.pause();
    } else {
      bgMusic.muted = false;
      bgMusic.play().catch(() => {});
    }
    updateMusicBtn();
  });
}

function playBellSound() {
  bellSound.currentTime = 0;
  bellSound.play().catch(() => {});
}

function ringBell() {
  if (!heroBellImg) return;
  heroBellImg.classList.remove("ringing");
  void heroBellImg.offsetWidth;
  heroBellImg.classList.add("ringing");
}

if (heroBellImg) {
  heroBellImg.addEventListener("animationend", (e) => {
    if (e.animationName === "realBellChime") {
      heroBellImg.classList.remove("ringing");
    }
  });
}

let autoDemoTimer = setTimeout(() => {
  if (!demoVideoOverlay?.classList.contains("open")) {
    openDemoVideo();
  }
}, 20000);

function openDemoVideo(fromUserClick = false) {
  if (!demoVideoOverlay || !demoVideoPlayer) return;
  clearTimeout(autoDemoTimer);
  hideVideoEndPopup();
  bgMusic.pause();
  document.body.classList.add("video-playing");
  demoVideoOverlay.classList.add("open");
  demoVideoOverlay.setAttribute("aria-hidden", "false");
  demoVideoPlayer.currentTime = 0;

  if (fromUserClick) {
    demoVideoPlayer.muted = false;
  }
  updateVideoMuteBtn();

  if (demoVideoOverlay.requestFullscreen) {
    demoVideoOverlay.requestFullscreen().catch(() => {});
  } else if (demoVideoOverlay.webkitRequestFullscreen) {
    demoVideoOverlay.webkitRequestFullscreen();
  }

  demoVideoPlayer.play().catch(() => {
    demoVideoPlayer.muted = true;
    updateVideoMuteBtn();
    demoVideoPlayer.play().catch(() => {});
  });
}

function closeDemoVideo() {
  if (!demoVideoOverlay || !demoVideoPlayer) return;
  demoVideoPlayer.pause();
  hideVideoEndPopup();
  document.body.classList.remove("video-playing");
  demoVideoOverlay.classList.remove("open");
  demoVideoOverlay.setAttribute("aria-hidden", "true");

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }

  tryPlayBgMusic();
}

function handleDemoClick() {
  ringBell();
  openDemoVideo(true);
}

if (demoVideoClose) {
  demoVideoClose.addEventListener("click", closeDemoVideo);
}
if (demoVideoPlayPause) {
  demoVideoPlayPause.addEventListener("click", toggleDemoVideoPlay);
}
if (demoVideoMute) {
  demoVideoMute.addEventListener("click", toggleDemoVideoMute);
}
if (demoVideoPlayer) {
  demoVideoPlayer.addEventListener("click", toggleDemoVideoPlay);
  demoVideoPlayer.addEventListener("play", updateVideoPlayBtn);
  demoVideoPlayer.addEventListener("pause", updateVideoPlayBtn);
  demoVideoPlayer.addEventListener("volumechange", updateVideoMuteBtn);
  demoVideoPlayer.addEventListener("loadedmetadata", updateVideoTime);
  demoVideoPlayer.addEventListener("timeupdate", updateVideoTime);
  demoVideoPlayer.addEventListener("ended", showVideoEndPopup);
}
if (videoReplayBtn) {
  videoReplayBtn.addEventListener("click", () => {
    hideVideoEndPopup();
    demoVideoPlayer.currentTime = 0;
    demoVideoPlayer.play().catch(() => {});
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && demoVideoOverlay?.classList.contains("open")) {
    closeDemoVideo();
  }
});

document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && demoVideoOverlay?.classList.contains("open")) {
    closeDemoVideo();
  }
});

if (navDemoBtn) {
  navDemoBtn.addEventListener("click", handleDemoClick);
}
if (heroDemoBtn) {
  heroDemoBtn.addEventListener("click", handleDemoClick);
}
if (heroBellImg) {
  heroBellImg.addEventListener("click", () => {
    ringBell();
    playBellSound();
  });
}
if (brandLogo) {
  brandLogo.addEventListener("click", (e) => {
    e.preventDefault();
    ringBell();
    playBellSound();
  });
}
