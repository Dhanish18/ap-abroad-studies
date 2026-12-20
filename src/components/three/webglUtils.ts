import * as THREE from 'three';

/**
 * Detects software WebGL renderers (SwiftShader, llvmpipe, WARP) so we can scale
 * rendering cost (pixelRatio, shadows, antialiasing, frame pacing) without
 * changing scene geometry or content.
 */
export function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Schedules the next software-WebGL tick safely after the GPU command queue
 * finishes, keeping headless/software browsers responsive.
 */
export function afterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  setTimer: (id: number) => void,
): void {
  try {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
    if (!sync) {
      setTimer(window.setTimeout(cb, 80));
      return;
    }
    gl.flush();
    const poll = () => {
      const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        setTimer(window.setTimeout(poll, 6));
      } else {
        gl.deleteSync(sync);
        setTimer(window.setTimeout(cb, 80));
      }
    };
    setTimer(window.setTimeout(poll, 6));
  } catch {
    setTimer(window.setTimeout(cb, 80));
  }
}

/** Convert latitude / longitude degrees to a point on a sphere of radius r */
export function latLonToVec3(lat: number, lon: number, radius: number, out = new THREE.Vector3()): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
  return out;
}

/**
 * Simplified stylized continent polygons in [lon, lat] degrees so the 3D globe
 * displays crisp golden-outlined continents matching the reference images with
 * zero external texture downloads.
 */
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [
    [-168, 65], [-152, 70], [-136, 69], [-122, 68], [-98, 70], [-82, 68],
    [-64, 62], [-55, 52], [-64, 44], [-70, 41], [-76, 35], [-81, 25],
    [-84, 29], [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-85, 11],
    [-79, 9], [-84, 9], [-92, 15], [-105, 20], [-112, 27], [-117, 32],
    [-124, 42], [-131, 54], [-145, 60], [-160, 56], [-168, 65],
  ],
  // Greenland
  [
    [-46, 60], [-36, 65], [-20, 74], [-22, 81], [-48, 82], [-68, 78], [-55, 68], [-46, 60],
  ],
  // South America
  [
    [-79, 9], [-72, 12], [-62, 10], [-51, 2], [-41, -3], [-35, -8],
    [-39, -18], [-44, -23], [-52, -34], [-63, -42], [-68, -54], [-73, -52],
    [-74, -40], [-71, -24], [-78, -12], [-81, -4], [-79, 4], [-79, 9],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 48], [2, 51], [8, 54], [10, 58], [16, 60],
    [12, 65], [22, 70], [31, 69], [38, 65], [42, 56], [40, 46], [30, 46],
    [28, 41], [22, 38], [16, 40], [12, 44], [5, 43], [-2, 36], [-9, 37],
  ],
  // UK & Ireland
  [
    [-6, 50], [-4, 53], [-5, 58], [-1, 58], [1.5, 52], [-1, 50], [-6, 50],
  ],
  // Africa
  [
    [-17, 15], [-16, 21], [-10, 31], [-5, 36], [10, 37], [15, 32],
    [25, 31], [33, 31], [39, 20], [43, 12], [51, 11], [42, -2],
    [40, -15], [34, -26], [26, -34], [18, -34], [14, -22], [11, -6],
    [9, 4], [2, 6], [-8, 5], [-15, 11], [-17, 15],
  ],
  // Madagascar
  [
    [44, -25], [47, -14], [50, -13], [48, -23], [44, -25],
  ],
  // Asia
  [
    [28, 41], [36, 41], [44, 42], [42, 56], [56, 67], [78, 72], [108, 74],
    [142, 71], [172, 66], [162, 56], [148, 58], [141, 47], [134, 42],
    [129, 35], [122, 39], [122, 30], [119, 24], [108, 21], [109, 12],
    [103, 2], [99, 12], [96, 17], [89, 22], [80, 9], [74, 16], [68, 24],
    [57, 25], [48, 30], [43, 14], [35, 29], [34, 36], [28, 41],
  ],
  // Japan
  [
    [131, 31], [136, 34], [140, 36], [142, 41], [145, 44], [141, 44],
    [139, 38], [134, 35], [130, 33], [131, 31],
  ],
  // Australia
  [
    [114, -22], [122, -16], [131, -12], [136, -12], [141, -16], [146, -18],
    [153, -27], [150, -37], [141, -38], [131, -32], [122, -34], [114, -34], [114, -22],
  ],
  // New Zealand
  [
    [168, -46], [172, -41], [176, -37], [178, -38], [174, -43], [170, -46], [168, -46],
  ],
];

function lonLatToCanvas(lon: number, lat: number, w: number, h: number): [number, number] {
  const x = ((lon + 180) / 360) * w;
  const y = ((90 - lat) / 180) * h;
  return [x, y];
}

export function createGlobeTextures(maxAnisotropy: number): {
  colorMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const width = 2048;
  const height = 1024;

  // 1. Color Albedo Canvas
  const cCanvas = document.createElement('canvas');
  cCanvas.width = width;
  cCanvas.height = height;
  const ctx = cCanvas.getContext('2d')!;

  // Rich sapphire ocean gradient matching reference image #4
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#0f2f66');
  oceanGrad.addColorStop(0.28, '#174990');
  oceanGrad.addColorStop(0.5, '#1d5aa8');
  oceanGrad.addColorStop(0.72, '#164588');
  oceanGrad.addColorStop(1, '#0c244f');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle bathymetric radial pools
  for (let i = 0; i < 16; i++) {
    const gx = (i * 193) % width;
    const gy = 140 + ((i * 251) % (height - 280));
    const r = 110 + (i % 5) * 48;
    const rg = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
    rg.addColorStop(0, 'rgba(62, 134, 224, 0.14)');
    rg.addColorStop(1, 'rgba(15, 45, 96, 0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(gx, gy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine graticule lat/lon grid
  ctx.strokeStyle = 'rgba(146, 194, 248, 0.16)';
  ctx.lineWidth = 1.2;
  for (let lon = -180; lon <= 180; lon += 15) {
    const [x] = lonLatToCanvas(lon, 0, width, height);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const [, y] = lonLatToCanvas(0, lat, width, height);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Draw continents in antique golden parchment tones
  CONTINENT_POLYGONS.forEach((poly) => {
    ctx.beginPath();
    poly.forEach(([lon, lat], idx) => {
      const [x, y] = lonLatToCanvas(lon, lat, width, height);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();

    const landGrad = ctx.createLinearGradient(0, 120, width, height - 120);
    landGrad.addColorStop(0, '#c8ab62');
    landGrad.addColorStop(0.45, '#dec276');
    landGrad.addColorStop(0.75, '#bfa055');
    landGrad.addColorStop(1, '#d7b867');
    ctx.fillStyle = landGrad;
    ctx.fill();

    // Crisp illuminated coastline
    ctx.strokeStyle = '#f8ebc0';
    ctx.lineWidth = 3.2;
    ctx.lineJoin = 'round';
    ctx.stroke();
  });

  // Inner subtle grid etched onto landmasses
  ctx.save();
  ctx.beginPath();
  CONTINENT_POLYGONS.forEach((poly) => {
    poly.forEach(([lon, lat], idx) => {
      const [x, y] = lonLatToCanvas(lon, lat, width, height);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
  });
  ctx.clip();
  ctx.strokeStyle = 'rgba(255, 245, 212, 0.34)';
  ctx.lineWidth = 1.4;
  for (let i = -width; i < width * 2; i += 44) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 260, height);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Roughness Map (Oceans glossy ~0.28, continents satin matte ~0.62)
  const rCanvas = document.createElement('canvas');
  rCanvas.width = 1024;
  rCanvas.height = 512;
  const rCtx = rCanvas.getContext('2d')!;
  rCtx.fillStyle = '#484848'; // smooth ocean reflection
  rCtx.fillRect(0, 0, 1024, 512);
  rCtx.fillStyle = '#a8a8a8'; // brushed satin gold land
  CONTINENT_POLYGONS.forEach((poly) => {
    rCtx.beginPath();
    poly.forEach(([lon, lat], idx) => {
      const [x, y] = lonLatToCanvas(lon, lat, 1024, 512);
      if (idx === 0) rCtx.moveTo(x, y);
      else rCtx.lineTo(x, y);
    });
    rCtx.closePath();
    rCtx.fill();
  });

  // 3. Emissive Map (glowing golden coastlines + study hub city nodes)
  const eCanvas = document.createElement('canvas');
  eCanvas.width = 1024;
  eCanvas.height = 512;
  const eCtx = eCanvas.getContext('2d')!;
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, 1024, 512);

  CONTINENT_POLYGONS.forEach((poly) => {
    eCtx.beginPath();
    poly.forEach(([lon, lat], idx) => {
      const [x, y] = lonLatToCanvas(lon, lat, 1024, 512);
      if (idx === 0) eCtx.moveTo(x, y);
      else eCtx.lineTo(x, y);
    });
    eCtx.closePath();
    eCtx.strokeStyle = 'rgba(244, 214, 128, 0.55)';
    eCtx.lineWidth = 2.2;
    eCtx.stroke();
  });

  const hubs: Array<[number, number]> = [
    [-0.12, 51.5], // London
    [2.35, 48.85], // Paris
    [-74.0, 40.71], // NYC
    [-79.38, 43.65], // Toronto
    [151.2, -33.86], // Sydney
    [13.4, 52.52], // Berlin
    [139.65, 35.67], // Tokyo
    [8.54, 47.37], // Zurich
    [103.8, 1.35], // Singapore
    [77.2, 28.61], // Delhi
    [55.27, 25.2], // Dubai
  ];
  hubs.forEach(([lon, lat]) => {
    const [x, y] = lonLatToCanvas(lon, lat, 1024, 512);
    const rg = eCtx.createRadialGradient(x, y, 0, x, y, 12);
    rg.addColorStop(0, '#fff7d4');
    rg.addColorStop(0.4, 'rgba(232, 200, 114, 0.85)');
    rg.addColorStop(1, 'rgba(232, 200, 114, 0)');
    eCtx.fillStyle = rg;
    eCtx.beginPath();
    eCtx.arc(x, y, 12, 0, Math.PI * 2);
    eCtx.fill();
  });

  const colorMap = new THREE.CanvasTexture(cCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.anisotropy = maxAnisotropy;

  const emissiveMap = new THREE.CanvasTexture(eCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = maxAnisotropy;

  return { colorMap, roughnessMap, emissiveMap };
}

/**
 * Generates a razor-sharp procedural compass dial matching Reference Image #2:
 * deep royal navy enamel face, 360° degree ticks, cardinal N/E/S/W & NE/SE/SW/NW,
 * and gold engraved star rose.
 */
export function createCompassDialTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const cx = size / 2;
  const cy = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Deep royal navy sunburst dial background
  const bg = ctx.createRadialGradient(cx, cy - 60, 20, cx, cy, size * 0.5);
  bg.addColorStop(0, '#224b8f');
  bg.addColorStop(0.45, '#122e62');
  bg.addColorStop(0.86, '#0a1c3f');
  bg.addColorStop(1, '#061128');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric rings
  const ringRadii = [476, 468, 412, 404, 344, 240, 148];
  ringRadii.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx % 2 === 0 ? 'rgba(232, 200, 114, 0.72)' : 'rgba(232, 200, 114, 0.25)';
    ctx.lineWidth = idx === 0 || idx === 2 ? 3.5 : 1.5;
    ctx.stroke();
  });

  // Outer degree ticks (0..359)
  for (let deg = 0; deg < 360; deg += 2) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const isMajor = deg % 30 === 0;
    const isMid = deg % 10 === 0;
    const rOuter = 466;
    const rInner = isMajor ? 430 : isMid ? 442 : 454;

    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * rInner, cy + Math.sin(rad) * rInner);
    ctx.lineTo(cx + Math.cos(rad) * rOuter, cy + Math.sin(rad) * rOuter);
    ctx.strokeStyle = isMajor ? '#f7e5ad' : isMid ? 'rgba(232, 200, 114, 0.78)' : 'rgba(200, 218, 245, 0.35)';
    ctx.lineWidth = isMajor ? 3 : isMid ? 2 : 1;
    ctx.stroke();

    if (isMajor && deg % 90 !== 0) {
      ctx.save();
      ctx.translate(cx + Math.cos(rad) * 384, cy + Math.sin(rad) * 384);
      ctx.rotate(rad + Math.PI / 2);
      ctx.fillStyle = '#e8cf86';
      ctx.font = '600 22px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(deg), 0, 0);
      ctx.restore();
    }
  }

  // Secondary 8-point compass rose star (behind main N/E/S/W)
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 + Math.PI / 8;
    const len = 250;
    const sideLen = 42;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    // Light facet
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.lineTo(sideLen, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(182, 146, 66, 0.55)';
    ctx.fill();
    // Dark facet
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.lineTo(-sideLen, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(18, 42, 82, 0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(232, 200, 114, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  // Primary 4-point compass rose rays
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const len = 330;
    const sideLen = 58;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    // Gold right half
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.lineTo(sideLen, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    const gLight = ctx.createLinearGradient(0, -len, sideLen, 0);
    gLight.addColorStop(0, '#fcf1cb');
    gLight.addColorStop(1, '#c39738');
    ctx.fillStyle = gLight;
    ctx.fill();

    // Dark navy/bronze left half
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.lineTo(-sideLen, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = '#0e2348';
    ctx.fill();
    ctx.strokeStyle = '#e8c872';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Intercardinal labels
  const inter = [
    { label: 'NE', deg: 45 },
    { label: 'SE', deg: 135 },
    { label: 'SW', deg: 225 },
    { label: 'NW', deg: 315 },
  ];
  inter.forEach(({ label, deg }) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    ctx.fillStyle = '#c8d6ec';
    ctx.font = '600 28px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx + Math.cos(rad) * 290, cy + Math.sin(rad) * 290);
  });

  // Cardinal labels N E S W
  const cardinals = [
    { label: 'N', deg: 0 },
    { label: 'E', deg: 90 },
    { label: 'S', deg: 180 },
    { label: 'W', deg: 270 },
  ];
  cardinals.forEach(({ label, deg }) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    ctx.fillStyle = label === 'N' ? '#fdf3cf' : '#ebd07e';
    ctx.font = '700 58px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx + Math.cos(rad) * 372, cy + Math.sin(rad) * 372);
  });

  // Subtle etched center meridian crosshair
  ctx.strokeStyle = 'rgba(244, 224, 152, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 230, cy);
  ctx.lineTo(cx + 230, cy);
  ctx.moveTo(cx, cy - 230);
  ctx.lineTo(cx, cy + 230);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}
