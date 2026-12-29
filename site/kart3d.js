import {
  ACESFilmicToneMapping,
  AmbientLight,
  Box3,
  CanvasTexture,
  Color,
  DirectionalLight,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Curated mid-distance camera poses (kart length along X [-0.91,+0.91], front=+X, engine=+Z, Y up, tires on y=0)
const CHAPTER_POSES = [
  // 01 / SASIS OD 32 MM - Front-right 3/4 heroic angle (blueprint -> solid reveal)
  { pos: new Vector3(2.12, 0.92, 1.92), target: new Vector3(0.04, 0.25, 0.0) },
  // 02 / BEMPER KELILING HDPE - Low side-front 3/4 orbit showcasing wrap-around HDPE bumper
  { pos: new Vector3(1.52, 0.50, 2.34), target: new Vector3(0.08, 0.19, 0.05) },
  // 03 / MESIN HONDA & AXLE 30 MM - Smooth rear-right 3/4 orbit spotlighting Honda engine & rear axle
  { pos: new Vector3(-2.08, 0.86, 2.06), target: new Vector3(-0.24, 0.24, 0.10) },
  // 04 / SIAP ARMADA RENTAL - Elevated top-3/4 studio overview
  { pos: new Vector3(1.38, 2.02, 2.02), target: new Vector3(0.0, 0.16, 0.0) }
];

function createContactShadowTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);

  // Soft outer studio contact shadow matching kart footprint (wider in X, narrower in Z)
  const drawEllipse = (cx, cy, rx, ry, alpha) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0.12, 0, 0, 1);
    g.addColorStop(0, `rgba(4, 10, 20, ${alpha})`);
    g.addColorStop(0.55, `rgba(4, 10, 20, ${alpha * 0.45})`);
    g.addColorStop(1, "rgba(4, 10, 20, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Main chassis ambient occlusion underbody shadow
  drawEllipse(256, 256, 212, 162, 0.46);
  // Four tire contact patches (front +X right side of texture, rear -X left side)
  drawEllipse(345, 166, 46, 28, 0.55);
  drawEllipse(345, 346, 46, 28, 0.55);
  drawEllipse(152, 152, 54, 34, 0.62);
  drawEllipse(152, 360, 54, 34, 0.62);

  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function tunePartMaterial(mat) {
  if (!mat || !mat.color) return;
  const { r, g, b } = mat.color;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max - min;

  if (b > 0.2 && b > r * 1.8) {
    // GEGAZ blue tubular frame & cyan bodywork
    const isCyanBody = b > 0.36;
    mat.roughness = isCyanBody ? 0.26 : 0.34;
    mat.metalness = isCyanBody ? 0.08 : 0.18;
    mat.envMapIntensity = isCyanBody ? 1.15 : 1.05;
  } else if (r > 0.55 && g > 0.35 && b < 0.06) {
    // Yellow number plate
    mat.roughness = 0.24;
    mat.metalness = 0.05;
    mat.envMapIntensity = 1.1;
  } else if (r > 0.18 && g < 0.05 && b < 0.05) {
    // Honda GX200 red recoil housing
    mat.roughness = 0.30;
    mat.metalness = 0.14;
    mat.envMapIntensity = 1.1;
  } else if (r > 0.5 && g > 0.5 && b > 0.5) {
    // Honda white fuel tank
    mat.roughness = 0.30;
    mat.metalness = 0.08;
    mat.envMapIntensity = 0.95;
  } else if (max > 0.14 && sat < 0.14) {
    // Silver / steel / aluminium axle, steering column, hubs, engine block
    mat.roughness = 0.28;
    mat.metalness = 0.78;
    mat.envMapIntensity = 1.25;
  } else if (max <= 0.036) {
    // Matte black HDPE bumper, rubber slick tires, bucket seat
    mat.roughness = 0.86;
    mat.metalness = 0.04;
    mat.envMapIntensity = 0.55;
  } else {
    // Dark gunmetal wheel rims, brackets, steering plate
    mat.roughness = 0.42;
    mat.metalness = 0.52;
    mat.envMapIntensity = 0.95;
  }
  mat.needsUpdate = true;
}

function samplePose(progress, outPos, outTarget) {
  const p = MathUtils.clamp(progress, 0, 1);
  const segCount = CHAPTER_POSES.length - 1;
  const scaled = p * segCount;
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - idx;
  // Smooth cubic Hermite easing between chapter viewpoints
  const smooth = localT * localT * (3 - 2 * localT);
  outPos.lerpVectors(CHAPTER_POSES[idx].pos, CHAPTER_POSES[idx + 1].pos, smooth);
  outTarget.lerpVectors(CHAPTER_POSES[idx].target, CHAPTER_POSES[idx + 1].target, smooth);
}

export function mountKart3D(sectionEl) {
  if (!sectionEl) return null;
  const stageEl = sectionEl.querySelector("[data-kart3d-stage]");
  const canvas = sectionEl.querySelector("#kart3d-canvas");
  if (!stageEl || !canvas) return null;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return null;

  let renderer = null;
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true
    });
  } catch {
    return null;
  }

  const gl = renderer.getContext();
  if (!gl) {
    renderer.dispose();
    return null;
  }

  let disposed = false;
  let inView = true;
  let tabVisible = !document.hidden;
  let rafId = 0;
  let needsRender = true;
  let loaded = false;

  const isFinePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
  const getDpr = () => Math.min(window.devicePixelRatio || 1, 1.5);

  renderer.setPixelRatio(getDpr());
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 16 / 10, 0.1, 30);

  // Studio IBL reflections via RoomEnvironment (bundled locally in Three.js, zero CDN)
  const pmrem = new PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  pmrem.dispose();

  // Studio lighting rig tuned per theme (Light bright studio vs Dark carbon studio + Racing Pink rim)
  const ambientLight = new AmbientLight(0xffffff, 0.55);
  const keyLight = new DirectionalLight(0xfffcf5, 1.9);
  keyLight.position.set(3.5, 5.2, 3.8);
  const fillLight = new DirectionalLight(0xdbeafe, 0.85);
  fillLight.position.set(-3.6, 2.6, 2.2);
  const rimLight = new DirectionalLight(0xd9166f, 0.0);
  rimLight.position.set(-3.2, 1.9, -2.8);
  scene.add(ambientLight, keyLight, fillLight, rimLight);

  // Soft baked ground contact shadow plane sitting cleanly at y = 0.002
  const shadowTex = createContactShadowTexture();
  const shadowMat = new MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const shadowPlane = new Mesh(new PlaneGeometry(2.45, 1.88), shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, 0.002, 0);
  scene.add(shadowPlane);

  const kartRoot = new Group();
  scene.add(kartRoot);

  const solidMaterials = [];
  const wireMaterials = [];
  const disposableGeoms = [];

  const wireMaterial = new LineBasicMaterial({
    color: 0x0f172a,
    transparent: true,
    opacity: 0.82,
    depthWrite: false
  });
  wireMaterials.push(wireMaterial);

  let targetProgress = 0;
  let currentProgress = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let solidBlendState = -1;

  const camPos = new Vector3();
  const camTarget = new Vector3();
  const offsetVec = new Vector3();

  function applyTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      wireMaterial.color.setHex(0x94a3b8);
      ambientLight.intensity = 0.42;
      keyLight.intensity = 1.85;
      keyLight.color.setHex(0xf8fafc);
      fillLight.intensity = 0.75;
      fillLight.color.setHex(0x93c5fd);
      rimLight.color.setHex(0xd9166f);
      rimLight.intensity = 1.65;
      shadowMat.opacity = 0.68;
      renderer.toneMappingExposure = 1.06;
    } else {
      wireMaterial.color.setHex(0x0f172a);
      ambientLight.intensity = 0.68;
      keyLight.intensity = 1.95;
      keyLight.color.setHex(0xffffff);
      fillLight.intensity = 0.95;
      fillLight.color.setHex(0xe2e8f0);
      rimLight.color.setHex(0x0a3d8f);
      rimLight.intensity = 0.45;
      shadowMat.opacity = 0.38;
      renderer.toneMappingExposure = 1.12;
    }
    needsRender = true;
    scheduleFrame();
  }

  function applyBlueprintBlend(progress) {
    // Chapter 01 (0.0 -> 0.26): technical CAD wireframe overlay smoothly transitions to satin PBR solid
    const t = MathUtils.clamp(progress / 0.26, 0, 1);
    const smoothT = t * t * (3 - 2 * t);
    const wireOpacity = MathUtils.lerp(0.84, 0.0, smoothT);
    const solidOpacity = MathUtils.lerp(0.56, 1.0, smoothT);
    const quantized = Math.round(smoothT * 100);
    if (quantized === solidBlendState) return;
    solidBlendState = quantized;

    wireMaterial.opacity = wireOpacity;
    wireMaterial.visible = wireOpacity > 0.015;

    const wantTransparent = solidOpacity < 0.99;
    for (let i = 0; i < solidMaterials.length; i++) {
      const m = solidMaterials[i];
      if (m.transparent !== wantTransparent) {
        m.transparent = wantTransparent;
        m.depthWrite = true;
        m.needsUpdate = true;
      }
      m.opacity = solidOpacity;
    }
  }

  function resize() {
    if (disposed || !renderer) return;
    const w = Math.max(1, stageEl.clientWidth);
    const h = Math.max(1, stageEl.clientHeight);
    renderer.setPixelRatio(getDpr());
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1.15 ? 40 : 34;
    camera.updateProjectionMatrix();
    needsRender = true;
    if (loaded) renderFrame();
  }

  function updateCamera() {
    samplePose(currentProgress, camPos, camTarget);

    // Responsive distance pull-back on narrow/portrait frames so kart never clips
    const aspect = camera.aspect || 1.6;
    const distScale = aspect < 0.95 ? 1.30 : aspect < 1.25 ? 1.22 : 1.0;

    offsetVec.copy(camPos).sub(camTarget).multiplyScalar(distScale);

    // Subtle +-3 deg desktop pointer-tilt parallax (never allows zoom or pan)
    if (Math.abs(currentTiltX) > 1e-4 || Math.abs(currentTiltY) > 1e-4) {
      const yaw = currentTiltX * MathUtils.degToRad(3.0);
      const pitch = currentTiltY * MathUtils.degToRad(1.8);
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const nx = offsetVec.x * cosY - offsetVec.z * sinY;
      const nz = offsetVec.x * sinY + offsetVec.z * cosY;
      offsetVec.x = nx;
      offsetVec.z = nz;
      offsetVec.y = Math.max(0.26, offsetVec.y + pitch * offsetVec.length() * 0.45);
    }

    camera.position.copy(camTarget).add(offsetVec);
    camera.lookAt(camTarget);
  }

  function renderFrame() {
    if (disposed || !renderer || !loaded) return;
    applyBlueprintBlend(currentProgress);
    updateCamera();
    renderer.render(scene, camera);
    needsRender = false;
  }

  let prevNow = performance.now();
  function tick(now) {
    rafId = 0;
    if (disposed || !inView || !tabVisible || !loaded) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) / 1000));
    prevNow = now;

    const damp = 1 - Math.exp(-10 * dt);
    const dProg = targetProgress - currentProgress;
    const dTx = targetTiltX - currentTiltX;
    const dTy = targetTiltY - currentTiltY;

    if (Math.abs(dProg) > 0.0004 || Math.abs(dTx) > 0.0008 || Math.abs(dTy) > 0.0008) {
      currentProgress += dProg * damp;
      currentTiltX += dTx * damp;
      currentTiltY += dTy * damp;
      needsRender = true;
    } else {
      currentProgress = targetProgress;
      currentTiltX = targetTiltX;
      currentTiltY = targetTiltY;
    }

    if (needsRender) {
      renderFrame();
    }

    const stillMoving =
      Math.abs(targetProgress - currentProgress) > 0.0004 ||
      Math.abs(targetTiltX - currentTiltX) > 0.0008 ||
      Math.abs(targetTiltY - currentTiltY) > 0.0008;

    if (stillMoving) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function scheduleFrame() {
    if (disposed || !inView || !tabVisible || !loaded) return;
    if (!rafId) {
      prevNow = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function setProgress(progress, immediate = false) {
    targetProgress = MathUtils.clamp(progress, 0, 1);
    if (immediate) {
      currentProgress = targetProgress;
      needsRender = true;
      if (loaded) renderFrame();
      return;
    }
    needsRender = true;
    scheduleFrame();
  }

  const onPointerMove = (e) => {
    if (!isFinePointer || !loaded) return;
    const r = stageEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    targetTiltX = MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    targetTiltY = MathUtils.clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    scheduleFrame();
  };

  const onPointerLeave = () => {
    targetTiltX = 0;
    targetTiltY = 0;
    scheduleFrame();
  };

  const onContextLost = (e) => {
    e.preventDefault();
    cancelAnimationFrame(rafId);
    rafId = 0;
    sectionEl.classList.remove("is-3d-ready");
  };

  const onVisChange = () => {
    tabVisible = !document.hidden;
    if (tabVisible && inView && loaded) {
      needsRender = true;
      scheduleFrame();
    }
  };

  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  let io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView && tabVisible && loaded) {
          needsRender = true;
          scheduleFrame();
        }
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(sectionEl);
  }

  let ro = null;
  if ("ResizeObserver" in window) {
    ro = new ResizeObserver(resize);
    ro.observe(stageEl);
  }

  if (isFinePointer) {
    stageEl.addEventListener("pointermove", onPointerMove, { passive: true });
    stageEl.addEventListener("pointerleave", onPointerLeave, { passive: true });
  }
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisChange);
  canvas.addEventListener("webglcontextlost", onContextLost);

  applyTheme();
  resize();

  // Load compressed Meshopt GLB locally (zero CDN)
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  const readyPromise = new Promise((resolveReady) => {
    loader.load(
      "/models/gegaz-kart.glb",
      (gltf) => {
        if (disposed) {
          resolveReady(false);
          return;
        }
        const model = gltf.scene;

        // Guarantee exact horizontal centering at (0,0) and tires resting on y=0
        model.updateMatrixWorld(true);
        const box = new Box3().setFromObject(model);
        const center = box.getCenter(new Vector3());
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= box.min.y;

        model.traverse((obj) => {
          if (!obj.isMesh) return;
          disposableGeoms.push(obj.geometry);
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!m) return;
            tunePartMaterial(m);
            if (!solidMaterials.includes(m)) solidMaterials.push(m);
          });

          // Crisp architectural wireframe edge overlay for blueprint -> solid transition
          const edges = new EdgesGeometry(obj.geometry, 28);
          disposableGeoms.push(edges);
          const lines = new LineSegments(edges, wireMaterial);
          lines.renderOrder = 2;
          obj.add(lines);
        });

        kartRoot.add(model);
        loaded = true;
        applyTheme();
        resize();
        renderFrame();
        sectionEl.classList.add("is-3d-ready");
        sectionEl.setAttribute("data-3d-state", "ready");
        resolveReady(true);
      },
      undefined,
      () => {
        // Silent graceful fallback to static studio image
        sectionEl.setAttribute("data-3d-state", "fallback");
        resolveReady(false);
      }
    );
  });

  const api = {
    setProgress,
    renderOnce: renderFrame,
    readyPromise,
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(rafId);
      rafId = 0;
      sectionEl.classList.remove("is-3d-ready");
      themeObserver.disconnect();
      io?.disconnect();
      ro?.disconnect();
      if (isFinePointer) {
        stageEl.removeEventListener("pointermove", onPointerMove);
        stageEl.removeEventListener("pointerleave", onPointerLeave);
      }
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      disposableGeoms.forEach((g) => g.dispose());
      solidMaterials.forEach((m) => m.dispose());
      wireMaterials.forEach((m) => m.dispose());
      shadowPlane.geometry.dispose();
      shadowMat.dispose();
      shadowTex?.dispose();
      envRT?.dispose();
      renderer?.dispose();
      renderer = null;
      delete sectionEl._kart3d;
    }
  };

  sectionEl._kart3d = api;
  return api;
}
