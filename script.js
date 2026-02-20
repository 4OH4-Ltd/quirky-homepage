const ideas = [
  "A toaster that only works when complimented.",
  "An app that rates clouds by dramatic potential.",
  "Noise-cancelling socks for emotionally loud floors.",
  "A calendar that celebrates tiny wins with confetti physics.",
  "A browser extension that translates corporate speak into pirate." 
];

document.getElementById('sparkBtn').addEventListener('click', () => {
  const pick = ideas[Math.floor(Math.random() * ideas.length)];
  document.getElementById('idea').textContent = pick;
});
