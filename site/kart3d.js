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
  { pos: new Vector3(2.34, 1.00, 2.12), target: new Vector3(0.02, 0.24, 0.0) },
  // 02 / BEMPER KELILING HDPE - Low side-front 3/4 orbit showcasing full wrap-around HDPE bumper
  { pos: new Vector3(1.88, 0.56, 2.74), target: new Vector3(0.02, 0.20, 0.02) },
  // 03 / MESIN HONDA & AXLE 30 MM - Smooth rear-right 3/4 orbit spotlighting Honda engine & rear axle
  { pos: new Vector3(-2.38, 0.92, 2.34), target: new Vector3(-0.14, 0.24, 0.06) },
  // 04 / SIAP ARMADA RENTAL - Elevated top-3/4 studio overview
  { pos: new Vector3(1.54, 2.18, 2.22), target: new Vector3(0.0, 0.16, 0.0) }
];

function createContactShadowTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);

  const drawEllipse = (cx, cy, rx, ry, alpha, coreStop = 0.25) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(11, 18, 32, ${alpha})`);
    g.addColorStop(coreStop, `rgba(11, 18, 32, ${alpha * 0.88})`);
    g.addColorStop(0.62, `rgba(11, 18, 32, ${alpha * 0.38})`);
    g.addColorStop(1, "rgba(11, 18, 32, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Wide soft overhead-softbox floor shadow extending cleanly past the 1.82x1.40m bumper skirt (offset opposite key light)
  drawEllipse(248, 266, 240, 224, 0.38, 0.46);
  // Crisp underbody & bumper-skirt AO hugging and peeking ~10 cm past the wrap-around HDPE bumper (#0B1220)
  drawEllipse(254, 260, 198, 186, 0.64, 0.58);
  // Tight, dark grounded tire contact spots beneath all 4 wheel footprints (front +X, rear -X)
  drawEllipse(348, 136, 46, 30, 0.92, 0.42);
  drawEllipse(348, 376, 46, 30, 0.92, 0.42);
  drawEllipse(157, 128, 54, 34, 0.95, 0.44);
  drawEllipse(157, 384, 54, 34, 0.95, 0.44);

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
    // Matte black HDPE bumper, rubber slick tires, bucket seat (subtle sheen so rim light separates edge)
    mat.roughness = 0.78;
    mat.metalness = 0.06;
    mat.envMapIntensity = 0.68;
  } else {
    // Dark gunmetal wheel rims, brackets, steering plate
    mat.roughness = 0.40;
    mat.metalness = 0.54;
    mat.envMapIntensity = 0.98;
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
  let kartRadius = 1.08;

  const isFinePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
  const getDpr = () => Math.min(window.devicePixelRatio || 1, 1.5);

  renderer.setPixelRatio(getDpr());
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 16 / 10, 0.1, 30);

  // Studio IBL reflections via RoomEnvironment (bundled locally in Three.js, zero CDN)
  const pmrem = new PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  pmrem.dispose();

  // Studio lighting rig tuned per theme (Light bright studio vs Dark carbon studio + dual cool/Racing Pink rim)
  const ambientLight = new AmbientLight(0xffffff, 0.58);
  const keyLight = new DirectionalLight(0xfffcf5, 1.9);
  keyLight.position.set(3.5, 5.2, 3.8);
  const fillLight = new DirectionalLight(0xdbeafe, 0.95);
  fillLight.position.set(-3.6, 2.6, 2.4);
  const rimCoolLight = new DirectionalLight(0x93c5fd, 0.0);
  rimCoolLight.position.set(-3.4, 2.3, -2.6);
  const rimPinkLight = new DirectionalLight(0xd9166f, 0.0);
  rimPinkLight.position.set(-2.8, 1.35, 2.7);
  scene.add(ambientLight, keyLight, fillLight, rimCoolLight, rimPinkLight);

  // Soft baked ground contact shadow plane sitting cleanly at y = 0.002 (toneMapped: false prevents ACES washout)
  const shadowTex = createContactShadowTexture();
  const shadowMat = new MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.80,
    depthWrite: false,
    toneMapped: false
  });
  const shadowPlane = new Mesh(new PlaneGeometry(2.90, 2.30), shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, 0.001, 0);
  shadowPlane.renderOrder = -1;
  scene.add(shadowPlane);

  const kartRoot = new Group();
  scene.add(kartRoot);

  const solidMaterials = [];
  const wireMaterials = [];
  const disposableGeoms = [];

  const wireMaterial = new LineBasicMaterial({
    color: 0x0f172a,
    transparent: true,
    opacity: 0.90,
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
      wireMaterial.color.setHex(0x93c5fd);
      ambientLight.intensity = 0.46;
      keyLight.intensity = 1.9;
      keyLight.color.setHex(0xf8fafc);
      fillLight.intensity = 1.05;
      fillLight.color.setHex(0xbfdbfe);
      rimCoolLight.intensity = 2.1;
      rimPinkLight.color.setHex(0xd9166f);
      rimPinkLight.intensity = 2.45;
      shadowMat.opacity = 0.84;
      renderer.toneMappingExposure = 1.08;
    } else {
      wireMaterial.color.setHex(0x0f172a);
      ambientLight.intensity = 0.68;
      keyLight.intensity = 1.95;
      keyLight.color.setHex(0xffffff);
      fillLight.intensity = 0.95;
      fillLight.color.setHex(0xe2e8f0);
      rimCoolLight.intensity = 0.45;
      rimPinkLight.color.setHex(0x0a3d8f);
      rimPinkLight.intensity = 0.35;
      shadowMat.opacity = 0.80;
      renderer.toneMappingExposure = 1.12;
    }
    needsRender = true;
    scheduleFrame();
  }

  function applyBlueprintBlend(progress) {
    // Chapter 01 (0.0 -> 0.28): crisp CAD wireframe & translucent fairings revealing OD 32 mm frame -> solid PBR
    const t = MathUtils.clamp(progress / 0.28, 0, 1);
    const smoothT = t * t * (3 - 2 * t);
    const wireOpacity = MathUtils.lerp(0.90, 0.0, smoothT);
    const solidOpacity = MathUtils.lerp(0.46, 1.0, smoothT);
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
    camera.fov = w / h < 1.2 ? 38 : 34;
    camera.updateProjectionMatrix();
    needsRender = true;
    if (loaded) renderFrame();
  }

  function updateCamera() {
    samplePose(currentProgress, camPos, camTarget);

    offsetVec.copy(camPos).sub(camTarget);

    // Aspect-aware bounding-sphere hFOV framing so rear HDPE bumper & front wheels never clip at any aspect
    const aspect = Math.max(0.5, camera.aspect || 1.6);
    const vFovRad = MathUtils.degToRad(camera.fov);
    const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
    const minDistHoriz = (kartRadius / Math.sin(hFovRad / 2)) * 1.18;
    const minDistVert = ((kartRadius * 0.66) / Math.sin(vFovRad / 2)) * 1.12;
    const baseDist = offsetVec.length();
    const fitDist = Math.max(baseDist, minDistHoriz, minDistVert);
    offsetVec.setLength(fitDist);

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
      offsetVec.y = Math.max(0.28, offsetVec.y + pitch * offsetVec.length() * 0.42);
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

        // Guarantee exact horizontal centering at (0,0), tires resting on y=0, and exact bounding radius
        model.updateMatrixWorld(true);
        const box = new Box3().setFromObject(model);
        const center = box.getCenter(new Vector3());
        const size = box.getSize(new Vector3());
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= box.min.y;
        // Effective horizontal half-extent radius for crisp hFOV framing without excessive whitespace
        kartRadius = Math.min(1.12, Math.hypot(size.x * 0.5, size.z * 0.46));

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
          const edges = new EdgesGeometry(obj.geometry, 26);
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
        requestAnimationFrame(() => resize());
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
