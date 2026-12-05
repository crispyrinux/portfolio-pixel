export const pixelLineVertexShader = `
attribute vec4 fx;

uniform vec2 uResolution;

varying vec2 vUv;
varying vec4 vFx;
varying vec3 vNDCpos;

void main() {
  vec3 aspectRatioCorrected = position * vec3(uResolution.y / uResolution.x, 1.0, 1.0);
  vUv = uv;
  vFx = fx;
  vNDCpos = aspectRatioCorrected;
  gl_Position = vec4(aspectRatioCorrected, 1.0);
}
`;

export const pixelLineFragmentShader = `
varying vec2 vUv;
varying vec4 vFx;
varying vec3 vNDCpos;

uniform float uTime;
uniform float uUVYheadStart;
uniform float uUVYheadLength;
uniform float uCumulativeY;
uniform float uMaxOpacity;
uniform float uPixelSize;
uniform vec3 uColorPrimary;
uniform vec3 uColorActive;
uniform vec3 uColorInk;

// 4x4 ordered Bayer threshold for crisp retro pixel-art alpha dissolution.
float bayer4x4(vec2 cell) {
  int x = int(mod(cell.x, 4.0));
  int y = int(mod(cell.y, 4.0));
  int idx = y * 4 + x;
  if (idx == 0) return 0.0 / 16.0;
  if (idx == 1) return 8.0 / 16.0;
  if (idx == 2) return 2.0 / 16.0;
  if (idx == 3) return 10.0 / 16.0;
  if (idx == 4) return 12.0 / 16.0;
  if (idx == 5) return 4.0 / 16.0;
  if (idx == 6) return 14.0 / 16.0;
  if (idx == 7) return 6.0 / 16.0;
  if (idx == 8) return 3.0 / 16.0;
  if (idx == 9) return 11.0 / 16.0;
  if (idx == 10) return 1.0 / 16.0;
  if (idx == 11) return 9.0 / 16.0;
  if (idx == 12) return 15.0 / 16.0;
  if (idx == 13) return 7.0 / 16.0;
  if (idx == 14) return 13.0 / 16.0;
  return 5.0 / 16.0;
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  float across = abs(vUv.x - 0.5) * 2.0;
  float energy = clamp(vFx.x, 0.0, 1.0);
  float mixer = clamp(vFx.y, 0.0, 1.0);

  // Quantize fragment coordinates onto discrete poster pixel blocks.
  vec2 pixCell = floor(gl_FragCoord.xy / uPixelSize);
  float threshold = bayer4x4(pixCell);

  // Crisp ribbon core + subtle stepped edge flicker along the trail.
  float edgeProfile = 1.0 - smoothstep(0.32, 0.98, across);
  float streak = 0.82 + 0.18 * hash12(vec2(floor(vUv.y * 18.0), floor(uTime * 12.0)));
  float density = edgeProfile * pow(energy, 0.72) * streak;

  // Taper the leading head like domenicobrz's Catmull-Rom ribbon.
  if (vUv.y >= uUVYheadStart && uUVYheadLength > 0.001) {
    float nuvy = (vUv.y - uUVYheadStart) / uUVYheadLength * 0.5;
    float dist = length(vec2(vUv.x, nuvy) - vec2(0.5, 0.0));
    float headFade = 1.0 - smoothstep(0.22, 0.52, dist);
    density *= headFade;
  }

  float tipFadeLen = 0.05;
  if (vUv.y >= uCumulativeY - tipFadeLen) {
    float nuvy = vUv.y - (uCumulativeY - tipFadeLen);
    density *= 1.0 - smoothstep(0.0, tipFadeLen, nuvy);
  }

  if (density <= threshold + 0.04) {
    discard;
  }

  // Alternate Canary Yellow and Sky Blue stepped pixel segments along and across the ribbon.
  float segAlong = floor(vUv.y * 8.5 - uTime * 1.8);
  float segAcross = floor(vUv.x * 2.0);
  float phaseShift = step(0.5, mixer);
  float isYellow = mod(segAlong + segAcross + phaseShift, 2.0);
  vec3 fillCol = mix(uColorPrimary, uColorActive, isYellow);

  // Crisp dark/light outline rim along the outer ribbon edge so yellow blocks pop over the yellow hero.
  float isRim = step(0.74 - mixer * 0.12, across);
  vec3 finalCol = mix(fillCol, uColorInk, isRim * 0.8);

  gl_FragColor = vec4(finalCol, uMaxOpacity);
}
`;

export const pixelSparksVertexShader = `
attribute vec4 fx;

uniform vec2 uResolution;
uniform float uPixelRatio;

varying vec4 vFx;

void main() {
  vec3 aspectRatioCorrected = position * vec3(uResolution.y / uResolution.x, 1.0, 1.0);
  vFx = fx;
  gl_Position = vec4(aspectRatioCorrected, 1.0);
  gl_PointSize = max(5.0, floor(fx.z * uPixelRatio));
}
`;

export const pixelSparksFragmentShader = `
varying vec4 vFx;

uniform vec3 uColorPrimary;
uniform vec3 uColorActive;
uniform vec3 uColorInk;

void main() {
  float alpha = clamp(vFx.x, 0.0, 1.0);
  float mixer = clamp(vFx.y, 0.0, 1.0);
  float variant = vFx.w;

  // Encode shape (>= 2.0 = '+' cross) and alternating color parity (odd = yellow, even = blue).
  vec2 cell = floor(gl_PointCoord * 3.0);
  bool isCross = variant >= 2.0;
  float colorBit = mod(floor(variant), 2.0);
  float isYellow = abs(colorBit - step(0.5, mixer));

  if (isCross) {
    bool onArm = (cell.x == 1.0) || (cell.y == 1.0);
    if (!onArm) discard;
  }

  bool isCenter = (cell.x == 1.0 && cell.y == 1.0);
  vec3 baseCol = mix(uColorPrimary, uColorActive, isYellow);
  vec3 col = isCross
    ? mix(uColorInk, baseCol, isCenter ? 1.0 : 0.65)
    : mix(uColorInk, baseCol, isCenter ? 1.0 : 0.85);

  if (alpha < 0.08) discard;
  gl_FragColor = vec4(col, alpha);
}
`;
