const correctPass = "25/5/2022";
const birthday = new Date("January 15, 2026 00:00:00").getTime();

function unlock() {
  if (document.getElementById("pass").value === correctPass) {
    document.getElementById("login").style.display = "none";
    document.getElementById("home").classList.remove("hidden");
    document.getElementById("ding").play().catch(()=>{});

  } else {
    document.getElementById("error").innerText = "غلط يا نونا 🎀";
  }
}

setInterval(() => {
  const now = new Date().getTime();
  const diff = birthday - now;

  document.getElementById("days").innerText = Math.floor(diff / (1000*60*60*24));
  document.getElementById("hours").innerText = Math.floor((diff / (1000*60*60)) % 24);
  document.getElementById("mins").innerText = Math.floor((diff / (1000*60)) % 60);
  document.getElementById("secs").innerText = Math.floor((diff / 1000) % 60);

  if (now >= birthday) {
  document.getElementById("lockedText").style.display = "none";
  document.getElementById("message").classList.remove("hidden");
  document.getElementById("ding").play();
  launchConfetti();
}
function launchConfetti() {
  for (let i = 0; i < 30; i++) {
    const conf = document.createElement("div");
    conf.style.position = "fixed";
    conf.style.top = "0";
    conf.style.left = Math.random() * 100 + "%";
    conf.style.width = "10px";
    conf.style.height = "10px";
    conf.style.background = "pink";
    conf.style.animation = "fall 3s linear";
    document.body.appendChild(conf);

    setTimeout(() => conf.remove(), 3000);
  }
}
}, 1000);
