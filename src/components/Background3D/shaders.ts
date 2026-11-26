export const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;
  attribute float aColorMix;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uMotionScale;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vColorMix = aColorMix;

    vec3 pos = position;
    float t = uTime * aSpeed * uMotionScale + aPhase;

    // Smooth continuous organic drift across 3D strata
    pos.x += sin(t * 0.42 + pos.z * 0.12) * 0.42;
    pos.y += cos(t * 0.36 + pos.x * 0.14) * 0.35;
    pos.z += sin(t * 0.25 + pos.y * 0.10) * 0.28;

    // Subtle scroll depth traversal
    pos.y += uScroll * (1.2 + abs(pos.z) * 0.08);

    // Gentle pointer parallax scaled by depth
    float depthFactor = clamp((12.0 - abs(pos.z)) / 12.0, 0.15, 1.0);
    pos.x += uMouse.x * 0.55 * depthFactor * uMotionScale;
    pos.y += uMouse.y * 0.35 * depthFactor * uMotionScale;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 1.2);
    gl_PointSize = aSize * uPixelRatio * (115.0 / dist);

    // Controlled opacity with soft twinkle
    float twinkle = 0.72 + 0.28 * sin(uTime * 1.4 * uMotionScale + aPhase * 3.0);
    float depthFade = smoothstep(28.0, 4.0, dist);
    vAlpha = twinkle * depthFade;
  }
`;

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorCyan;
  uniform vec3 uColorBlue;
  uniform vec3 uColorViolet;
  uniform vec3 uColorWhite;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float r = length(uv);
    if (r > 0.5) discard;

    // Smooth radial glow without blocky edges
    float glow = exp(-r * r * 14.0);
    float core = smoothstep(0.28, 0.0, r);

    vec3 col;
    if (vColorMix < 0.33) {
      col = mix(uColorCyan, uColorBlue, vColorMix / 0.33);
    } else if (vColorMix < 0.72) {
      col = mix(uColorBlue, uColorViolet, (vColorMix - 0.33) / 0.39);
    } else {
      col = mix(uColorViolet, uColorWhite, (vColorMix - 0.72) / 0.28);
    }

    float alpha = (glow * 0.65 + core * 0.45) * vAlpha * 0.82;
    gl_FragColor = vec4(col, alpha);
  }
`;

export const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uMotionScale;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;
  varying float vDisplacement;

  void main() {
    float t = uTime * uMotionScale;

    // Multi-harmonic organic cybernetic displacement
    float waveA = sin(position.x * 2.8 + t * 1.15) * cos(position.y * 2.6 - t * 0.9);
    float waveB = sin(position.z * 3.4 + t * 0.8 + uScroll * 3.0);
    float disp = (waveA * 0.14 + waveB * 0.08);

    vDisplacement = disp;
    vec3 displaced = position + normal * disp;
    vLocalPos = displaced;

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uDeepColor;
  uniform vec3 uCyanColor;
  uniform vec3 uVioletColor;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Volumetric Fresnel rim energy
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.35);

    // Flowing energy striations across the core manifold
    float bands = sin(vLocalPos.y * 9.0 - uTime * 1.6 + vLocalPos.x * 4.5);
    float vein = smoothstep(0.55, 0.95, bands);

    float hueShift = 0.5 + 0.5 * sin(uTime * 0.35 + uScroll * 2.5 + vLocalPos.z);
    vec3 energyColor = mix(uCyanColor, uVioletColor, hueShift);

    vec3 base = mix(uDeepColor, energyColor, 0.22 + vDisplacement * 1.6);
    vec3 finalColor = base + energyColor * (fresnel * 1.35 + vein * 0.45);

    float alpha = clamp(0.45 + fresnel * 0.5 + vein * 0.15, 0.35, 0.92);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export const WAVE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uMotionScale;
  uniform vec2 uMouse;

  varying vec3 vWorldPos;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float t = uTime * 0.55 * uMotionScale;

    float wave1 = sin(pos.x * 0.38 + t) * cos(pos.y * 0.34 - t * 0.85) * 0.72;
    float wave2 = sin((pos.x + pos.y) * 0.24 - t * 0.65 + uScroll * 2.2) * 0.42;
    float pointerWave = sin(length(pos.xy - uMouse * 4.0) * 0.45 - t * 1.1) * 0.14;

    float elevation = wave1 + wave2 + pointerWave;
    pos.z += elevation;

    vElevation = elevation;
    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const WAVE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uScroll;
  uniform vec3 uCyanColor;
  uniform vec3 uVioletColor;
  uniform vec3 uBlueColor;

  varying vec3 vWorldPos;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    // Crisp glowing cybernetic grid & elevation contour lines
    vec2 gridCoord = vUv * vec2(34.0, 24.0);
    vec2 grid = abs(fract(gridCoord - 0.5) - 0.5);
    float lineX = 1.0 - smoothstep(0.0, 0.055, grid.x);
    float lineY = 1.0 - smoothstep(0.0, 0.055, grid.y);
    float gridMask = max(lineX, lineY);

    // Subtle elevation harmonic lines
    float contour = 1.0 - smoothstep(0.0, 0.12, abs(fract(vElevation * 2.2) - 0.5));

    // Radial edge fade so plane dissolves seamlessly into #050611
    vec2 centered = (vUv - 0.5) * 2.0;
    float edgeFade = 1.0 - smoothstep(0.32, 0.98, length(centered));

    vec3 accentA = mix(uCyanColor, uBlueColor, clamp(uScroll, 0.0, 1.0));
    vec3 accentB = mix(uBlueColor, uVioletColor, smoothstep(-0.7, 0.9, vElevation));
    vec3 color = mix(accentA, accentB, 0.55);

    float intensity = gridMask * 0.48 + contour * 0.18 + 0.03;
    float alpha = intensity * edgeFade * 0.55;

    if (alpha < 0.005) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;

export const TRAIL_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const TRAIL_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uPhase;
  uniform float uMotionScale;
  uniform vec3 uColorStart;
  uniform vec3 uColorEnd;

  varying vec2 vUv;

  void main() {
    float head = fract(uTime * uSpeed * uMotionScale + uPhase);
    float dist = fract(head - vUv.x);

    // Directional photonic packet with soft trailing tail
    float packet = smoothstep(0.26, 0.0, dist);
    float baseTrack = 0.06;

    // Fade ends smoothly
    float endFade = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);

    vec3 color = mix(uColorStart, uColorEnd, vUv.x);
    float alpha = (baseTrack + packet * 0.85) * endFade;

    gl_FragColor = vec4(color * (1.0 + packet * 0.7), alpha);
  }
`;
