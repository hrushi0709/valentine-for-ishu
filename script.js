const music = document.getElementById("bgMusic");

/* START – MAXIMUM AUTOPLAY COMPATIBILITY */
function start() {
  music.load();
  music.currentTime = 0;

  music.play().catch(() => {
    document.addEventListener(
      "click",
      () => {
        music.play();
      },
      { once: true }
    );
  });

  go(1);
}

/* NAVIGATION */
function go(n) {
  document.getElementById("s" + n).classList.add("hidden");
  document.getElementById("s" + (n + 1)).classList.remove("hidden");
}

/* SOFT NO */
function softNo(btn, text) {
  btn.style.display = "none";
  const yesBtn = btn.parentElement.querySelector(".yesBtn");
  yesBtn.style.transform = "scale(1.3)";
  btn.parentElement.nextElementSibling.innerText = text;
}

/* FINAL PAGE LOGIC */
function showMultiYes() {
  document.getElementById("s13").classList.add("hidden");
  document.getElementById("s14").classList.remove("hidden");
}

function goFinal() {
  document.getElementById("s13").classList.add("hidden");
  document.getElementById("s14").classList.add("hidden");
  document.getElementById("s15").classList.remove("hidden");
}

/* FLOATING HEARTS */
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}, 350);
