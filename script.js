const typingTarget = document.getElementById("typing-text");
const phrase = "Hi, I'm Pranay Mallik";
let index = 0;
let isDeleting = false;

function runTypingAnimation() {
  if (!typingTarget) {
    return;
  }

  const visibleText = phrase.slice(0, index);
  const highlightedPhrase = visibleText.replace(
    "Pranay Mallik",
    "<span class=\"name-highlight\">Pranay Mallik</span>"
  );

  typingTarget.innerHTML = highlightedPhrase;

  if (!isDeleting && index < phrase.length) {
    index += 1;
    setTimeout(runTypingAnimation, 105);
    return;
  }

  if (!isDeleting && index === phrase.length) {
    isDeleting = true;
    setTimeout(runTypingAnimation, 1800);
    return;
  }

  if (isDeleting && index > 0) {
    index -= 1;
    setTimeout(runTypingAnimation, 55);
    return;
  }

  isDeleting = false;
  setTimeout(runTypingAnimation, 500);
}

function createParticles() {
  const particlesRoot = document.getElementById("particles");

  if (!particlesRoot) {
    return;
  }

  const particleCount = 18;

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("span");
    const size = Math.random() * 6 + 4;
    const startX = Math.random() * 100;
    const startY = Math.random() * 100;
    const driftX = Math.random() * 80 - 40;
    const driftY = Math.random() * 220 + 80;
    const duration = Math.random() * 10 + 12;
    const delay = Math.random() * -20;

    particle.className = "particle";
    particle.style.left = `${startX}%`;
    particle.style.top = `${startY}%`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.setProperty("--drift-x", `${driftX}px`);
    particle.style.setProperty("--drift-y", `${driftY}px`);
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    particlesRoot.appendChild(particle);
  }
}

function initializeRevealAnimations() {
  const animatedItems = document.querySelectorAll(".reveal");

  if (!animatedItems.length) {
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.2,
    }
  );

  animatedItems.forEach((item) => {
    revealObserver.observe(item);
  });
}

createParticles();
initializeRevealAnimations();
runTypingAnimation();
