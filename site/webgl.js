import {
  ClampToEdgeWrapping,
  LinearFilter,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  Texture,
  Vector2,
  WebGLRenderer
} from "three";

const VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// Crisp motorsport heat-shimmer & pointer/scroll velocity liquid lens displacement
// with micro chromatic aberration proportional strictly to movement velocity.
const FRAGMENT_SHADER = `
precision highp float;

uniform sampler2D uTexture;
uniform vec2 uResolution;
uniform vec2 uImageSize;
uniform vec2 uFocus;
uniform vec2 uMouse;
uniform vec2 uMouseVel;
uniform float uSpeed;
uniform float uScrollVel;
uniform float uTime;
uniform float uZoom;

varying vec2 vUv;

vec2 coverUv(vec2 uv, vec2 res, vec2 imgSize, vec2 focus) {
  float screenAspect = res.x / max(res.y, 1.0);
  float imageAspect = imgSize.x / max(imgSize.y, 1.0);
  vec2 scale = vec2(1.0);
  if (screenAspect > imageAspect) {
    scale.y = imageAspect / screenAspect;
  } else {
    scale.x = screenAspect / imageAspect;
  }
  vec2 origin = vec2(0.5, 0.0); // CSS transform-origin: center bottom
  vec2 centered = (uv - origin) / max(uZoom, 0.01) + origin;
  vec2 mapped = (centered - focus) * scale + focus;
  return clamp(mapped, 0.002, 0.998);
}

void main() {
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 delta = (vUv - uMouse) * aspect;
  float dist = length(delta);

  // Localized heat-shimmer & liquid lens wave centered near pointer
  float falloff = exp(-dist * dist * 7.5);
  float ripple = sin(dist * 24.0 - uTime * 3.8) * 0.0038 * uSpeed * falloff;
  vec2 dir = dist > 0.0001 ? normalize(delta) : vec2(0.0);

  // Subtle ambient track heat convection + scroll velocity wind-shear
  float heatWave = sin(vUv.y * 16.0 + uTime * 1.45 + vUv.x * 5.0) * 0.00055;
  vec2 wind = vec2(uMouseVel.x * 0.014 * falloff + heatWave, (uMouseVel.y * 0.014 * falloff) + uScrollVel * 0.012);
  vec2 displacedUv = vUv + dir * ripple - wind;

  vec2 uvBase = coverUv(displacedUv, uResolution, uImageSize, uFocus);

  // Velocity-gated micro chromatic aberration (zero shift at rest)
  float chroma = clamp((uSpeed * 0.0026 * falloff) + abs(uScrollVel) * 0.0018, 0.0, 0.0042);
  vec2 chromaOffset = vec2(chroma, chroma * 0.35);

  float r = texture2D(uTexture, clamp(uvBase + chromaOffset, 0.002, 0.998)).r;
  float g = texture2D(uTexture, uvBase).g;
  float b = texture2D(uTexture, clamp(uvBase - chromaOffset, 0.002, 0.998)).b;

  vec3 col = vec3(r, g, b);

  // Subtle motorsport grade matching CSS filter contrast(1.04) saturate(0.92)
  col = (col - 0.5) * 1.04 + 0.5;
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luma), col, 0.92);

  // Gentle peripheral vignette
  float vig = smoothstep(1.15, 0.32, length((vUv - 0.5) * vec2(1.15, 1.0)));
  col *= mix(0.84, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function mountHeroWebGL(heroSection) {
  if (!heroSection) return null;
  const canvas = heroSection.querySelector("#hero-webgl-canvas");
  const img = heroSection.querySelector("#hero-source-img");
  if (!canvas || !img) return null;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return null;

  let renderer = null;
  let geometry = null;
  let material = null;
  let texture = null;
  let rafId = 0;
  let disposed = false;
  let inView = true;
  let tabVisible = !document.hidden;

  try {
    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance"
    });
    if (!context) return null;
    renderer = new WebGLRenderer({ canvas, context, alpha: true });
  } catch {
    return null;
  }

  if (!renderer.getContext()) {
    renderer.dispose();
    return null;
  }

  function getTargetDpr() {
    const raw = window.devicePixelRatio || 1;
    return Math.min(raw, 1.5);
  }

  renderer.setPixelRatio(getTargetDpr());
  renderer.outputColorSpace = SRGBColorSpace;

  const gl = renderer.getContext();
  let isSoftwareRenderer = false;
  try {
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const renStr = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "") : String(gl.getParameter(gl.RENDERER) || "");
    isSoftwareRenderer = /swiftshader|llvmpipe|software|basic render/i.test(renStr);
  } catch {}

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    uTexture: { value: null },
    uResolution: { value: new Vector2(heroSection.clientWidth || 1280, heroSection.clientHeight || 720) },
    uImageSize: { value: new Vector2(img.naturalWidth || 1200, img.naturalHeight || 663) },
    uFocus: { value: new Vector2() },
    uMouse: { value: new Vector2(0.5, 0.5) },
    uMouseVel: { value: new Vector2(0, 0) },
    uSpeed: { value: 0 },
    uScrollVel: { value: 0 },
    uTime: { value: 0 },
    uZoom: { value: 1.0 }
  };

  geometry = new PlaneGeometry(2, 2);
  material = new ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms,
    depthTest: false,
    depthWrite: false
  });
  scene.add(new Mesh(geometry, material));

  const targetMouse = new Vector2(0.5, 0.5);
  const lastMouse = new Vector2(0.5, 0.5);
  let targetScrollVel = 0;
  let lastScrollY = window.scrollY;
  let targetZoom = 1;
  let prevTime = performance.now();
  let lastInteraction = 0;
  let slowFrameCount = 0;
  let lastRenderAt = 0;

  function wakeLoop() {
    if (disposed || !inView || !tabVisible || !uniforms.uTexture.value) return;
    lastInteraction = performance.now();
    if (!rafId) {
      prevTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function resize() {
    if (disposed || !renderer) return;
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    renderer.setPixelRatio(getTargetDpr());
    renderer.setSize(w, h, false);
    uniforms.uResolution.value.set(w, h);
    // CSS object-position uses a top origin. Texture UVs start at the bottom.
    const style = getComputedStyle(img);
    const [x, y] = style.objectPosition.split(" ").map(parseFloat);
    uniforms.uFocus.value.set(x / 100, 1 - y / 100);
    const nextZoom = Number(style.getPropertyValue("--hero-zoom")) || 1;
    uniforms.uZoom.value *= nextZoom / targetZoom;
    targetZoom = nextZoom;
    if (uniforms.uTexture.value) {
      renderer.render(scene, camera);
    }
  }

  // Check only the first frame of each source, never the animation loop.
  function hasPhotoPixels() {
    const pixel = new Uint8Array(4);
    for (const x of [0.5, 0.25, 0.75]) {
      gl.readPixels(Math.floor(gl.drawingBufferWidth * x), Math.floor(gl.drawingBufferHeight / 2),
        1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      if (pixel[0] || pixel[1] || pixel[2]) return true;
    }
    return false;
  }

  let sourceUrl;
  function bindTexture() {
    if (disposed || !img.complete || !img.naturalWidth || img.currentSrc === sourceUrl) return;
    sourceUrl = img.currentSrc;
    try {
      // WebKit can silently return a black flipped ImageBitmap. Flip on upload instead.
      const source = document.createElement("canvas");
      source.width = img.naturalWidth;
      source.height = img.naturalHeight;
      const ctx = source.getContext("2d");
      if (!ctx) return dispose();
      ctx.drawImage(img, 0, 0, source.width, source.height);

      texture?.dispose();
      texture = new Texture(source);
      texture.flipY = true;
      texture.colorSpace = SRGBColorSpace;
      texture.minFilter = LinearFilter;
      texture.magFilter = LinearFilter;
      texture.wrapS = ClampToEdgeWrapping;
      texture.wrapT = ClampToEdgeWrapping;
      texture.generateMipmaps = false;
      texture.needsUpdate = true;
      uniforms.uTexture.value = texture;
      uniforms.uImageSize.value.set(source.width, source.height);
      resize();
      if (!hasPhotoPixels()) return dispose();
      heroSection.classList.add("is-webgl-ready");
      if (!isSoftwareRenderer) wakeLoop();
    } catch {
      dispose();
    }
  }

  const onPointerMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / rect.height));
    targetMouse.set(nx, ny);
    wakeLoop();
  };

  const onScroll = () => {
    const dy = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    targetScrollVel = Math.max(-1, Math.min(1, dy / 90));
    wakeLoop();
  };

  const onIntroExit = () => {
    if (isSoftwareRenderer) {
      uniforms.uZoom.value = targetZoom;
      if (uniforms.uTexture.value) renderer.render(scene, camera);
      return;
    }
    uniforms.uZoom.value = targetZoom * 1.12;
    wakeLoop();
  };

  const onContextLost = (e) => {
    e.preventDefault();
    heroSection.classList.remove("is-webgl-ready");
    cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const onVisChange = () => {
    tabVisible = !document.hidden;
    if (tabVisible && inView && !disposed && !isSoftwareRenderer) {
      wakeLoop();
    }
  };

  let io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver((entries) => {
      inView = entries.some(e => e.isIntersecting);
      if (inView && tabVisible && !disposed && !isSoftwareRenderer) {
        wakeLoop();
      }
    }, { rootMargin: "120px 0px" });
    io.observe(heroSection);
  }

  let ro = null;
  if ("ResizeObserver" in window) {
    ro = new ResizeObserver(resize);
    ro.observe(canvas);
  }

  heroSection.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", resize);
  document.addEventListener("gegaz:introexit", onIntroExit);
  document.addEventListener("visibilitychange", onVisChange);
  canvas.addEventListener("webglcontextlost", onContextLost);

  function tick(now) {
    rafId = 0;
    if (disposed || !inView || !tabVisible || !uniforms.uTexture.value) return;

    const isActive = (now - lastInteraction) < 1600 || Math.abs(uniforms.uZoom.value - targetZoom) > 0.002 || uniforms.uSpeed.value > 0.008 || Math.abs(uniforms.uScrollVel.value) > 0.008;
    const minInterval = isSoftwareRenderer ? 140 : isActive ? 0 : 42;
    if (minInterval > 0 && (now - lastRenderAt) < minInterval) {
      if (!isSoftwareRenderer || isActive) {
        rafId = requestAnimationFrame(tick);
      }
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
    prevTime = now;
    lastRenderAt = now;

    uniforms.uTime.value += dt;
    const lerpFactor = 1 - Math.exp(-9 * dt);
    uniforms.uMouse.value.lerp(targetMouse, lerpFactor);
    const vx = (uniforms.uMouse.value.x - lastMouse.x) / dt;
    const vy = (uniforms.uMouse.value.y - lastMouse.y) / dt;
    lastMouse.copy(uniforms.uMouse.value);

    uniforms.uMouseVel.value.x += (Math.max(-1, Math.min(1, vx * 0.35)) - uniforms.uMouseVel.value.x) * lerpFactor;
    uniforms.uMouseVel.value.y += (Math.max(-1, Math.min(1, vy * 0.35)) - uniforms.uMouseVel.value.y) * lerpFactor;
    const speed = Math.min(1.2, Math.hypot(uniforms.uMouseVel.value.x, uniforms.uMouseVel.value.y) * 1.8);
    uniforms.uSpeed.value += (speed - uniforms.uSpeed.value) * (1 - Math.exp(-6 * dt));

    uniforms.uScrollVel.value += (targetScrollVel - uniforms.uScrollVel.value) * lerpFactor;
    targetScrollVel *= Math.exp(-10 * dt);

    uniforms.uZoom.value += (targetZoom - uniforms.uZoom.value) * (1 - Math.exp(-3.2 * dt));

    const tStart = performance.now();
    renderer.render(scene, camera);
    const renderCost = performance.now() - tStart;
    if (renderCost > 26) {
      slowFrameCount += 1;
      if (slowFrameCount >= 3) isSoftwareRenderer = true;
    }

    if (isSoftwareRenderer && !isActive) {
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(rafId);
    rafId = 0;
    heroSection.classList.remove("is-webgl-ready");
    img.removeEventListener("load", bindTexture);
    heroSection.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", resize);
    document.removeEventListener("gegaz:introexit", onIntroExit);
    document.removeEventListener("visibilitychange", onVisChange);
    canvas.removeEventListener("webglcontextlost", onContextLost);
    io?.disconnect();
    ro?.disconnect();
    texture?.dispose();
    geometry?.dispose();
    material?.dispose();
    renderer?.dispose();
    renderer = null;
  }

  img.addEventListener("load", bindTexture);
  bindTexture();
  return disposed ? null : { dispose };
}
