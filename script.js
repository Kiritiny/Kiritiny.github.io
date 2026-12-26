const illustration = document.querySelector("#random-skeb-illustration");
const glitchLayers = document.querySelectorAll(".illustration-color-layer, .illustration-glitch-layer");
const skebIllustrations = window.skebIllustrations ?? [];
const mascotLink = document.querySelector(".mascot-link");

if (mascotLink) {
  let mascotScale = 1;
  mascotLink.addEventListener("click", () => {
    mascotScale *= 1.2;
    mascotLink.style.setProperty("--mascot-scale", mascotScale);
  });
}

if (illustration && skebIllustrations.length > 0) {
  const randomIndex = Math.floor(Math.random() * skebIllustrations.length);
  illustration.src = skebIllustrations[randomIndex];
  glitchLayers.forEach((layer) => { layer.src = illustration.src; });
}

