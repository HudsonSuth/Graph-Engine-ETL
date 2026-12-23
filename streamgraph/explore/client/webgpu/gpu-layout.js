// WebGPU compute path for the force-layout experiment. Same step as shared/gpu-layout.js.
// Hand-written WGSL, no dependencies. Falls back to the CPU twin when the device cannot run it.
import { runForceCpu, layoutParams, GPU_LAYOUT_ITERS, GPU_LAYOUT_MAX_NODES } from '../../shared/gpu-layout.js';

const WGSL = /* wgsl */`
struct P { n: u32, e: u32, k: f32, repulsion: f32, attraction: f32, dt: f32, cooling: f32, _pad: f32 };
@group(0) @binding(0) var<uniform> p: P;
@group(0) @binding(1) var<storage, read> posIn: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> posOut: array<vec2f>;
@group(0) @binding(3) var<storage, read> edges: array<u32>;
@group(0) @binding(4) var<storage, read> pinned: array<u32>;

@compute @workgroup_size(64)
fn step(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= p.n) { return; }
  if (pinned[i] != 0u) { posOut[i] = posIn[i]; return; }
  var fx = 0.0; var fy = 0.0;
  let pi = posIn[i];
  for (var j = 0u; j < p.n; j++) {
    if (j == i) { continue; }
    let d = pi - posIn[j];
    var dist = length(d);
    if (dist < 0.01) { dist = 0.01; }
    let f = p.repulsion * p.k * p.k / dist;
    fx += (d.x / dist) * f; fy += (d.y / dist) * f;
  }
  for (var e = 0u; e < p.e; e++) {
    let a = edges[e * 2u]; let b = edges[e * 2u + 1u];
    if (a != i && b != i) { continue; }
    let other = select(b, a, a == i);
    let d = posIn[other] - pi; // toward the other end of the spring
    let dist = max(length(d), 0.01);
    let f = p.attraction * dist * dist / p.k;
    fx += (d.x / dist) * f; fy += (d.y / dist) * f;
  }
  var dx = fx; var dy = fy;
  let len = length(vec2f(dx, dy));
  if (len > p.cooling) { dx = dx / len * p.cooling; dy = dy / len * p.cooling; }
  posOut[i] = pi + vec2f(dx, dy) * p.dt;
}
`;

function align(n, a) { return Math.ceil(n / a) * a; }

export async function runForceGpu(device, state, { iterations = GPU_LAYOUT_ITERS, spacing = 5 } = {}) {
  if (!device || state.n > GPU_LAYOUT_MAX_NODES) {
    runForceCpu(state, { iterations, spacing });
    return { backend: 'cpu', iterations };
  }
  const n = state.n;
  const module = device.createShaderModule({ code: WGSL });
  const layout = device.createBindGroupLayout({ entries: [
    { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'uniform' } },
    { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'read-only-storage' } },
    { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'storage' } },
    { binding: 3, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'read-only-storage' } },
    { binding: 4, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'read-only-storage' } },
  ] });
  const pipe = device.createComputePipeline({ layout: device.createPipelineLayout({ bindGroupLayouts: [layout] }), compute: { module, entryPoint: 'step' } });
  const posBytes = align(n * 8, 16), edgeBytes = align(Math.max(8, state.edges.length * 4), 16), pinBytes = align(Math.max(4, n * 4), 16);
  const mk = (size, usage) => device.createBuffer({ size, usage });
  const uni = mk(32, GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST);
  let a = mk(posBytes, GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC);
  let b = mk(posBytes, GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC);
  const edgeBuf = mk(edgeBytes, GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST);
  const pinBuf = mk(pinBytes, GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST);
  const packed = new Float32Array(n * 2); for (let i = 0; i < n; i++) { packed[2 * i] = state.x[i]; packed[2 * i + 1] = state.y[i]; }
  device.queue.writeBuffer(a, 0, packed);
  if (state.edges.length) device.queue.writeBuffer(edgeBuf, 0, state.edges);
  device.queue.writeBuffer(pinBuf, 0, state.pinned);
  const params = layoutParams({ n, spacing });
  const groups = Math.ceil(n / 64);
  try {
    for (let it = 0; it < iterations; it++) {
      params.cooling = Math.max(1.5, params.cooling * 0.96);
      const u = new ArrayBuffer(32), dv = new DataView(u);
      dv.setUint32(0, n, true); dv.setUint32(4, state.e, true);
      dv.setFloat32(8, params.k, true); dv.setFloat32(12, params.repulsion, true);
      dv.setFloat32(16, params.attraction, true); dv.setFloat32(20, params.dt, true);
      dv.setFloat32(24, params.cooling, true); dv.setFloat32(28, 0, true);
      device.queue.writeBuffer(uni, 0, u);
      const bind = device.createBindGroup({ layout, entries: [
        { binding: 0, resource: { buffer: uni } },
        { binding: 1, resource: { buffer: a } },
        { binding: 2, resource: { buffer: b } },
        { binding: 3, resource: { buffer: edgeBuf } },
        { binding: 4, resource: { buffer: pinBuf } },
      ] });
      const enc = device.createCommandEncoder();
      const pass = enc.beginComputePass(); pass.setPipeline(pipe); pass.setBindGroup(0, bind); pass.dispatchWorkgroups(groups); pass.end();
      device.queue.submit([enc.finish()]);
      const tmp = a; a = b; b = tmp;
    }
    const read = device.createBuffer({ size: posBytes, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
    const enc = device.createCommandEncoder(); enc.copyBufferToBuffer(a, 0, read, 0, posBytes); device.queue.submit([enc.finish()]);
    await read.mapAsync(GPUMapMode.READ);
    const out = new Float32Array(read.getMappedRange().slice(0));
    read.unmap(); read.destroy();
    for (let i = 0; i < n; i++) { state.x[i] = out[2 * i]; state.y[i] = out[2 * i + 1]; }
    return { backend: 'webgpu', iterations };
  } catch (err) {
    runForceCpu(state, { iterations, spacing });
    return { backend: 'cpu', iterations, error: String(err?.message || err) };
  } finally {
    uni.destroy(); a.destroy(); b.destroy(); edgeBuf.destroy(); pinBuf.destroy();
  }
}
