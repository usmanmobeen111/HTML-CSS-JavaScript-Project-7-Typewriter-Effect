const textArray = [
  "Crafting words, one letter at a time...",
  "Building effects with recursion 🔁",
  "Type. Pause. Delete. Repeat. ⌨️",
  "Project 7/20 — The Typewriter Effect 🚀"
];

const typewriter = document.getElementById("typewriter");

let arrayIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = textArray[arrayIndex];
  const displayedText = isDeleting
    ? currentText.substring(0, charIndex--)
    : currentText.substring(0, charIndex++);

  typewriter.textContent = displayedText;

  let delay = isDeleting ? 60 : 120;

  if (!isDeleting && charIndex === currentText.length) {
    delay = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    arrayIndex = (arrayIndex + 1) % textArray.length;
    delay = 300;
  }

  setTimeout(typeEffect, delay);
}

typeEffect();
