const slides = [
  {
    title: "Tema 2",
    image: "img/tema1.png",
    link: "projekt1.html",
  },
  {
    title: "Tema 3",
    image: "img/tema2.png",
    link: "projekt2.html",
  },
  {
    title: "Tema 4",
    image: "img/tema3.png",
    link: "projekt3.html",
  },
  {
    title: "Tema 5",
    image: "img/tema4.png",
    link: "projekt4.html",
  },
];

let currentIndex = 0;

const slideImage = document.getElementById("slideImage");
const slideTitle = document.getElementById("slideTitle");
const slideLink = document.getElementById("slideLink");
const dotsContainer = document.getElementById("dots");

function showSlide(index) {
  // Billede & link
  slideImage.src = slides[index].image;
  slideLink.href = slides[index].link;

  // Titeltekst
  slideTitle.textContent = slides[index].title;

  // Genstart titel-animation
  slideTitle.classList.remove("animate-title");
  void slideTitle.offsetWidth; // tving reflow
  slideTitle.classList.add("animate-title");

  // Dots
  dotsContainer.innerHTML = "";
  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.textContent = i === index ? " ● " : " ○ ";
    dotsContainer.appendChild(dot);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
}

// Start
showSlide(currentIndex);
