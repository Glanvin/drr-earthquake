const articleCards = document.querySelectorAll(".article-card");

function randomHoverEffect() {
  if (articleCards.length === 0) return;

  const randomCount = Math.floor(Math.random() * 2) + 2;
  const randomCards = Array.from(articleCards)
    .sort(() => Math.random() - 0.5)
    .slice(0, randomCount);

  randomCards.forEach((card, index) => {
    const delay = index * 500; // 500ms delay between each
    setTimeout(() => {
      card.classList.add("hovered");
      setTimeout(() => card.classList.remove("hovered"), 1000);
    }, delay);
  });
}

// Run every 2 seconds
setInterval(randomHoverEffect, 2000);
