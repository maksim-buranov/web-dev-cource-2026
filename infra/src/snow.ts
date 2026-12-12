// Снежинки на фоне
const createSnowflake = (container: HTMLElement): void => {
  const flake = document.createElement('span');
  flake.className = 'snowflake';
  flake.textContent = '❄';
  flake.style.left = `${String(Math.random() * 100)}vw`;
  flake.style.fontSize = `${String(10 + Math.random() * 16)}px`;
  flake.style.opacity = String(0.4 + Math.random() * 0.6);
  flake.style.animationDuration = `${String(5 + Math.random() * 7)}s`;
  flake.addEventListener('animationend', () => {
    flake.remove();
  });
  container.appendChild(flake);
};

export const letItSnow = (container: HTMLElement, count: number): void => {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      createSnowflake(container);
    }, i * 60);
  }
};

export const startBackgroundSnow = (container: HTMLElement): void => {
  setInterval(() => {
    createSnowflake(container);
  }, 700);
};
