const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");
let currentSlide = 0;
let slideInterval;

const nextSlide = () => {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
};

const prevSlide = () => {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
};

const startCarousel = () => {
  slideInterval = setInterval(nextSlide, 7000);
};
const resetCarousel = () => {
  clearInterval(slideInterval);
  startCarousel();
};

nextBtn.addEventListener("click", () => {
  nextSlide();
  resetCarousel();
});
prevBtn.addEventListener("click", () => {
  prevSlide();
  resetCarousel();
});
startCarousel();

const observerOptions = { root: null, rootMargin: "0px", threshold: 0.15 };
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      if (entry.target.classList.contains("stat-box")) runCounters();
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(".hidden").forEach((el) => observer.observe(el));

let countersRun = false;
function runCounters() {
  if (countersRun) return;
  countersRun = true;
  document.querySelectorAll(".counter").forEach((counter) => {
    const updateCount = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const inc = target / 150; // Speed control
      if (count < target) {
        counter.innerText = Math.ceil(count + inc);
        setTimeout(updateCount, 15);
      } else {
        counter.innerText = target + (target > 100 ? "+" : "");
      }
    };
    updateCount();
  });
}

window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  if (window.scrollY > 50) {
    nav.style.padding = "12px 5%";
    nav.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
  } else {
    nav.style.padding = "20px 5%";
    nav.style.boxShadow = "none";
  }
});
