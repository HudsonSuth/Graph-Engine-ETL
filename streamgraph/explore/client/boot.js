// First script on /explore. Paints the shell, then loads the graph runtime.
// MapLibre, the layout worker and the 3D view are separate requests.
await new Promise(resolve => requestAnimationFrame(resolve));
const runtime = '/explore/explore.js';
await import(/* @vite-ignore */ runtime);
