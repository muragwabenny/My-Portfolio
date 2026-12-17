/* ==========================================================================
   THREE.JS INTERACTIVE 3D HERO SCENE
   Futuristic geometric prism + orbital aperture rings + particle field
   Syncs seamlessly with Light (white-first) and Dark modes
   ========================================================================== */

(function initHero3DScene() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || typeof THREE === "undefined") {
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (err) {
    // Graceful no-WebGL fallback: ambient CSS orbs remain visible
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 7.5);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  // Theme palettes for 3D materials
  const palettes = {
    light: {
      core: 0x4f46e5,
      coreEmissive: 0x312e81,
      wire: 0x0ea5e9,
      ring1: 0x4f46e5,
      ring2: 0x0ea5e9,
      ring3: 0x7c3aed,
      particles: 0x6366f1,
      wireOpacity: 0.35,
      particleOpacity: 0.45,
    },
    dark: {
      core: 0x6366f1,
      coreEmissive: 0x1e1b4b,
      wire: 0x38bdf8,
      ring1: 0x818cf8,
      ring2: 0x38bdf8,
      ring3: 0xa78bfa,
      particles: 0x38bdf8,
      wireOpacity: 0.55,
      particleOpacity: 0.65,
    },
  };

  const getTheme = () =>
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(5, 6, 7);
  scene.add(keyLight);

  const fillLight = new THREE.PointLight(0x0ea5e9, 1.6, 20);
  fillLight.position.set(-4, -3, 4);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0x7c3aed, 1.4, 20);
  rimLight.position.set(4, 4, -3);
  scene.add(rimLight);

  // Main Sculpture Group (positioned cleanly on the right side on desktop)
  const sculptureGroup = new THREE.Group();
  scene.add(sculptureGroup);

  // Inner faceted crystal core
  const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: palettes[getTheme()].core,
    emissive: palettes[getTheme()].coreEmissive,
    emissiveIntensity: 0.25,
    roughness: 0.18,
    metalness: 0.25,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
    transparent: true,
    opacity: 0.86,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  sculptureGroup.add(coreMesh);

  // Outer geodesic wireframe cage
  const wireGeo = new THREE.IcosahedronGeometry(1.48, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: palettes[getTheme()].wire,
    wireframe: true,
    transparent: true,
    opacity: palettes[getTheme()].wireOpacity,
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  sculptureGroup.add(wireMesh);

  // Orbital rings (cinema lens & tech geometry motif)
  const ring1Mat = new THREE.MeshStandardMaterial({
    color: palettes[getTheme()].ring1,
    roughness: 0.25,
    metalness: 0.75,
    transparent: true,
    opacity: 0.85,
  });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.025, 16, 100), ring1Mat);
  ring1.rotation.x = Math.PI * 0.36;
  ring1.rotation.y = Math.PI * 0.15;
  sculptureGroup.add(ring1);

  const ring2Mat = new THREE.MeshStandardMaterial({
    color: palettes[getTheme()].ring2,
    roughness: 0.2,
    metalness: 0.65,
    transparent: true,
    opacity: 0.75,
  });
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.018, 16, 100), ring2Mat);
  ring2.rotation.x = -Math.PI * 0.28;
  ring2.rotation.z = Math.PI * 0.22;
  sculptureGroup.add(ring2);

  const ring3Mat = new THREE.MeshStandardMaterial({
    color: palettes[getTheme()].ring3,
    roughness: 0.3,
    metalness: 0.6,
    transparent: true,
    opacity: 0.55,
  });
  const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.012, 12, 100), ring3Mat);
  ring3.rotation.y = Math.PI * 0.42;
  sculptureGroup.add(ring3);

  // Floating satellite nodes
  const satelliteGroup = new THREE.Group();
  sculptureGroup.add(satelliteGroup);

  const satGeo = new THREE.OctahedronGeometry(0.11, 0);
  const satPositions = [
    [2.1, 0.8, 0.4],
    [-2.0, -0.7, 0.6],
    [0.5, 2.2, -0.5],
    [-0.9, 1.5, 1.3],
    [1.6, -1.6, -0.4],
  ];
  satPositions.forEach(([x, y, z], idx) => {
    const sat = new THREE.Mesh(satGeo, idx % 2 === 0 ? ring2Mat : ring1Mat);
    sat.position.set(x, y, z);
    satelliteGroup.add(sat);
  });

  // Subtle ambient spatial particle field
  const particleCount = 140;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: palettes[getTheme()].particles,
    size: 0.045,
    transparent: true,
    opacity: palettes[getTheme()].particleOpacity,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Expose live theme updater
  window.updateHero3DTheme = function updateHero3DTheme(theme) {
    const p = palettes[theme] || palettes.light;
    coreMat.color.setHex(p.core);
    coreMat.emissive.setHex(p.coreEmissive);
    wireMat.color.setHex(p.wire);
    wireMat.opacity = p.wireOpacity;
    ring1Mat.color.setHex(p.ring1);
    ring2Mat.color.setHex(p.ring2);
    ring3Mat.color.setHex(p.ring3);
    particleMat.color.setHex(p.particles);
    particleMat.opacity = p.particleOpacity;
  };

  // Layout responsiveness (right-aligned on desktop, centered/subtle on mobile)
  function handleResize() {
    const hero = canvas.parentElement;
    if (!hero) return;
    const width = hero.clientWidth;
    const height = hero.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);

    if (width >= 1024) {
      sculptureGroup.position.set(2.15, 0.05, 0);
      sculptureGroup.scale.setScalar(1);
    } else if (width >= 640) {
      sculptureGroup.position.set(1.2, -0.35, -1.2);
      sculptureGroup.scale.setScalar(0.82);
    } else {
      sculptureGroup.position.set(0.35, -0.65, -2.0);
      sculptureGroup.scale.setScalar(0.68);
    }
  }

  handleResize();
  window.addEventListener("resize", handleResize);

  // Smooth pointer tracking
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    },
    { passive: true }
  );

  // Scroll parallax
  let scrollProgress = 0;
  window.addEventListener(
    "scroll",
    () => {
      const maxScroll = window.innerHeight || 800;
      scrollProgress = Math.min(window.scrollY / maxScroll, 1.5);
    },
    { passive: true }
  );

  // Animation loop
  const clock = new THREE.Clock();
  let animationFrameId = null;

  function renderLoop() {
    const elapsed = clock.getElapsedTime();

    pointer.x += (pointer.targetX - pointer.x) * 0.055;
    pointer.y += (pointer.targetY - pointer.y) * 0.055;

    if (!prefersReducedMotion) {
      coreMesh.rotation.y = elapsed * 0.28 + pointer.x * 0.45;
      coreMesh.rotation.x = elapsed * 0.16 + pointer.y * 0.35;

      wireMesh.rotation.y = -elapsed * 0.18 + pointer.x * 0.35;
      wireMesh.rotation.z = elapsed * 0.12;

      ring1.rotation.z = elapsed * 0.22;
      ring2.rotation.y = -elapsed * 0.18;
      ring3.rotation.x = elapsed * 0.15;

      satelliteGroup.rotation.y = elapsed * 0.24;
      satelliteGroup.rotation.z = Math.sin(elapsed * 0.4) * 0.15;

      particles.rotation.y = elapsed * 0.03 + pointer.x * 0.08;
      particles.rotation.x = pointer.y * 0.05;

      sculptureGroup.position.y =
        (window.innerWidth >= 1024 ? 0.05 : -0.45) +
        Math.sin(elapsed * 1.1) * 0.14 -
        scrollProgress * 0.7;
    }

    sculptureGroup.rotation.y = pointer.x * 0.35;
    sculptureGroup.rotation.x = -pointer.y * 0.22;

    renderer.render(scene, camera);
    animationFrameId = requestAnimationFrame(renderLoop);
  }

  // Pause rendering when hero is far off-screen to preserve battery & CPU
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!animationFrameId) renderLoop();
        } else if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      });
    },
    { threshold: 0.02 }
  );
  observer.observe(canvas);
})();
