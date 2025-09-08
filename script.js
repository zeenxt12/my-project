// Preloader
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none";
    document.getElementById("container").style.display = "block";
    startCherryBlossoms();
  }, 2500);
});

// Musik
const audio = document.getElementById("myAudio");
const musicBtn = document.getElementById("music-control");
let isPlaying = false;
musicBtn.addEventListener("click", () => {
  if (isPlaying) { audio.pause(); musicBtn.textContent="▶️"; }
  else { audio.play(); musicBtn.textContent="⏸️"; }
  isPlaying = !isPlaying;
});

// Tooltip + confetti
document.querySelectorAll("figure.photo").forEach(photo => {
  const tooltip = photo.querySelector(".tooltip");
  tooltip.textContent = photo.dataset.text;

  photo.addEventListener("click", () => {
    document.querySelectorAll(".tooltip").forEach(t => t.classList.remove("show"));
    tooltip.classList.add("show");
    showConfetti();
  });
});

// Tutup tooltip klik luar
document.body.addEventListener("click", e => {
  if (!e.target.closest("figure.photo")) {
    document.querySelectorAll(".tooltip").forEach(t => t.classList.remove("show"));
  }
});

// === Cherry blossom animation ===
function startCherryBlossoms() {
  const container = document.getElementById("cherry-container");
  setInterval(() => {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.style.left = Math.random()*100 + "vw";
    petal.style.animationDuration = (3+Math.random()*2) + "s";
    container.appendChild(petal);
    setTimeout(()=>petal.remove(), 5000);
  }, 300);
}
// Petal CSS via JS
const style = document.createElement('style');
style.innerHTML = `
.petal{
  position:absolute;
  width:15px; height:15px;
  background:pink; border-radius:50%;
  animation:fall linear forwards;
}
@keyframes fall{
  0% {transform:translateY(0) rotate(0deg);}
  100% {transform:translateY(100vh) rotate(360deg); opacity:0;}
}`;
document.head.appendChild(style);

// === Confetti ===
function showConfetti() {
  const container = document.getElementById("confetti-container");
  for(let i=0;i<20;i++){
    const conf = document.createElement("div");
    conf.style.position="absolute";
    conf.style.width="8px"; conf.style.height="8px";
    conf.style.background=["#ff69b4","#ffc0cb","#ff1493"][Math.floor(Math.random()*3)];
    conf.style.left=Math.random()*window.innerWidth+"px";
    conf.style.top=Math.random()*window.innerHeight+"px";
    conf.style.opacity=1;
    container.appendChild(conf);
    animateConfetti(conf);
  }
}
function animateConfetti(el){
  let top = parseFloat(el.style.top);
  let opacity = 1;
  const id = setInterval(()=>{
    top+=4; opacity-=0.05;
    el.style.top = top+"px"; el.style.opacity = opacity;
    if(opacity<=0){ clearInterval(id); el.remove(); }
  }, 30);
}