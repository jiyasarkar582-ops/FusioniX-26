/**
 * FUSIONIX'26 Website Interactivity and Core Engines
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initThreeDScene();
  initMobileDrawer();
  initScrollReveal();
  initTimelineProgress();
  initAccordions();
  initImageHelpers();
  initMouseGlitter();
  initScrollHands();
  init3DTilt();
  initTerminal();
  initAudioFeed();
});

/* ─── PRELOADER SYSTEM ─── */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const ringFill = document.getElementById('ringFill');
  const loadPercent = document.getElementById('loadPercent');
  const loadStatus = document.getElementById('loadStatus');
  const consoleEl = document.getElementById('preloaderConsole');
  
  if (!preloader || !ringFill || !loadPercent || !loadStatus) return;
  
  const statusMessages = [
    { threshold: 0, text: 'INITIALIZING COGNITIVE SERVICES...' },
    { threshold: 20, text: 'LOAD-TESTING IOT GRID NODES...' },
    { threshold: 45, text: 'SYNCHRONIZING ECO-SENSOR MATRIX...' },
    { threshold: 70, text: 'COMPILE HARDWARE AND SOFTWARE LOGIC...' },
    { threshold: 90, text: 'ESTABLISHING 3D SUSTECH ENVIRONMENT...' },
    { threshold: 100, text: 'SYSTEM READY. WELCOME TO FUSIONIX.' }
  ];
  
  const bootLogs = [
    'SYSTEM INITIALIZING...',
    'CONNECTING TO UEM CSE(IoT) GRID...',
    'SECURITY CORE COGNITIVE SHIELDS ONLINE',
    'PARALLEL HACKATHON CORE SYNCHRONIZED',
    'ALLOCATING NEURAL MEMORY MATRIX...',
    'COMPILING HARDWARE BOARD REGISTER...',
    'CHECKING ECO-SYSTEM INTEGRITY...',
    'BIOMASS CORE STABILITY: 100%',
    'ESTABLISHING WEB AUDIO MELODY FEED...',
    'READY FOR INNOVATION INPUT.'
  ];
  
  let currentProgress = 0;
  // Robust check for complete readyState (avoids freeze on fast cached loading)
  let isWindowLoaded = document.readyState === 'complete';
  
  if (!isWindowLoaded) {
    window.addEventListener('load', () => {
      isWindowLoaded = true;
    });
  }
  
  const circumference = 282.74;
  ringFill.style.strokeDasharray = circumference;
  ringFill.style.strokeDashoffset = circumference;
  
  function updateStatusText(progress) {
    let activeMsg = statusMessages[0].text;
    for (let i = 0; i < statusMessages.length; i++) {
      if (progress >= statusMessages[i].threshold) {
        activeMsg = statusMessages[i].text;
      }
    }
    loadStatus.textContent = activeMsg;
  }
  
  let lastLogIndex = -1;
  function updateConsoleLogs(progress) {
    if (!consoleEl) return;
    const logIdx = Math.floor(progress / 10);
    if (logIdx > lastLogIndex && logIdx < bootLogs.length) {
      lastLogIndex = logIdx;
      const logLine = document.createElement('div');
      logLine.innerHTML = `<span style="color:var(--primary); font-weight:bold;">[OK]</span> ${bootLogs[logIdx]}`;
      consoleEl.appendChild(logLine);
      consoleEl.scrollTop = consoleEl.scrollHeight;
    }
  }
  
  const interval = setInterval(() => {
    const cap = isWindowLoaded ? 100 : 96;
    
    if (currentProgress < cap) {
      const increment = Math.floor(Math.random() * 3) + 1;
      currentProgress = Math.min(currentProgress + increment, cap);
      
      loadPercent.textContent = `${currentProgress}%`;
      
      const offset = circumference - (currentProgress / 100) * circumference;
      ringFill.style.strokeDashoffset = offset;
      
      updateStatusText(currentProgress);
      updateConsoleLogs(currentProgress);
    }
    
    if (currentProgress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        document.body.classList.add('loaded');
      }, 500);
    }
  }, 30);
}

/* ─── THREE.JS 3D SUSTAINABLE TECH ENGINE ─── */
function initThreeDScene() {
  const canvas = document.getElementById('threeCanvas');
  const container = document.getElementById('canvasContainer');
  if (!canvas || !container) return;
  
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    container.style.display = 'none';
    return;
  }
  
  const scene = new THREE.Scene();
  
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 6;
  
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  
  // Dual Globe Design: Green Organic and Blue Cyber Wireframe spheres rotating oppositely
  const organicGeometry = new THREE.IcosahedronGeometry(2.1, 2);
  const organicMaterial = new THREE.MeshBasicMaterial({
    color: 0x00ff66,
    wireframe: true,
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending
  });
  const organicGlobe = new THREE.Mesh(organicGeometry, organicMaterial);
  scene.add(organicGlobe);
  
  const cyberGeometry = new THREE.IcosahedronGeometry(2.15, 2);
  const cyberMaterial = new THREE.MeshBasicMaterial({
    color: 0x00aaff,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending
  });
  const cyberGlobe = new THREE.Mesh(cyberGeometry, cyberMaterial);
  scene.add(cyberGlobe);
  
  // Glowing core
  const coreGeometry = new THREE.SphereGeometry(0.7, 16, 16);
  const coreMaterial = new THREE.MeshBasicMaterial({
    color: 0xffaa00, // orange-yellow core (matching central spark)
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending
  });
  const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
  scene.add(coreMesh);
  
  // Orbit rings: Green and Blue toruses
  const ringsGroup = new THREE.Group();
  scene.add(ringsGroup);
  
  const ring1Geo = new THREE.TorusGeometry(2.4, 0.015, 8, 64);
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: 0x00ff66,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending
  });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.x = Math.PI / 3;
  ringsGroup.add(ring1);
  
  const ring2Geo = new THREE.TorusGeometry(2.6, 0.012, 8, 64);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0x00aaff,
    transparent: true,
    opacity: 0.18,
    blending: THREE.AdditiveBlending
  });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.y = Math.PI / 3;
  ring2.rotation.x = -Math.PI / 4;
  ringsGroup.add(ring2);
  
  // Background Starfield (distant space dust)
  const starCount = 120;
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 15;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 15;
    starPos[i * 3 + 2] = -4 - Math.random() * 6; // deep background
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.05,
    color: 0xffffff,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending
  });
  const starfield = new THREE.Points(starGeo, starMat);
  scene.add(starfield);
  
  // Volumetric Sunbeams on the left side
  const sunbeams = new THREE.Group();
  scene.add(sunbeams);
  const beamCount = 4;
  for (let i = 0; i < beamCount; i++) {
    const beamGeo = new THREE.PlaneGeometry(0.35, 12);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x00ff66,
      transparent: true,
      opacity: 0.06,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(-3.5 + i * 0.8, 0, -1.5);
    beam.rotation.z = -Math.PI / 5 + (Math.random() - 0.5) * 0.05;
    sunbeams.add(beam);
  }
  
  // Cyber coordinate grid on the right side
  const gridHelper = new THREE.GridHelper(10, 16, 0x00aaff, 0x0033aa);
  gridHelper.position.set(2.5, -2.5, -2);
  gridHelper.rotation.x = Math.PI / 2.8;
  gridHelper.rotation.y = -Math.PI / 8;
  scene.add(gridHelper);
  
  // Upgraded Split Particles: Left-Green swaying leaves, Right-Blue vertical streaming code bytes, Center-Orange active sparks
  const pCount = 180;
  const positions = new Float32Array(pCount * 3);
  const pColors = new Float32Array(pCount * 3);
  const pTypes = new Uint8Array(pCount); // 0 = Left (Organic), 1 = Right (Cyber), 2 = Center (Spark)
  const radiuses = new Float32Array(pCount);
  const angles = new Float32Array(pCount * 2); // theta, phi
  const velocities = new Float32Array(pCount * 3); // dx, dy, dz
  
  const particleGeometry = new THREE.BufferGeometry();
  
  for (let i = 0; i < pCount; i++) {
    // Distribute particle types: 70 Left (Organic), 70 Right (Cyber), 40 Center (Spark)
    let type = 0;
    if (i >= 70 && i < 140) type = 1;
    else if (i >= 140) type = 2;
    pTypes[i] = type;
    
    let x = 0, y = 0, z = 0;
    
    if (type === 0) {
      // Left side (Organic forest particles)
      const theta = Math.PI / 2 + Math.random() * Math.PI; // angle range for left half
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 1.8 + Math.random() * 2.2;
      
      x = r * Math.sin(phi) * Math.cos(theta);
      y = r * Math.sin(phi) * Math.sin(theta);
      z = (Math.random() - 0.5) * 2;
      
      radiuses[i] = r;
      angles[i * 2] = theta;
      angles[i * 2 + 1] = phi;
      velocities[i * 3] = 0.002 + Math.random() * 0.004; // sway speed
      
      // Green color range
      pColors[i * 3] = 0.0;
      pColors[i * 3 + 1] = 0.8 + Math.random() * 0.2;
      pColors[i * 3 + 2] = 0.2 + Math.random() * 0.2;
    } else if (type === 1) {
      // Right side (Cyber matrix drops)
      x = 1.0 + Math.random() * 4.0;
      y = (Math.random() - 0.5) * 8.0;
      z = (Math.random() - 0.5) * 2;
      
      velocities[i * 3 + 1] = -0.015 - Math.random() * 0.025; // falling drop velocity
      
      // Blue color range
      pColors[i * 3] = 0.0;
      pColors[i * 3 + 1] = 0.4 + Math.random() * 0.4;
      pColors[i * 3 + 2] = 0.9 + Math.random() * 0.1;
    } else {
      // Center spark vortex
      const theta = Math.random() * Math.PI * 2;
      const r = 0.3 + Math.random() * 0.8;
      x = r * Math.cos(theta);
      y = r * Math.sin(theta);
      z = (Math.random() - 0.5) * 0.5;
      
      radiuses[i] = r;
      angles[i * 2] = theta;
      velocities[i * 3] = 0.04 + Math.random() * 0.06; // vortex rotation speed
      
      // Gold-orange sparks color range
      pColors[i * 3] = 1.0;
      pColors[i * 3 + 1] = 0.6 + Math.random() * 0.3;
      pColors[i * 3 + 2] = 0.0;
    }
    
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }
  
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
  
  // Particle texture canvas
  const dotCanvas = document.createElement('canvas');
  dotCanvas.width = 16;
  dotCanvas.height = 16;
  const ctx = dotCanvas.getContext('2d');
  const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.9)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 16, 16);
  const dotTexture = new THREE.CanvasTexture(dotCanvas);
  
  const particleMaterial = new THREE.PointsMaterial({
    size: 0.14,
    map: dotTexture,
    transparent: true,
    vertexColors: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.95
  });
  
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);
  
  // Constellation Lines (mainly connecting nearby organic particles on left and cyber particles on right)
  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x00aaff,
    transparent: true,
    opacity: 0.09,
    blending: THREE.AdditiveBlending
  });
  const lineGeometry = new THREE.BufferGeometry();
  const maxConnections = 120;
  const linePositions = new Float32Array(maxConnections * 2 * 3);
  lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const connectionLines = new THREE.LineSegments(lineGeometry, lineMaterial);
  scene.add(connectionLines);
  
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;
  
  const heroHands = document.getElementById('heroHands');
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    
    if (heroHands) {
      heroHands.style.setProperty('--mx', mouseX);
      heroHands.style.setProperty('--my', mouseY);
    }
  });
  
  function handleResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }
  window.addEventListener('resize', handleResize);
  
  let isSceneActive = true;
  const sceneObserver = new IntersectionObserver((entries) => {
    isSceneActive = entries[0].isIntersecting;
  }, { threshold: 0 });
  sceneObserver.observe(canvas);
  
  const clock = new THREE.Clock();
  
  function animate() {
    requestAnimationFrame(animate);
    
    if (!isSceneActive) return;
    
    const elapsedTime = clock.getElapsedTime();
    
    // Rotate globes oppositely
    organicGlobe.rotation.y = elapsedTime * 0.04;
    organicGlobe.rotation.x = elapsedTime * 0.015;
    
    cyberGlobe.rotation.y = elapsedTime * -0.03;
    cyberGlobe.rotation.x = elapsedTime * -0.01;
    
    // Rotate orbits
    ringsGroup.rotation.y = elapsedTime * 0.05;
    ringsGroup.rotation.x = elapsedTime * 0.02;
    
    // Pulse core
    const coreScale = 1.0 + Math.sin(elapsedTime * 2.5) * 0.1;
    coreMesh.scale.set(coreScale, coreScale, coreScale);
    
    // Sunbeams sway
    sunbeams.children.forEach((beam, idx) => {
      beam.opacity = 0.03 + Math.sin(elapsedTime + idx) * 0.02;
      beam.rotation.z = -Math.PI / 5 + Math.sin(elapsedTime * 0.4 + idx) * 0.025;
    });
    
    // Scroll/Animate particles
    const positionsAttr = particleGeometry.attributes.position;
    for (let i = 0; i < pCount; i++) {
      const type = pTypes[i];
      
      if (type === 0) {
        // Swaying leaf/organic particles on left side
        angles[i * 2] += velocities[i * 3]; // theta
        const theta = angles[i * 2];
        const phi = angles[i * 2 + 1];
        const r = radiuses[i] + Math.sin(elapsedTime * 1.5 + i) * 0.08;
        
        positionsAttr.array[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positionsAttr.array[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) + Math.cos(elapsedTime * 0.5 + i) * 0.05;
        positionsAttr.array[i * 3 + 2] = r * Math.cos(phi) + Math.sin(elapsedTime * 0.3 + i) * 0.05;
      } else if (type === 1) {
        // Falling matrix code particles on right side
        positionsAttr.array[i * 3 + 1] += velocities[i * 3 + 1]; // fall dy
        
        // Loop back to top of screen if they fall off bottom
        if (positionsAttr.array[i * 3 + 1] < -4) {
          positionsAttr.array[i * 3 + 1] = 4;
          positionsAttr.array[i * 3] = 1.0 + Math.random() * 4.0;
        }
      } else {
        // Center spark vortex
        angles[i * 2] += velocities[i * 3]; // rotate
        const theta = angles[i * 2];
        const r = radiuses[i];
        
        positionsAttr.array[i * 3] = r * Math.cos(theta);
        positionsAttr.array[i * 3 + 1] = r * Math.sin(theta) + Math.sin(elapsedTime * 4 + i) * 0.02;
        positionsAttr.array[i * 3 + 2] = (Math.random() - 0.5) * 0.2;
      }
    }
    positionsAttr.needsUpdate = true;
    
    // Draw connections lines
    let lineIndex = 0;
    const maxDist = 1.15;
    for (let i = 0; i < pCount; i++) {
      if (pTypes[i] === 2) continue; // skip center sparks
      
      const xi = positionsAttr.array[i * 3];
      const yi = positionsAttr.array[i * 3 + 1];
      const zi = positionsAttr.array[i * 3 + 2];
      
      for (let j = i + 1; j < pCount; j++) {
        if (pTypes[j] === 2 || pTypes[i] !== pTypes[j]) continue; // keep connections on same halves
        
        const xj = positionsAttr.array[j * 3];
        const yj = positionsAttr.array[j * 3 + 1];
        const zj = positionsAttr.array[j * 3 + 2];
        
        const dx = xi - xj;
        const dy = yi - yj;
        const dz = zi - zj;
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        
        if (dist < maxDist && lineIndex < maxConnections) {
          linePositions[lineIndex * 6] = xi;
          linePositions[lineIndex * 6 + 1] = yi;
          linePositions[lineIndex * 6 + 2] = zi;
          linePositions[lineIndex * 6 + 3] = xj;
          linePositions[lineIndex * 6 + 4] = yj;
          linePositions[lineIndex * 6 + 5] = zj;
          lineIndex++;
        }
      }
    }
    lineGeometry.attributes.position.needsUpdate = true;
    connectionLines.geometry.setDrawRange(0, lineIndex * 2);
    
    // Target mouse damping
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;
    
    scene.rotation.y = targetX * 0.22;
    scene.rotation.x = -targetY * 0.22;
    
    // Tweak lines color dynamic gradient
    lineMaterial.color.setHex(targetX > 0 ? 0x00aaff : 0x00ff66);
    
    renderer.render(scene, camera);
  }
  
  animate();
}

/* ─── MOBILE DRAWER NAVIGATION ─── */
function initMobileDrawer() {
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  
  if (!menuToggle || !mobileDrawer || !drawerClose || !drawerOverlay) return;
  
  function openDrawer() {
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; // lock body scroll
  }
  
  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = ''; // restore body scroll
  }
  
  menuToggle.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);
  
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ─── SCROLL REVEAL MANAGER ─── */
function initScrollReveal() {
  const revealItems = document.querySelectorAll('.scroll-reveal');
  if (revealItems.length === 0) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealItems.forEach(item => {
    observer.observe(item);
  });
}

/* ─── TIMELINE ROAD PROGRESS TRACK ─── */
function initTimelineProgress() {
  const timelineNodes = document.querySelectorAll('.timeline-node');
  const progressBar = document.getElementById('timelineProgress');
  const section = document.getElementById('timeline');
  
  if (timelineNodes.length === 0 || !progressBar || !section) return;
  
  function trackProgress() {
    const rect = section.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Percentage logic of section through view
    const sectionStart = rect.top - windowHeight / 2;
    const sectionLength = rect.height;
    
    let percent = 0;
    if (sectionStart < 0) {
      percent = Math.abs(sectionStart) / sectionLength * 100;
      percent = Math.min(Math.max(percent, 0), 100);
    }
    
    progressBar.style.height = `${percent}%`;
    
    // Check nodes intersection manually for activation state
    timelineNodes.forEach(node => {
      const nodeRect = node.getBoundingClientRect();
      const nodeTriggerPoint = windowHeight * 0.7; // triggers slightly below center
      
      if (nodeRect.top < nodeTriggerPoint) {
        node.classList.add('active-node');
      } else {
        node.classList.remove('active-node');
      }
    });
  }
  
  window.addEventListener('scroll', trackProgress);
  trackProgress(); // initial check
}

/* ─── FAQ ACCORDIONS ─── */
function initAccordions() {
  const faqItems = document.querySelectorAll('.faq-item');
  const showMoreBtn = document.getElementById('showMoreFaqBtn');
  
  if (faqItems.length === 0) return;
  
  // Handle Accordion Toggles
  faqItems.forEach(item => {
    const button = item.querySelector('.faq-question-btn');
    const panel = item.querySelector('.faq-answer-panel');
    const indicator = item.querySelector('.faq-icon-indicator');
    
    if (!button || !panel || !indicator) return;
    
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      
      // Close other active accordions to keep layout clean
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          const otherButton = otherItem.querySelector('.faq-question-btn');
          const otherPanel = otherItem.querySelector('.faq-answer-panel');
          const otherIndicator = otherItem.querySelector('.faq-icon-indicator');
          
          otherItem.classList.remove('active');
          otherButton.setAttribute('aria-expanded', 'false');
          otherPanel.style.maxHeight = null;
          otherIndicator.textContent = '+';
        }
      });
      
      // Toggle self
      if (isExpanded) {
        item.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
        indicator.textContent = '+';
      } else {
        item.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
        indicator.textContent = '−';
      }
    });
  });
  
  // Handle Show More / Show Less FAQs
  if (showMoreBtn) {
    const hiddenFaqs = document.querySelectorAll('.hidden-faq');
    let isExpanded = false;
    
    showMoreBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      
      hiddenFaqs.forEach(faq => {
        faq.style.display = isExpanded ? 'block' : 'none';
      });
      
      showMoreBtn.textContent = isExpanded ? 'Show Less' : 'Show More';
      
      // Trigger scroll reveal update for newly shown FAQs
      if (isExpanded) {
        hiddenFaqs.forEach(faq => {
          faq.classList.add('revealed'); // instantly reveal expanded elements
        });
      }
    });
  }
}

/* ─── OPTIMIZED IMAGE HANDLING & FALLBACKS ─── */
function initImageHelpers() {
  document.querySelectorAll('img').forEach(img => {
    // Force modern async loading features if missing
    if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
    if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
    
    // Logo fallback handling
    if (img.id === 'headerLogo') {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        const fallback = img.nextElementSibling;
        if (fallback && fallback.classList.contains('brand-logo-fallback')) {
          fallback.style.display = 'block';
        }
      });
    }
  });
}

/* ─── MOUSE GLITTER PARTICLES ─── */
function initMouseGlitter() {
  let lastX = 0;
  let lastY = 0;
  const threshold = 6; // decreased threshold for much denser glitter trail
  
  if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  
  window.addEventListener('mousemove', (e) => {
    const distance = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    if (distance > threshold) {
      createSparkle(e.clientX, e.clientY);
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });
  
  function createSparkle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'glitter-particle';
    
    // Set random offset coordinates for scatter drift
    const driftX = (Math.random() - 0.5) * 60; 
    const driftY = (Math.random() - 0.5) * 60; 
    particle.style.setProperty('--dx', `${driftX}px`);
    particle.style.setProperty('--dy', `${driftY}px`);
    
    // Set initial layout position
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    
    // Set random scale size (0.35 to 1.2)
    const scale = 0.35 + Math.random() * 0.85;
    particle.style.transform = `translate3d(-50%, -50%, 0) scale(${scale})`;
    
    // Randomize duration slightly for shimmering rate variation
    const duration = 0.5 + Math.random() * 0.4;
    particle.style.animationDuration = `${duration}s`;
    
    // Color distribution: White (30%), Emerald Green (30%), Cyber Green (40%)
    const rand = Math.random();
    if (rand < 0.3) {
      // Shimmering White Spark
      particle.style.background = '#ffffff';
      particle.style.boxShadow = '0 0 8px #ffffff, 0 0 16px rgba(0, 255, 102, 0.4)';
    } else if (rand < 0.6) {
      // Emerald Green Spark
      particle.style.background = 'var(--emerald)';
      particle.style.boxShadow = '0 0 6px var(--emerald), 0 0 12px var(--emerald)';
    } else {
      // Electric Cyber Green Spark (uses style.css default)
    }
    
    document.body.appendChild(particle);
    
    // Clear DOM node after animation finishes
    particle.addEventListener('animationend', () => {
      particle.remove();
    });
  }
}

/* ─── SCROLL HANDS ROTATION PARALLAX ─── */
function initScrollHands() {
  const heroHands = document.getElementById('heroHands');
  if (!heroHands) return;
  
  function handleScroll() {
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;
    
    // Calculate scroll percentage over the first viewport height
    const ratio = Math.min(scrollTop / windowHeight, 1.2);
    
    // Rotate the hands together: 0 to 120 degrees
    const rotation = ratio * 120;
    
    // Scale the hands down slightly as they fade out: 1.0 down to 0.6
    const scale = 1 - ratio * 0.4;
    
    // Translate the hands down slower than scroll for 3D parallax scrolling
    const translateY = scrollTop * 0.35;
    
    heroHands.style.setProperty('--scroll-rot', `${rotation}deg`);
    heroHands.style.setProperty('--scroll-scale', scale);
    heroHands.style.setProperty('--scroll-y', `${translateY}px`);
  }
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // execute once on load to establish base offsets
}



/* ─── WEB AUDIO SYNTHESIZER FEED & BACKING MUSIC ─── */
const synthAudio = {
  ctx: null,
  analyser: null,
  mainGain: null,
  enabled: false,
  sequencerInterval: null,
  activeNodes: [],
  
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      
      // Setup Analyser Node
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      
      // Setup Main Gain Node
      this.mainGain = this.ctx.createGain();
      this.mainGain.gain.value = 0.3; // volume defaults to 30%
      
      // Route nodes: Osc -> Analyser -> MainGain -> Destination
      this.analyser.connect(this.mainGain);
      this.mainGain.connect(this.ctx.destination);
    }
  },
  
  playBeep(freq, type, duration) {
    if (!this.enabled || !this.ctx) return;
    
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    
    gainNode.gain.setValueAtTime(0.03, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, this.ctx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(this.analyser); // route through visualizer
    
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  },
  
  playClick() {
    this.playBeep(800, 'triangle', 0.08);
  },
  
  playHover() {
    this.playBeep(1000, 'sine', 0.04);
  },
  
  playSuccess() {
    this.playBeep(520, 'sine', 0.08);
    setTimeout(() => this.playBeep(780, 'sine', 0.12), 60);
  },

  startMusic() {
    this.init();
    if (this.sequencerInterval) return;
    
    const chords = [
      [110.00, 130.81, 164.81, 220.00], // Am (A2, C3, E3, A3)
      [87.31, 130.81, 174.61, 261.63],  // Fmaj (F2, C3, F3, C4)
      [130.81, 164.81, 196.00, 329.63], // Cmaj (C3, E3, G3, E4)
      [98.00, 146.83, 196.00, 293.66]   // Gmaj (G2, D3, G3, D4)
    ];
    
    let chordIndex = 0;
    let step = 0;
    
    const playStep = () => {
      if (!this.enabled || !this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      
      const chord = chords[chordIndex];
      
      // 1. Play deep sub-bass drone on step 0
      if (step === 0) {
        const bassFreq = chord[0];
        
        // Play detuned dual oscillators for rich pad thickness
        for (let i = 0; i < 2; i++) {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          
          osc.type = i === 0 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(bassFreq + (i * 0.3 - 0.15), this.ctx.currentTime);
          
          // LFO filter sweep simulation (lowpass sweep)
          const filter = this.ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(120, this.ctx.currentTime);
          filter.frequency.exponentialRampToValueAtTime(350, this.ctx.currentTime + 2.0);
          filter.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 3.8);
          
          gain.gain.setValueAtTime(0.018, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 3.8);
          
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.analyser);
          
          osc.start();
          osc.stop(this.ctx.currentTime + 4.0);
          this.activeNodes.push(osc);
        }
      }
      
      // 2. Cyber rhythmic beats (kick on 0, 4; hi-hat on odd steps)
      if (step === 0 || step === 4) {
        // Kick synth sweep
        const oscKick = this.ctx.createOscillator();
        const gainKick = this.ctx.createGain();
        oscKick.type = 'sine';
        oscKick.frequency.setValueAtTime(140, this.ctx.currentTime);
        oscKick.frequency.exponentialRampToValueAtTime(0.1, this.ctx.currentTime + 0.16);
        
        gainKick.gain.setValueAtTime(0.07, this.ctx.currentTime);
        gainKick.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.18);
        
        oscKick.connect(gainKick);
        gainKick.connect(this.analyser);
        
        oscKick.start();
        oscKick.stop(this.ctx.currentTime + 0.2);
        this.activeNodes.push(oscKick);
      }
      
      if (step % 2 !== 0) {
        // Rhythmic cyber click hi-hat
        const oscClick = this.ctx.createOscillator();
        const gainClick = this.ctx.createGain();
        oscClick.type = 'triangle';
        oscClick.frequency.setValueAtTime(8000, this.ctx.currentTime);
        oscClick.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.025);
        
        gainClick.gain.setValueAtTime(0.004, this.ctx.currentTime);
        gainClick.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.025);
        
        oscClick.connect(gainClick);
        gainClick.connect(this.analyser);
        
        oscClick.start();
        oscClick.stop(this.ctx.currentTime + 0.03);
        this.activeNodes.push(oscClick);
      }
      
      // 3. Cinematic arpeggiator melody note
      const notes = [2, 3, 1, 2, 3, 0, 2, 1]; // note index order
      const noteFreq = chord[notes[step]] * 2.0; // scale octave
      
      const oscArp = this.ctx.createOscillator();
      const gainArp = this.ctx.createGain();
      
      // Alternating waveforms for texture
      oscArp.type = step % 4 === 0 ? 'triangle' : 'sine';
      oscArp.frequency.setValueAtTime(noteFreq, this.ctx.currentTime);
      
      // Add visualizer space echo filter
      const echoDelay = this.ctx.createDelay();
      echoDelay.delayTime.setValueAtTime(0.35, this.ctx.currentTime);
      const echoGain = this.ctx.createGain();
      echoGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      
      echoDelay.connect(echoGain);
      echoGain.connect(echoDelay); // feedback
      echoDelay.connect(this.analyser);
      
      gainArp.gain.setValueAtTime(0.015, this.ctx.currentTime);
      gainArp.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.85);
      
      oscArp.connect(gainArp);
      gainArp.connect(this.analyser);
      gainArp.connect(echoDelay); // send to echo delay
      
      oscArp.start();
      oscArp.stop(this.ctx.currentTime + 0.95);
      this.activeNodes.push(oscArp);
      
      step++;
      if (step >= 8) {
        step = 0;
        chordIndex = (chordIndex + 1) % chords.length;
      }
    };
    
    this.sequencerInterval = setInterval(playStep, 450); // faster 450ms tempo
    playStep();
  },
  
  stopMusic() {
    if (this.sequencerInterval) {
      clearInterval(this.sequencerInterval);
      this.sequencerInterval = null;
    }
    this.activeNodes.forEach(node => {
      try { node.stop(); } catch(e) {}
    });
    this.activeNodes = [];
  }
};

let visualizerAnimFrame = null;
function startVisualizer() {
  const canvas = document.getElementById('visualizerCanvas');
  if (!canvas) return;
  
  // Set explicit width/height matching physical box size
  canvas.width = canvas.offsetWidth || 234;
  canvas.height = canvas.offsetHeight || 30;
  
  const ctx = canvas.getContext('2d');
  const analyser = synthAudio.analyser;
  if (!analyser) return;
  
  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  
  function draw() {
    visualizerAnimFrame = requestAnimationFrame(draw);
    analyser.getByteFrequencyData(dataArray);
    
    ctx.fillStyle = 'rgba(5, 8, 6, 0.2)'; // trail backdrop
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    const barWidth = (canvas.width / bufferLength) * 1.5;
    let x = 0;
    
    for (let i = 0; i < bufferLength; i++) {
      const barHeight = (dataArray[i] / 255) * canvas.height * 0.9;
      
      // Theme split gradient: green on left, blue on right
      const r = 0;
      const g = Math.floor(255 - (i / bufferLength) * 120);
      const b = Math.floor((i / bufferLength) * 255);
      
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, canvas.height - barHeight, barWidth - 1.5, barHeight);
      x += barWidth;
    }
  }
  
  draw();
}

function stopVisualizer() {
  if (visualizerAnimFrame) {
    cancelAnimationFrame(visualizerAnimFrame);
    visualizerAnimFrame = null;
  }
  const canvas = document.getElementById('visualizerCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function initAudioFeed() {
  const toggleBtn = document.getElementById('audioToggle');
  const toggleIcon = document.getElementById('audioIcon');
  const playBtn = document.getElementById('playerPlayBtn');
  const volumeSlider = document.getElementById('playerVolume');
  const volumeIcon = document.getElementById('playerVolumeIcon');
  const statusLight = document.getElementById('playerStatusLight');
  
  if (!toggleBtn || !playBtn || !volumeSlider || !statusLight) return;
  
  function updateUIState(isPlaying) {
    if (isPlaying) {
      toggleBtn.classList.add('active');
      if (toggleIcon) toggleIcon.textContent = '🔊';
      playBtn.textContent = '⏸';
      playBtn.classList.add('playing');
      statusLight.classList.add('active');
      startVisualizer();
    } else {
      toggleBtn.classList.remove('active');
      if (toggleIcon) toggleIcon.textContent = '🔈';
      playBtn.textContent = '▶';
      playBtn.classList.remove('playing');
      statusLight.classList.remove('active');
      stopVisualizer();
    }
  }
  
  function toggleAudio() {
    synthAudio.init();
    synthAudio.enabled = !synthAudio.enabled;
    
    updateUIState(synthAudio.enabled);
    
    if (synthAudio.enabled) {
      synthAudio.playSuccess();
      synthAudio.startMusic();
    } else {
      synthAudio.stopMusic();
    }
  }
  
  toggleBtn.addEventListener('click', toggleAudio);
  playBtn.addEventListener('click', toggleAudio);
  
  // Set default volume level
  synthAudio.init();
  if (synthAudio.mainGain) {
    synthAudio.mainGain.gain.value = volumeSlider.value / 100;
  }
  
  volumeSlider.addEventListener('input', () => {
    synthAudio.init();
    const vol = volumeSlider.value / 100;
    if (synthAudio.mainGain) {
      synthAudio.mainGain.gain.value = vol;
    }
    
    // Update speaker icon based on volume level
    if (volumeIcon) {
      if (vol === 0) volumeIcon.textContent = '🔇';
      else if (vol < 0.4) volumeIcon.textContent = '🔈';
      else volumeIcon.textContent = '🔊';
    }
  });
  
  // Attach sound triggers on hover/click to interactive nodes
  const hoverNodes = document.querySelectorAll('a, button, .faq-question-btn, .perk-card, .sponsor-card-wrapper');
  hoverNodes.forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (synthAudio.enabled) synthAudio.playHover();
    });
    el.addEventListener('click', () => {
      if (synthAudio.enabled) synthAudio.playClick();
    });
  });
}

/* ─── VANILLA 3D CARD TILT ─── */
function init3DTilt() {
  const cards = document.querySelectorAll('.team-member-card, .about-card, .rules-card, .perk-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const px = (x / rect.width) * 2 - 1; // map from -1 to 1
      const py = (y / rect.height) * 2 - 1; // map from -1 to 1
      
      // Rotate on coordinate axes
      card.style.transform = `perspective(800px) rotateY(${px * 8}deg) rotateX(${py * -8}deg) translateY(-4px)`;
      card.style.boxShadow = `0 15px 30px rgba(0, 255, 102, 0.1)`;
    });
    
    card.style.transition = 'transform 0.15s ease-out, box-shadow 0.15s ease-out';
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });
}

/* ─── CYBER HUD TERMINAL DIALOG ─── */
function initTerminal() {
  const terminal = document.getElementById('cyberTerminal');
  const toggleBtn = document.getElementById('terminalToggle');
  const terminalBody = document.getElementById('terminalBody');
  const input = document.getElementById('terminalInput');
  const output = document.getElementById('terminalOutput');
  
  if (!terminal || !toggleBtn || !terminalBody || !input || !output) return;
  
  toggleBtn.addEventListener('click', () => {
    terminal.classList.toggle('minimized');
    if (terminal.classList.contains('minimized')) {
      toggleBtn.textContent = '+';
      terminal.setAttribute('aria-hidden', 'true');
    } else {
      toggleBtn.textContent = '−';
      terminal.setAttribute('aria-hidden', 'false');
      input.focus();
    }
  });
  
  // Expand when clicking header
  terminal.querySelector('.terminal-header').addEventListener('click', (e) => {
    if (e.target !== toggleBtn) {
      if (terminal.classList.contains('minimized')) {
        terminal.classList.remove('minimized');
        toggleBtn.textContent = '−';
        terminal.setAttribute('aria-hidden', 'false');
        input.focus();
      }
    }
  });
  
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = input.value.trim().toLowerCase();
      input.value = '';
      executeCommand(command);
    }
  });
  
  function printLine(text, className = '') {
    const div = document.createElement('div');
    div.innerHTML = text;
    if (className) div.className = className;
    output.appendChild(div);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }
  
  function executeCommand(cmd) {
    printLine(`> ${cmd}`, 'user-command');
    if (!cmd) return;
    
    // Play synth beep if audio feed is open
    if (synthAudio.enabled) {
      synthAudio.playClick();
    }
    
    switch (cmd) {
      case 'help':
        printLine('SYSTEM DIAGNOSTICS HELP:');
        printLine(' - <span class="green-glow-text">about</span> : mission details');
        printLine(' - <span class="green-glow-text">prizes</span> : reward statistics');
        printLine(' - <span class="green-glow-text">timeline</span> : milestones');
        printLine(' - <span class="green-glow-text">ping</span> : latency diagnostic');
        printLine(' - <span class="green-glow-text">clear</span> : purge logs');
        break;
      case 'about':
        printLine('Mission profile loaded. Redirecting to core values...');
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
        break;
      case 'prizes':
        printLine('Cash pool: INR 50,000.');
        printLine('Sustainable hardware/software focus.');
        if (synthAudio.enabled) {
          synthAudio.playSuccess();
        }
        break;
      case 'timeline':
        printLine('Sequence checkpoints loaded. Aligning timeline...');
        document.getElementById('timeline').scrollIntoView({ behavior: 'smooth' });
        break;
      case 'ping':
        printLine(`Echo trace: ${Math.floor(Math.random() * 15) + 12}ms. Neural link optimal.`);
        break;
      case 'clear':
        output.innerHTML = '';
        break;
      default:
        printLine(`Command not found: "${cmd}". Type <span class="green-glow-text">help</span> to begin.`, 'error-text');
    }
  }
}
