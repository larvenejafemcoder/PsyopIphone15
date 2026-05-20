(function () {
  'use strict';

  class CyberSystem {
    constructor() {
      this.startTime = Date.now();
      this.nodeId = 'NODE_01';
      this.currentSection = 'home';
      this.konamiBuffer = [];
      this.konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
      this.anomalyInterval = null;
      this.glitchInterval = null;
      this.uptimeInterval = null;

      this.init();
    }

    init() {
      this.initThreeScene();
      this.initCursor();
      this.initNavigation();
      this.initTypewriter();
      this.initTerminal();
      this.initGlitchSystem();
      this.initAnomalySystem();
      this.initStatsSimulation();
      this.initAccessLogs();
      this.initFileDecryption();
      this.initKonamiCode();
      this.initForm();
      this.initClock();
      this.initScrollIndicator();
      this.initParticles();
      this.showStartupNotification();
      this.initCursorTrail();
    }

    initThreeScene() {
      const canvas = document.getElementById('cyber-scene');
      if (!canvas) return;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x05010a, 0.035);

      const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.set(0, 4, 12);
      camera.lookAt(0, 0, 0);

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x05010a, 0);

      const gridHelper = new THREE.GridHelper(40, 40, 0xb300ff, 0x7a00ff);
      gridHelper.position.y = -2;
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = 0.3;
      scene.add(gridHelper);

      const gridSub = new THREE.GridHelper(40, 160, 0xb300ff, 0x7a00ff);
      gridSub.position.y = -2;
      gridSub.material.transparent = true;
      gridSub.material.opacity = 0.08;
      scene.add(gridSub);

      const particlesGeo = new THREE.BufferGeometry();
      const particleCount = 1500;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);

      const color1 = new THREE.Color(0xb300ff);
      const color2 = new THREE.Color(0xff003c);
      const color3 = new THREE.Color(0x7a00ff);

      for (let i = 0; i < particleCount; i++) {
        const radius = 8 + Math.random() * 12;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
        positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

        const c = Math.random() < 0.5 ? color1 : Math.random() < 0.5 ? color2 : color3;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;

        sizes[i] = 0.02 + Math.random() * 0.08;
      }

      particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      particlesGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

      const particleMat = new THREE.PointsMaterial({
        size: 0.12,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });

      const particles = new THREE.Points(particlesGeo, particleMat);
      scene.add(particles);

      const dataPackets = new THREE.BufferGeometry();
      const packetCount = 80;
      const pPositions = new Float32Array(packetCount * 3);
      const pSpeeds = [];

      for (let i = 0; i < packetCount; i++) {
        pPositions[i * 3] = (Math.random() - 0.5) * 30;
        pPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        pPositions[i * 3 + 2] = (Math.random() - 0.5) * 30;
        pSpeeds.push(0.005 + Math.random() * 0.02);
      }

      dataPackets.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));

      const packetMat = new THREE.PointsMaterial({
        size: 0.2,
        color: 0xff003c,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });

      const packets = new THREE.Points(dataPackets, packetMat);
      scene.add(packets);

      this.scene = scene;
      this.camera = camera;
      this.renderer = renderer;
      this.particles = particles;
      this.packets = packets;
      this.packetSpeeds = pSpeeds;
      this.particleGeo = particlesGeo;
      this.gridHelper = gridHelper;

      let mouseX = 0;
      let mouseY = 0;

      document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      });

      const animate = () => {
        requestAnimationFrame(animate);

        const time = Date.now() * 0.0005;

        camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
        camera.position.z += (mouseY * 1.5 + 10 - camera.position.z) * 0.02;
        camera.lookAt(0, 0, 0);

        particles.rotation.y += 0.0005;
        particles.rotation.x += 0.0002;

        const pos = packets.geometry.attributes.position.array;
        for (let i = 0; i < packetCount; i++) {
          pos[i * 3 + 1] -= pSpeeds[i];
          if (pos[i * 3 + 1] < -5) {
            pos[i * 3 + 1] = 5;
            pos[i * 3] = (Math.random() - 0.5) * 30;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
          }
        }
        packets.geometry.attributes.position.needsUpdate = true;
        packets.rotation.y += 0.001;

        gridHelper.position.z = Math.sin(time * 0.2) * 0.5;

        renderer.render(scene, camera);
      };

      animate();

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });
    }

    initCursor() {
      if ('ontouchstart' in window) return;

      const cursor = document.getElementById('cyberCursor');
      const glow = document.getElementById('cursorGlow');
      if (!cursor || !glow) return;

      let cx = window.innerWidth / 2;
      let cy = window.innerHeight / 2;

      document.addEventListener('mousemove', (e) => {
        cx = e.clientX;
        cy = e.clientY;
        cursor.style.transform = `translate(${cx - 8}px, ${cy - 8}px)`;
        glow.style.transform = `translate(${cx}px, ${cy}px)`;
      });

      document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        glow.style.opacity = '0';
      });

      document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        glow.style.opacity = '1';
      });

      document.addEventListener('mousedown', () => {
        cursor.classList.add('click');
        setTimeout(() => cursor.classList.remove('click'), 150);
      });

      document.querySelectorAll('a, button, input, textarea, .archive-file, .module-card, .filter-btn, .file-decrypt, .nav-link').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
      });
    }

    initCursorTrail() {
      if ('ontouchstart' in window) return;
      const trail = [];
      for (let i = 0; i < 8; i++) {
        const dot = document.createElement('div');
        dot.style.cssText = `
          position: fixed;
          pointer-events: none;
          z-index: 9997;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: rgba(255, 0, 60, ${0.3 - i * 0.03});
          mix-blend-mode: screen;
          transition: all 0.1s ease;
        `;
        document.body.appendChild(dot);
        trail.push(dot);
      }

      const positions = trail.map(() => ({ x: 0, y: 0 }));
      let ti = 0;

      document.addEventListener('mousemove', (e) => {
        positions[ti] = { x: e.clientX, y: e.clientY };
        ti = (ti + 1) % positions.length;

        trail.forEach((dot, i) => {
          const idx = (ti - 1 - i + positions.length) % positions.length;
          dot.style.transform = `translate(${positions[idx].x - 2}px, ${positions[idx].y - 2}px)`;
          dot.style.opacity = String(1 - i / trail.length);
        });
      });
    }

    initNavigation() {
      const links = document.querySelectorAll('.nav-link');
      const sections = document.querySelectorAll('.cyber-section');
      const toggle = document.getElementById('navToggle');
      const navLinks = document.getElementById('navLinks');

      if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
          navLinks.classList.toggle('active');
        });
      }

      const switchSection = (targetId) => {
        const target = targetId.replace('#', '');
        links.forEach(l => l.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        const activeLink = document.querySelector(`.nav-link[href="${targetId}"]`);
        const activeSection = document.getElementById(target);

        if (activeLink) activeLink.classList.add('active');
        if (activeSection) {
          activeSection.classList.add('active');
          document.title = `SYSTEM NODE | ${target.toUpperCase()} :: ACTIVE`;
        }

        this.currentSection = target;

        if (navLinks) navLinks.classList.remove('active');
      };

      links.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const href = link.getAttribute('href');
          switchSection(href);
          this.addNotification(`NODE_${href.replace('#', '').toUpperCase()} :: ACCESS GRANTED`);
          this.addLogEntry(`NODE TRANSITION — ${href.replace('#', '').toUpperCase()}`);
        });
      });

      const brand = document.querySelector('.nav-brand');
      if (brand) {
        brand.addEventListener('click', () => {
          switchSection('#home');
        });
      }
    }

    initTypewriter() {
      const el = document.getElementById('typewriterText');
      if (!el) return;

      const words = [
        'FORGED IN TITANIUM',
        'A17 PRO CHIP',
        '48MP OPTICAL SYSTEM',
        '5x OPTICAL ZOOM',
        'PRO MOTION DISPLAY',
        'NEVER BLUE'
      ];

      let wordIndex = 0;
      let charIndex = 0;
      let isDeleting = false;

      const type = () => {
        const currentWord = words[wordIndex];

        if (isDeleting) {
          el.textContent = currentWord.substring(0, charIndex - 1);
          charIndex--;
        } else {
          el.textContent = currentWord.substring(0, charIndex + 1);
          charIndex++;
        }

        if (!isDeleting && charIndex === currentWord.length) {
          isDeleting = true;
          setTimeout(type, 2500);
          return;
        }

        if (isDeleting && charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(type, 500);
          return;
        }

        setTimeout(type, isDeleting ? 40 : 80);
      };

      setTimeout(type, 1500);
    }

    initTerminal() {
      const input = document.getElementById('commsInput');
      const output = document.getElementById('commsOutput');
      if (!input || !output) return;

      const addLine = (text, cls = '') => {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        if (cls) line.classList.add(cls);
        line.textContent = `> ${text}`;
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
      };

      const commands = {
        help: () => {
          addLine('AVAILABLE COMMANDS:');
          addLine('help     — DISPLAY THIS MESSAGE');
          addLine('status   — SHOW SYSTEM STATUS');
          addLine('scan     — PERFORM NETWORK SCAN');
          addLine('connect [node] — CONNECT TO NODE');
          addLine('decrypt  — INITIATE DECRYPTION SEQUENCE');
          addLine('clear    — CLEAR TERMINAL');
          addLine('matrix   — ACTIVATE MATRIX MODE');
        },
        status: () => {
          addLine(`NODE: ${this.nodeId}`);
          addLine(`UPTIME: ${this.getUptime()}`);
          addLine(`THREADS: 12 ACTIVE`);
          addLine(`MEMORY: ${Math.floor(Math.random() * 20 + 70)}% UTILIZED`);
          addLine(`NETWORK: SECURE`);
        },
        scan: () => {
          addLine('INITIATING NETWORK SCAN...');
          let count = 0;
          const scanInt = setInterval(() => {
            count++;
            const ip = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
            const status = Math.random() > 0.3 ? 'SECURE' : 'FIREWALLED';
            addLine(`NODE ${ip} — ${status}`);
            if (count >= 5) {
              clearInterval(scanInt);
              addLine('SCAN COMPLETE — 5 NODES FOUND');
            }
          }, 400);
        },
        connect: (args) => {
          const node = args[0] || 'UNKNOWN';
          addLine(`ATTEMPTING CONNECTION TO NODE_${node.toUpperCase()}...`);
          setTimeout(() => {
            if (Math.random() > 0.3) {
              addLine(`CONNECTION ESTABLISHED — NODE_${node.toUpperCase()}`);
            } else {
              addLine(`ACCESS DENIED — INSUFFICIENT CLEARANCE`);
            }
          }, 800);
        },
        decrypt: () => {
          addLine('INITIATING DECRYPTION PROTOCOL...');
          let pct = 0;
          const dInt = setInterval(() => {
            pct += Math.floor(Math.random() * 15) + 5;
            if (pct >= 100) {
              pct = 100;
              clearInterval(dInt);
              addLine('DECRYPTION COMPLETE — DATA UNLOCKED');
            } else {
              addLine(`DECRYPTING... ${pct}%`);
            }
          }, 300);
        },
        clear: () => {
          output.innerHTML = '';
          addLine('TERMINAL CLEARED');
        },
        matrix: () => {
          addLine('ACTIVATING MATRIX OVERLAY...');
          document.body.classList.add('glitch-active');
          setTimeout(() => {
            document.body.classList.remove('glitch-active');
            addLine('MATRIX MODE DEACTIVATED');
          }, 3000);
        },
        sudo: () => {
          addLine('ACCESS DENIED — INCIDENT LOGGED');
          addLine('YOUR ATTEMPT HAS BEEN RECORDED');
        },
      };

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const cmd = input.value.trim().toLowerCase();
          input.value = '';

          if (cmd) {
            addLine(`AGENT_7F3A_92B@NODE:~$ ${cmd}`, '');
            const parts = cmd.split(' ');
            const base = parts[0];
            const args = parts.slice(1);

            if (commands[base]) {
              commands[base](args);
            } else {
              addLine(`COMMAND NOT RECOGNIZED: "${base}"`);
              addLine('TYPE "help" FOR AVAILABLE COMMANDS');
            }
          }
        }
      });

      this.addLogEntry('TERMINAL INITIALIZED');
    }

    initGlitchSystem() {
      const glitchTypes = ['glitch-active', 'glitch-chromatic'];
      const targets = [
        '.cyber-h1', '.cyber-h2', '.data-card', '.module-name',
        '.file-name', '.count-number', '.nav-brand'
      ];

      const triggerGlitch = () => {
        const type = glitchTypes[Math.floor(Math.random() * glitchTypes.length)];
        const target = targets[Math.floor(Math.random() * targets.length)];
        const el = document.querySelector(target);
        if (el) {
          el.classList.add(type);
          setTimeout(() => el.classList.remove(type), 150 + Math.random() * 200);
        }
      };

      this.glitchInterval = setInterval(triggerGlitch, 6000 + Math.random() * 8000);
    }

    initAnomalySystem() {
      const anomalies = [
        () => {
          const els = document.querySelectorAll('.stat-value');
          if (els.length) {
            const el = els[Math.floor(Math.random() * els.length)];
            const orig = el.textContent;
            el.textContent = 'ERR';
            el.style.color = '#ff2b00';
            setTimeout(() => { el.textContent = orig; el.style.color = ''; }, 300);
          }
        },
        () => {
          const bar = document.querySelector('.stream-bar');
          if (bar) {
            bar.style.background = '#ff2b00';
            setTimeout(() => bar.style.background = '', 200);
          }
        },
        () => {
          const badge = document.querySelector('.terminal-badge.ip-display');
          if (badge) {
            badge.textContent = 'IP: 0.0.0.0';
            badge.style.color = '#ff2b00';
            setTimeout(() => {
              badge.textContent = 'IP: 203.0.113.0';
              badge.style.color = '';
            }, 400);
          }
        }
      ];

      this.anomalyInterval = setInterval(() => {
        const anomaly = anomalies[Math.floor(Math.random() * anomalies.length)];
        anomaly();
      }, 20000 + Math.random() * 15000);
    }

    initStatsSimulation() {
      const cpuEl = document.getElementById('cpuStat');
      const memEl = document.getElementById('memStat');
      const netEl = document.getElementById('netStat');
      const connEl = document.getElementById('connectionCount');

      const updateStats = () => {
        const cpu = Math.floor(Math.random() * 40 + 20);
        const mem = Math.floor(Math.random() * 20 + 60);
        const net = Math.floor(Math.random() * 30 + 10);
        const conn = Math.floor(Math.random() * 50 + 30);

        if (cpuEl) {
          cpuEl.textContent = cpu + '%';
          cpuEl.parentElement.querySelector('.stat-fill').style.width = cpu + '%';
        }
        if (memEl) {
          memEl.textContent = mem + '%';
          memEl.parentElement.querySelector('.stat-fill').style.width = mem + '%';
        }
        if (netEl) {
          netEl.textContent = net + '%';
          netEl.parentElement.querySelector('.stat-fill').style.width = net + '%';
        }
        if (connEl) connEl.textContent = String(conn).padStart(3, '0');
      };

      updateStats();
      setInterval(updateStats, 3000);
    }

    initAccessLogs() {
      const logContainer = document.getElementById('accessLogs');
      const logCount = document.getElementById('logCount');
      if (!logContainer) return;

      const ips = [
        '192.168.1.42', '10.0.0.15', '172.16.0.8',
        '203.0.113.45', '198.51.100.22', '192.0.2.77'
      ];
      const actions = [
        'SECURE CONNECTION ESTABLISHED',
        'DATA PACKET RECEIVED',
        'ENCRYPTION HANDSHAKE',
        'NODE PING RESPONSE',
        'AUTHENTICATION SUCCESS',
        'ACCESS LOG UPDATED'
      ];
      let eventCount = 12;

      const addLog = (custom) => {
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        const time = new Date().toTimeString().split(' ')[0];
        const action = custom || actions[Math.floor(Math.random() * actions.length)];
        const ip = ips[Math.floor(Math.random() * ips.length)];
        entry.innerHTML = `[<span class="log-time">${time}</span>] ${action} — ${ip}`;
        logContainer.insertBefore(entry, logContainer.firstChild);
        eventCount++;

        if (logContainer.children.length > 50) {
          logContainer.removeChild(logContainer.lastChild);
        }
        if (logCount) logCount.textContent = `${eventCount} EVENTS`;
      };

      setInterval(addLog, 8000);
    }

    initFileDecryption() {
      const decryptBtns = document.querySelectorAll('.file-decrypt');
      const modal = document.getElementById('fileModal');
      const closeBtn = document.getElementById('modalClose');
      const bar = document.getElementById('decryptBar');
      const percent = document.getElementById('decryptPercent');
      const content = document.getElementById('decryptContent');
      if (!modal) return;

      const fileData = {
        titanium: {
          name: 'TITANIUM_SPEC.dat',
          content: `CLASSIFICATION: CONFIDENTIAL
FILENAME: TITANIUM_SPEC.dat
SIZE: 2.4 MB
ENC: AES-256-GCM

--- BEGIN DATA ---
MATERIAL: TITANIUM GRADE 5 (Ti-6Al-4V)
STRENGTH: 1,200 MPa
WEIGHT: 187g (FRAME)
APPLICATION: AEROSPACE GRADE ALLOY
USED IN: IPHONE 15 PRO CHASSIS
NOTE: SAME ALLOY USED IN MARS ROVERS
--- END DATA ---`
        },
        a17: {
          name: 'A17_CHIP_ARCH.dat',
          content: `CLASSIFICATION: TOP SECRET
FILENAME: A17_CHIP_ARCH.dat
SIZE: 3.8 MB
ENC: AES-256-GCM

--- BEGIN DATA ---
ARCHITECTURE: ARMv9-A
PROCESS: 3nm (N3B)
TRANSISTORS: 19 BILLION
CPU: 6-CORE (2P+4E)
GPU: 6-CORE (NEW ARCH)
NPU: 16-CORE NEURAL ENGINE
KEY FEATURE: HARDWARE-ACCELERATED RAY TRACING
--- END DATA ---`
        },
        camera: {
          name: 'CAMERA_SYS_SPEC.dat',
          content: `CLASSIFICATION: CONFIDENTIAL
FILENAME: CAMERA_SYS_SPEC.dat
SIZE: 1.9 MB
ENC: AES-256-GCM

--- BEGIN DATA ---
MAIN: 48MP, f/1.78, 24mm
TELEPHOTO: 12MP, f/2.8, 120mm (5x OPTICAL)
ULTRAWIDE: 12MP, f/2.2, 13mm
SENSOR: QUAD-PIXEL, 2.44μm
LiDAR: YES (DEPTH MAPPING)
OPTICAL ZOOM: 5x (MAX 25x DIGITAL)
--- END DATA ---`
        },
        battery: {
          name: 'BATTERY_OPT.dat',
          content: `CLASSIFICATION: CONFIDENTIAL
FILENAME: BATTERY_OPT.dat
SIZE: 1.2 MB
ENC: AES-256-GCM

--- BEGIN DATA ---
CAPACITY: 3,650 mAh (TYPICAL)
TECH: LITHIUM-ION POLYMER
FAST CHARGE: 20W USB-PD (50% IN 30 MIN)
MAGSAFE: 15W WIRELESS
VIDEO PLAYBACK: UP TO 23 HOURS
OPTIMIZATION: ADAPTIVE CHARGING
--- END DATA ---`
        },
        proto: {
          name: 'IPHONE_PROTO.dat',
          content: `CLASSIFICATION: CLASSIFIED
FILENAME: IPHONE_PROTO.dat
SIZE: 4.1 MB
ENC: AES-256-GCM

--- BEGIN DATA ---
PROJECT NAME: PROJECT DAWN
INITIAL PROTOTYPE: 2022-Q3
DESIGN REV: 17
MATERIAL: STAINLESS STEEL (EARLY)
THICKNESS: 8.25mm (REJECTED)
WEIGHT: 240g (FINAL: 187g)
DEVELOPMENT CYCLE: 36 MONTHS
--- END DATA ---`
        },
        ios: {
          name: 'IOS_CHANGELOG.dat',
          content: `CLASSIFICATION: INTERNAL
FILENAME: IOS_CHANGELOG.dat
SIZE: 0.8 MB
ENC: AES-256-GCM

--- BEGIN DATA ---
v17.0 — STANDARD DYNAMIC ISLAND OPTIMIZATION
v17.1 — TITANIUM THERMAL MANAGEMENT UPDATE
v17.2 — PRO MOTION REFRESH RATE STABILITY
v17.3 — CAMERA PROCESSING PIPELINE V2
v17.4 — USB-C CONTROLLER FIRMWARE
v17.5 — BATTERY HEALTH MANAGEMENT
--- END DATA ---`
        }
      };

      decryptBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const file = btn.dataset.file;
          const data = fileData[file];
          if (!data) return;

          modal.classList.add('active');

          bar.style.setProperty('--progress', '0%');
          bar.querySelector('::after');
          bar.style.setProperty('--bar-width', '0%');
          bar.innerHTML = '';
          const barInner = document.createElement('div');
          barInner.style.cssText = 'position:absolute;left:0;top:0;height:100%;background:linear-gradient(90deg,var(--cyber-crimson),var(--electric-purple));box-shadow:0 0 8px var(--cyber-crimson);border-radius:2px;transition:width 0.3s ease;';
          bar.appendChild(barInner);
          bar.style.position = 'relative';
          bar.style.overflow = 'hidden';

          percent.textContent = '0%';
          content.innerHTML = '<div class="decrypt-placeholder">INITIALIZING DECRYPTION PROTOCOL...</div>';

          let pct = 0;
          const steps = [
            { at: 10, msg: 'ESTABLISHING SECURE CHANNEL...' },
            { at: 25, msg: 'FETCHING ENCRYPTED DATA BLOCKS...' },
            { at: 45, msg: 'APPLYING AES-256 DECRYPTION...' },
            { at: 65, msg: 'VERIFYING DATA INTEGRITY...' },
            { at: 85, msg: 'ASSEMBLING DECRYPTED PAYLOAD...' },
            { at: 100, msg: 'DECRYPTION COMPLETE' },
          ];
          let stepIdx = 0;

          const dInt = setInterval(() => {
            pct += Math.floor(Math.random() * 8) + 3;
            if (pct > 100) pct = 100;

            barInner.style.width = pct + '%';
            percent.textContent = pct + '%';

            if (steps[stepIdx] && pct >= steps[stepIdx].at) {
              content.innerHTML += `<div class="decrypt-placeholder" style="color:var(--neon-cyan);margin-top:4px;">> ${steps[stepIdx].msg}</div>`;
              stepIdx++;
            }

            if (pct >= 100) {
              clearInterval(dInt);
              setTimeout(() => {
                content.innerHTML = `<pre style="font-family:var(--font-mono);font-size:0.65rem;color:var(--neon-cyan);line-height:1.6;white-space:pre-wrap;">${data.content}</pre>`;
              }, 300);
            }
          }, 200);
        });
      });

      if (closeBtn) {
        closeBtn.addEventListener('click', () => modal.classList.remove('active'));
      }

      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
    }

    initKonamiCode() {
      document.addEventListener('keydown', (e) => {
        this.konamiBuffer.push(e.key);
        if (this.konamiBuffer.length > 10) this.konamiBuffer.shift();

        if (this.konamiBuffer.join(',') === this.konamiCode.join(',')) {
          this.konamiBuffer = [];
          this.activateKonamiMode();
        }
      });
    }

    activateKonamiMode() {
      const overlay = document.getElementById('konamiOverlay');
      if (overlay) overlay.classList.add('active');

      this.addNotification('DEEP ACCESS GRANTED — OVERRIDE PROTOCOLS ACTIVE');

      const closeBtn = document.getElementById('konamiClose');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          overlay.classList.remove('active');
        });
      }

      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('active');
      });
    }

    initForm() {
      const formName = document.getElementById('formName');
      const formEmail = document.getElementById('formEmail');
      const formMessage = document.getElementById('formMessage');
      const signalBars = document.getElementById('signalBars');
      const transmitBtn = document.getElementById('transmitBtn');

      const updateSignal = () => {
        const fields = [formName, formEmail, formMessage];
        let filled = fields.filter(f => f && f.value.trim().length > 0).length;
        if (signalBars) {
          signalBars.classList.toggle('active', filled > 0);
          const bars = signalBars.querySelectorAll('.s-bar');
          bars.forEach((bar, i) => {
            const isActive = i < filled || (i < 3 && filled === 2) || (i < 4 && filled === 3);
            bar.style.background = isActive ? '' : 'rgba(179, 0, 255, 0.3)';
          });
        }
      };

      if (formName) formName.addEventListener('input', updateSignal);
      if (formEmail) formEmail.addEventListener('input', updateSignal);
      if (formMessage) formMessage.addEventListener('input', updateSignal);

      if (transmitBtn) {
        transmitBtn.addEventListener('click', () => {
          if (!formName.value.trim() || !formEmail.value.trim() || !formMessage.value.trim()) {
            this.addNotification('PACKET INCOMPLETE — FILL ALL FIELDS');
            return;
          }

          transmitBtn.disabled = true;
          transmitBtn.querySelector('.btn-text').textContent = 'ENCRYPTING...';

          setTimeout(() => {
            transmitBtn.querySelector('.btn-text').textContent = 'ROUTING (3/12 NODES)...';
          }, 800);

          setTimeout(() => {
            transmitBtn.querySelector('.btn-text').textContent = 'ROUTING (7/12 NODES)...';
          }, 1600);

          setTimeout(() => {
            transmitBtn.querySelector('.btn-text').textContent = 'ROUTING (11/12 NODES)...';
          }, 2400);

          setTimeout(() => {
            transmitBtn.querySelector('.btn-text').textContent = 'TRANSMISSION RECEIVED';
            transmitBtn.style.borderColor = '#00f0ff';
            transmitBtn.style.color = '#00f0ff';
            this.addNotification('PACKET DELIVERED — RESPONSE: 3-5 BUSINESS CYCLES');

            setTimeout(() => {
              transmitBtn.disabled = false;
              transmitBtn.querySelector('.btn-text').textContent = 'ENCRYPT & TRANSMIT';
              transmitBtn.style.borderColor = '';
              transmitBtn.style.color = '';
              if (formName) formName.value = '';
              if (formEmail) formEmail.value = '';
              if (formMessage) formMessage.value = '';
              updateSignal();
            }, 2000);
          }, 3200);
        });
      }
    }

    initClock() {
      const timeEl = document.getElementById('navTime');
      const uptimeEl = document.getElementById('uptimeDisplay');

      const update = () => {
        const now = new Date();
        if (timeEl) {
          timeEl.textContent = now.toTimeString().split(' ')[0];
        }
        if (uptimeEl) {
          uptimeEl.textContent = this.getUptime();
        }
      };

      update();
      this.uptimeInterval = setInterval(update, 1000);
    }

    initScrollIndicator() {
      const progress = document.getElementById('scrollProgress');
      if (!progress) return;

      const update = () => {
        const activeSection = document.querySelector('.cyber-section.active');
        if (!activeSection) return;
        const scrollTop = activeSection.scrollTop || document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight
        ) - document.documentElement.clientHeight;
        const pct = scrollHeight > 0 ? Math.min(scrollTop / scrollHeight, 1) : 0;
        progress.style.transform = `scaleY(${pct})`;
      };

      window.addEventListener('scroll', update, { passive: true });
    }

    initParticles() {
      const btns = document.querySelectorAll('.cyber-btn');
      btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          const rect = btn.getBoundingClientRect();
          for (let i = 0; i < 10; i++) {
            const p = document.createElement('div');
            p.style.cssText = `
              position: fixed;
              pointer-events: none;
              z-index: 10000;
              width: 3px;
              height: 3px;
              background: ${Math.random() > 0.5 ? '#ff003c' : '#b300ff'};
              box-shadow: 0 0 4px currentColor;
              left: ${rect.left + Math.random() * rect.width}px;
              top: ${rect.top + Math.random() * rect.height}px;
              transition: all ${0.5 + Math.random() * 0.5}s ease-out;
            `;
            document.body.appendChild(p);
            requestAnimationFrame(() => {
              p.style.transform = `translate(${(Math.random() - 0.5) * 100}px, ${-(Math.random() * 80 + 20)}px)`;
              p.style.opacity = '0';
            });
            setTimeout(() => p.remove(), 1000);
          }
        });
      });
    }

    showStartupNotification() {
      setTimeout(() => {
        this.addNotification('SYSTEM BOOT SEQUENCE COMPLETE');
      }, 1000);
      setTimeout(() => {
        this.addNotification('WELCOME, OPERATOR 7F3A_92B');
      }, 2500);
      setTimeout(() => {
        this.addNotification('NEURAL LINK: CALIBRATED');
      }, 4000);
    }

    addNotification(message) {
      const container = document.getElementById('systemNotifications');
      if (!container) return;

      const notif = document.createElement('div');
      notif.className = 'sys-notification';
      notif.textContent = `◈ ${message}`;
      container.appendChild(notif);

      setTimeout(() => {
        if (notif.parentNode) notif.remove();
      }, 5000);
    }

    addLogEntry(text) {
      const container = document.getElementById('accessLogs');
      if (!container) return;

      const entry = document.createElement('div');
      entry.className = 'log-entry';
      const time = new Date().toTimeString().split(' ')[0];
      entry.innerHTML = `[<span class="log-time">${time}</span>] ${text}`;
      container.insertBefore(entry, container.firstChild);

      if (container.children.length > 50) {
        container.removeChild(container.lastChild);
      }
    }

    getUptime() {
      const diff = Date.now() - this.startTime;
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.cyber = new CyberSystem();
  });
})();
