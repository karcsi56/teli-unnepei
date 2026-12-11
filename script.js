document.addEventListener("DOMContentLoaded", () => {
  const snowContainer = document.getElementById("snow-container");
  if (!snowContainer) return;

  const flakeCount = 30;
  const symbols = ["❄", "❅", "❆"];

  for (let i = 0; i < flakeCount; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = symbols[i % symbols.length];

    const leftPos = Math.random() * 100;
    const size = 12 + Math.random() * 14;
    const duration = 6 + Math.random() * 9;
    const delay = Math.random() * 6;

    flake.style.left = `${leftPos}vw`;
    flake.style.fontSize = `${size}px`;
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;

    snowContainer.appendChild(flake);
  }
});
