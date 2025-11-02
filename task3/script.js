// ----- IMAGE CAROUSEL -----
const images = [
  "https://picsum.photos/id/1018/800/400",
  "https://picsum.photos/id/1025/800/400",
  "https://picsum.photos/id/1040/800/400",
  "https://picsum.photos/id/1056/800/400"
];

let currentIndex = 0;
const carouselImage = document.getElementById("carousel-image");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  carouselImage.src = images[currentIndex];
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  carouselImage.src = images[currentIndex];
});

// Auto slide every 5 seconds
setInterval(() => {
  currentIndex = (currentIndex + 1) % images.length;
  carouselImage.src = images[currentIndex];
}, 5000);

// ----- JOKE GENERATOR -----
const jokeBtn = document.getElementById("joke-btn");
const jokeEl = document.getElementById("joke");

jokeBtn.addEventListener("click", async () => {
  jokeEl.textContent = "Loading joke...";
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await res.json();
    jokeEl.textContent = `${data.setup} 😂 ${data.punchline}`;
  } catch (error) {
    jokeEl.textContent = "Oops! Couldn't fetch a joke 😅";
  }
});
