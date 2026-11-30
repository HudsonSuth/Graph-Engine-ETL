// What this package actually runs on. NODE_FLOOR_IMPL=wrong drops the unpdf engine
// declaration so the suite can prove a miss is a failure.
export const brokenFloor = () => process.env.NODE_FLOOR_IMPL === 'wrong';

/** sqlite floor is 22.5. unpdf 2.1.0 declares >=24; that is a warning, not the measured floor. */
export function runtimeFloor() {
  if (brokenFloor()) return { min: '22.5', sqlite: true, unpdfDeclared: null };
  return { min: '22.5', sqlite: true, unpdfDeclared: '>=24' };
}
