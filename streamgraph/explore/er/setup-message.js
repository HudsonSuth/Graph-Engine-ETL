// What `npm run er:setup` prints about the Duke sidecar. The jar is compiled from
// explore/er/src and is not committed. ER_SETUP_MSG_IMPL=wrong restores the
// "ships prebuilt" sentence so the suite can prove that claim fails.
export const brokenSidecarClaim = () => process.env.ER_SETUP_MSG_IMPL === 'wrong';

export function sidecarSetupMessage(libDir = 'explore/er/lib') {
  if (brokenSidecarClaim()) return `Duke ready in ${libDir}. The sidecar jar ships prebuilt in explore/er/build; rebuild after edits with npm run er:build`;
  return `Duke ready in ${libDir}. explore/er/build/duke-sidecar.jar is not in this git checkout. Compile it with npm run er:build after the Duke jars are installed.`;
}
