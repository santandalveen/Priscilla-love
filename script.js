// Typing effect
const text = "I miss you, Priscilla 💖";
let i = 0;

function typeText() {
  if (i < text.length) {
    document.getElementById("typing").textContent += text.charAt(i);
    i++;
    setTimeout(typeText, 100);
  }
}
typeText();

// Countdown (change date if needed)
const targetDate = new Date("2026-02-14T00:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById("countdown").textContent =
      "I can see you now 💕";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);

  document.getElementById("countdown").textContent =
    `Counting down: ${days} days, ${hours} hours, ${mins} mins`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// Love message + sparkles
function showLove() {
  document.getElementById("message").style.display = "block";
  sparkles();
}

// Kiss button 💋
function sendKiss() {
  for (let k = 0; k < 15; k++) {
    const kiss = document.createElement("div");
    kiss.innerHTML = "💋";
    kiss.style.position = "absolute";
    kiss.style.left = Math.random() * 100 + "vw";
    kiss.style.bottom = "-10%";
    kiss.style.fontSize = "30px";
    kiss.style.animation = "floatUp 3s linear";
    document.body.appendChild(kiss);

    setTimeout(() => kiss.remove(), 3000);
  }
}

// Sparkles ✨
function sparkles() {
  for (let s = 0; s < 20; s++) {
    const spark = document.createElement("div");
    spark.innerHTML = "✨";
    spark.style.position = "absolute";
    spark.style.left = Math.random() * 100 + "vw";
    spark.style.top = Math.random() * 100 + "vh";
    spark.style.fontSize = "20px";
    spark.style.animation = "twinkle 2s ease-in-out";
    document.body.appendChild(spark);

    setTimeout(() => spark.remove(), 2000);
  }
}

// Animations
const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(-120vh); opacity: 0; }
}
@keyframes twinkle {
  0% { opacity: 0; transform: scale(0.5); }
  50% { opacity: 1; transform: scale(1.2); }
  100% { opacity: 0; transform: scale(0.5); }
}
`;
document.head.appendChild(style);


// Slideshow
const photos = [
  "images/p1.jpg",
  "images/p2.jpg",
  "images/p3.jpg"
];

let current = 0;
const slide = document.getElementById("slide");

setInterval(() => {
  current = (current + 1) % photos.length;
  slide.src = photos[current];
}, 3000);
