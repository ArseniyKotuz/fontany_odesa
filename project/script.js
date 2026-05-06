// перехід до секцій
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// анімація появи блоків
function reveal() {
  const elements = document.querySelectorAll(".reveal");

  for (let el of elements) {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  }
}

window.addEventListener("scroll", reveal);
reveal();
