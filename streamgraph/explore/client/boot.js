// First script on /explore. Paints the shell, then loads the graph runtime.
// MapLibre, the layout worker and the 3D view are separate requests.
// Headless Chrome can withhold animation frames, so a short timer starts the runtime anyway.
await new Promise(resolve => {
  let settled = false;
  const finish = () => { if (!settled) { settled = true; resolve(); } };
  requestAnimationFrame(finish);
  setTimeout(finish, 50);
});
const runtime = '/explore/explore.js';
await import(/* @vite-ignore */ runtime);
