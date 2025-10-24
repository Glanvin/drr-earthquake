const sections = document.querySelectorAll(".category-section");
let index = 0;

function showNextSection() {
  const current = sections[index];
  current.classList.remove("active");

  index = (index + 1) % sections.length;
  const next = sections[index];

  // Use bounce direction depending on slide order
  const isFirst = index === 0;
  next.style.animation = isFirst
    ? "slideRubberBack 1s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards"
    : "slideRubber 1s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards";

  next.classList.add("active");
}

sections[0].classList.add("active");

setInterval(showNextSection, 15000);
