const images = document.querySelectorAll(".allScreen");
let currentIndex = 0;
let overlay, overlayImg;

images.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    openOverlay();
  });
});

function openOverlay() {
  overlay = document.createElement("div");
  overlay.classList.add("image-overlay");

  overlayImg = document.createElement("img");
  overlayImg.src = images[currentIndex].src;

  const btnLeft = document.createElement("button");
  btnLeft.innerHTML = "&#10094;";
  btnLeft.classList.add("nav-btn", "left");

  const btnRight = document.createElement("button");
  btnRight.innerHTML = "&#10095;";
  btnRight.classList.add("nav-btn", "right");

  overlay.appendChild(overlayImg);
  overlay.appendChild(btnLeft);
  overlay.appendChild(btnRight);
  document.body.appendChild(overlay);

  btnLeft.addEventListener("click", showPrev);
  btnRight.addEventListener("click", showNext);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.remove();
  });
}

function showPrev() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  overlayImg.src = images[currentIndex].src;
}

function showNext() {
  currentIndex = (currentIndex + 1) % images.length;
  overlayImg.src = images[currentIndex].src;
}
