export function smoothScroll(targetId, duration = 800) {
  const target = document.getElementById(targetId);
  if (!target) return;

  const start = window.pageYOffset;
  const end = target.offsetTop - 20;   // adjust spacing from top
  const distance = end - start;
  let startTime = null;

  function easeInOutQuad(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t + b;
    t--;
    return (-c / 2) * (t * (t - 2) - 1) + b;
  }

  function animation(currentTime) {
    if (!startTime) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = easeInOutQuad(timeElapsed, start, distance, duration);

    window.scrollTo(0, run);

    if (timeElapsed < duration) requestAnimationFrame(animation);
  }

  requestAnimationFrame(animation);
}
