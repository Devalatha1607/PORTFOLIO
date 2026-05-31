/* 
 ==========================================
  INTERACTIVE LOGIC & PREMIUM BEHAVIORS
  Candidate: DEVALATHA P
  Design Philosophy: High-Performance, Interactive, Premium Micro-interactions
 ==========================================
*/

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Core Premium Features
  initLoader();
  initScrollEffects();
  initMobileNav();
  initSpotlightGlow();
  initScrollReveal();
  initAchievementCounters();
  initProjectsFilter();
  initContactForm();
  initProjectDemos();
  initCertDemos();
});

/* --- 1. Custom Loading Screen --- */
function initLoader() {
  const loaderOverlay = document.getElementById("loader-overlay");
  const progressBar = document.getElementById("loader-progress-bar");
  const percentageText = document.getElementById("loader-percentage");
  
  if (!loaderOverlay) return;

  let progress = 0;
  // Use variable speeds to feel organic (fast initial, slow near completion, then pop)
  const interval = setInterval(() => {
    if (progress < 40) {
      progress += Math.floor(Math.random() * 8) + 2;
    } else if (progress < 85) {
      progress += Math.floor(Math.random() * 5) + 1;
    } else if (progress < 99) {
      progress += 1;
    } else {
      progress = 100;
    }

    if (progress > 100) progress = 100;
    
    progressBar.style.width = `${progress}%`;
    percentageText.textContent = `${progress}%`;

    if (progress === 100) {
      clearInterval(interval);
      setTimeout(() => {
        loaderOverlay.style.opacity = "0";
        loaderOverlay.style.visibility = "hidden";
      }, 400);
    }
  }, 35);
}

/* --- 2. Scroll Depth Progress Bar & Header Shrink --- */
function initScrollEffects() {
  const header = document.querySelector(".nav-header");
  const scrollProgressBar = document.getElementById("scroll-progress-bar");
  const backToTopBtn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    // Header scroll background shrink
    if (scrollTop > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Progress bar width
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${scrollPercent}%`;
    }

    // Back to top button display
    if (backToTopBtn) {
      if (scrollTop > 600) {
        backToTopBtn.classList.add("active");
      } else {
        backToTopBtn.classList.remove("active");
      }
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* --- 3. Active Nav Links Tracking on Scroll --- */
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-item");
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const viewportHeight = window.innerHeight;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
      navItems.forEach(item => {
        item.classList.remove("active");
        const link = item.querySelector("a");
        if (link && link.getAttribute("href") === `#${sectionId}`) {
          item.classList.add("active");
        }
      });
    }
  });
}

/* --- 4. Mobile Burger Navigation Menu --- */
function initMobileNav() {
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const navLinksList = document.querySelectorAll(".nav-item a");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  navLinksList.forEach(link => {
    link.addEventListener("click", () => {
      menuBtn.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });
}

/* --- 5. Mouse Spotlight Glow (Glassmorphism Dynamic specular reflect) --- */
function initSpotlightGlow() {
  const cards = document.querySelectorAll(".glass-card");

  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse coordinates relative to card
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

/* --- 6. Scroll Trigger Reveal Animations --- */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        // Stop observing once animated to save compute cycles
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });
}

/* --- 7. Achievements Dynamic Counters --- */
function initAchievementCounters() {
  const counterSection = document.getElementById("achievements");
  const counters = document.querySelectorAll(".dash-count");

  if (!counterSection || counters.length === 0) return;

  const countUp = (element) => {
    const target = parseInt(element.getAttribute("data-target"));
    const duration = 1800; // Total count duration in ms
    const increment = target / (duration / 16); // ~60fps
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current) + (element.getAttribute("data-suffix") || "");
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target + (element.getAttribute("data-suffix") || "");
      }
    };

    updateCounter();
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(counter => countUp(counter));
        counterObserver.unobserve(counterSection); // Run once
      }
    });
  }, {
    threshold: 0.2
  });

  counterObserver.observe(counterSection);
}

/* --- 8. Dynamic Projects Category Filter --- */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card-item");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Set active button
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        // Simple scaling fade effect
        card.style.transition = "transform 0.4s ease, opacity 0.4s ease";
        
        if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
          card.style.display = "block";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "scale(0.85)";
          setTimeout(() => {
            card.style.display = "none";
          }, 400);
        }
      });
    });
  });
}

/* --- 9. Premium Contact Form Simulation --- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const notification = document.getElementById("form-notification");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector(".submit-btn");
    const originalBtnText = submitBtn.innerHTML;

    // Set loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="status-dot" style="margin-bottom: 0;"></span> Processing...`;

    // Simulate reliable API post delay
    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;

      // Show notification banner
      if (notification) {
        notification.className = "form-notification success";
        notification.textContent = "Thank you! Your message has been transmitted successfully. Devalatha will get back to you shortly.";
        
        // Auto fade out after 6 seconds
        setTimeout(() => {
          notification.style.display = "none";
        }, 6000);
      }
    }, 1500);
  });
}

/* --- 10. High-Fidelity Project Interactive Demos --- */
function initProjectDemos() {
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const demoViewport = document.getElementById("demo-viewport");
  const liveBtns = document.querySelectorAll(".live-btn");

  if (!modal || !modalClose || !demoViewport) return;

  // Active micro-demo instances trackers
  let demoInterval = null;
  let simulatedFreq = 5;

  const openModal = (projectId) => {
    // Stop any existing intervals
    if (demoInterval) clearInterval(demoInterval);
    demoViewport.innerHTML = "";
    
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Disable background scrolling

    // Load specialized interactive layouts
    if (projectId === "iot-hub") {
      modalTitle.textContent = "Interactive Demo: SmartIoT-Home Hub";
      modalDesc.innerHTML = "This dashboard simulates real-time data streaming from micro-nodes connected to an ESP32 host. Recruiter micro-interaction: Toggle individual appliance switches to simulate telemetry signals.";

      // Load simulated smart home panel
      demoViewport.innerHTML = `
        <div class="sim-iot-grid">
          <div class="sim-iot-device" id="iot-dev-hvac">
            <h5 style="color: var(--text-primary); font-size: 0.95rem; font-weight:600;">HVAC Unit</h5>
            <div class="sim-iot-val" id="val-temp">24.2 °C</div>
            <button class="filter-btn active" id="btn-toggle-hvac" style="padding: 4px 12px; font-size:0.75rem; margin-top:5px;">ON</button>
          </div>
          <div class="sim-iot-device" id="iot-dev-hydro">
            <h5 style="color: var(--text-primary); font-size: 0.95rem; font-weight:600;">Sensor Hub</h5>
            <div class="sim-iot-val" id="val-humidity">45.8 %</div>
            <button class="filter-btn active" id="btn-toggle-hydro" style="padding: 4px 12px; font-size:0.75rem; margin-top:5px;">ACTIVE</button>
          </div>
          <div class="sim-iot-device" id="iot-dev-power">
            <h5 style="color: var(--text-primary); font-size: 0.95rem; font-weight:600;">Load Grid</h5>
            <div class="sim-iot-val" id="val-power">320 W</div>
            <button class="filter-btn active" id="btn-toggle-power" style="padding: 4px 12px; font-size:0.75rem; margin-top:5px;">ON</button>
          </div>
        </div>
        <div class="sim-console" id="iot-console" style="margin-top: 15px; height: 100px; font-size:0.75rem;">
          [SYS] IoT Gateway initialized on core 1. WebSockets ready.<br>
          [TELEMETRY] Broadcast tick success. Nodes communicating...
        </div>
      `;

      const hvacBtn = document.getElementById("btn-toggle-hvac");
      const hydroBtn = document.getElementById("btn-toggle-hydro");
      const powerBtn = document.getElementById("btn-toggle-power");
      const iotConsole = document.getElementById("iot-console");

      const logConsole = (msg) => {
        const time = new Date().toLocaleTimeString();
        iotConsole.innerHTML += `<br>[${time}] ${msg}`;
        iotConsole.scrollTop = iotConsole.scrollHeight;
      };

      // Toggles listeners
      hvacBtn.addEventListener("click", () => {
        hvacBtn.classList.toggle("active");
        const active = hvacBtn.classList.contains("active");
        hvacBtn.textContent = active ? "ON" : "OFF";
        document.getElementById("val-temp").style.opacity = active ? "1" : "0.3";
        logConsole(`HVAC power state changed: ${active ? "ENABLED" : "DISABLED"}`);
      });
      hydroBtn.addEventListener("click", () => {
        hydroBtn.classList.toggle("active");
        const active = hydroBtn.classList.contains("active");
        hydroBtn.textContent = active ? "ACTIVE" : "STANDBY";
        document.getElementById("val-humidity").style.opacity = active ? "1" : "0.3";
        logConsole(`Humidity telemetry: ${active ? "CONNECTED" : "PAUSED"}`);
      });
      powerBtn.addEventListener("click", () => {
        powerBtn.classList.toggle("active");
        const active = powerBtn.classList.contains("active");
        powerBtn.textContent = active ? "ON" : "OFF";
        document.getElementById("val-power").textContent = active ? "320 W" : "0 W";
        logConsole(`Main relay switches: Grid ${active ? "ENGAGED" : "TRIPPED"}`);
      });

      // Stream simulated fluctuation data
      demoInterval = setInterval(() => {
        if (hvacBtn.classList.contains("active")) {
          const temp = (23.5 + Math.random() * 1.5).toFixed(1);
          document.getElementById("val-temp").textContent = `${temp} °C`;
        }
        if (hydroBtn.classList.contains("active")) {
          const hum = (44.0 + Math.random() * 3.5).toFixed(1);
          document.getElementById("val-humidity").textContent = `${hum} %`;
        }
        if (powerBtn.classList.contains("active")) {
          const pow = Math.floor(310 + Math.random() * 20);
          document.getElementById("val-power").textContent = `${pow} W`;
        }
      }, 1500);

    } else if (projectId === "algo-vis") {
      modalTitle.textContent = "Interactive Demo: AlgoVis DSA Runner";
      modalDesc.innerHTML = "A simulated step-by-step visualizer executing pathfinding algorithms. Recruiter micro-interaction: Click 'Run Sort' to see live algorithmic processing steps.";

      demoViewport.innerHTML = `
        <div style="display:flex; gap:10px; width:100%; margin-bottom:10px;">
          <button class="filter-btn active" id="btn-run-algo" style="padding: 6px 14px; font-size:0.8rem;">Run Dijkstra Search</button>
          <button class="filter-btn" id="btn-run-sort" style="padding: 6px 14px; font-size:0.8rem;">Run QuickSort</button>
        </div>
        <div class="sim-console" id="algo-console" style="height: 200px; width: 100%;">
          [INIT] Array size: 10 indices. Graph nodes: 6 vertices.<br>
          Click a routine button above to start tracking real-time complexity.
        </div>
      `;

      const algoConsole = document.getElementById("algo-console");
      const btnAlgo = document.getElementById("btn-run-algo");
      const btnSort = document.getElementById("btn-run-sort");

      const printTrace = (lines, delay) => {
        let index = 0;
        algoConsole.innerHTML = "[SYS] Initializing thread visualization...";
        btnAlgo.disabled = true;
        btnSort.disabled = true;
        
        demoInterval = setInterval(() => {
          if (index < lines.length) {
            algoConsole.innerHTML += `<br>${lines[index]}`;
            algoConsole.scrollTop = algoConsole.scrollHeight;
            index++;
          } else {
            clearInterval(demoInterval);
            btnAlgo.disabled = false;
            btnSort.disabled = false;
          }
        }, delay);
      };

      btnAlgo.addEventListener("click", () => {
        btnAlgo.classList.add("active");
        btnSort.classList.remove("active");
        const lines = [
          "[START] Target node: E. Source node: A.",
          "[ITER 1] Queue: {A: 0}. Visited: {}.",
          "[EVAL] Checking neighbors of A -> B (wt: 4), C (wt: 2).",
          "[UPDATE] Relaxing vertices. Distances: {B: 4, C: 2}.",
          "[ITER 2] Queue: {C: 2, B: 4}. Visited: {A}.",
          "[EVAL] Checking neighbors of C -> B (wt: 1), D (wt: 8).",
          "[UPDATE] Relaxing B (4 -> 3). Distances: {B: 3, D: 10}.",
          "[ITER 3] Queue: {B: 3, D: 10}. Visited: {A, C}.",
          "[EVAL] Checking neighbors of B -> D (wt: 2), E (wt: 5).",
          "[UPDATE] Relaxing D (10 -> 5), E (inf -> 8).",
          "[ITER 4] Queue: {D: 5, E: 8}. Visited: {A, C, B}.",
          "[ITER 5] Evaluating D -> E (wt: 2). Path E relaxed (8 -> 7).",
          "[SUCCESS] Shortest path discovered! A -> C -> B -> D -> E. Cost: 7."
        ];
        printTrace(lines, 450);
      });

      btnSort.addEventListener("click", () => {
        btnSort.classList.add("active");
        btnAlgo.classList.remove("active");
        const lines = [
          "[START] Input: [52, 14, 85, 33, 9, 64]",
          "[QUICKSORT] Partitioning subarray [52, 14, 85, 33, 9, 64]",
          "[PIVOT] Chosen index: 5 (val: 64)",
          "[SWAP] 85 swapped with 9. Array: [52, 14, 9, 33, 85, 64]",
          "[SWAP] 64 (pivot) swapped with 85. Array: [52, 14, 9, 33, 64, 85]",
          "[SUBARRAY LEFT] Pivot boundary. Partition [52, 14, 9, 33]",
          "[PIVOT] Chosen index: 3 (val: 33)",
          "[SWAP] 52 swapped with 9. Array: [9, 14, 52, 33]",
          "[SWAP] 33 swapped with 52. Array: [9, 14, 33, 52]",
          "[RESOLVE] Leaf array sorted: [9, 14]",
          "[SUCCESS] Array completely sorted! Output: [9, 14, 33, 52, 64, 85]"
        ];
        printTrace(lines, 450);
      });

    } else if (projectId === "electro-sim") {
      modalTitle.textContent = "Interactive Demo: ElectroSim Circuit wave";
      modalDesc.innerHTML = "Real-time waveform tracer plotting circuit nodes in an analog grid. Recruiter micro-interaction: Move the horizontal slider to dynamically scale the sine frequency.";

      demoViewport.innerHTML = `
        <div class="sim-circuit-board">
          <svg class="sim-scope-wave" id="sim-svg-wave" viewBox="0 0 400 100">
            <path id="wave-path" d="" />
          </svg>
          <div style="position:absolute; bottom:10px; right:15px; font-size:0.75rem; color:var(--secondary-accent);">
            V_Peak: 5.00V | Phase: 0°
          </div>
        </div>
        <div style="width:100%; margin-top:15px; display:flex; align-items:center; gap:15px;">
          <span style="font-size:0.85rem; color:var(--text-secondary); white-space:nowrap;">Frequency Controller:</span>
          <input type="range" id="freq-slider" min="1" max="15" value="5" style="width:100%; accent-color:var(--secondary-accent);">
          <span id="freq-val" style="font-size:0.85rem; font-weight:600; color:var(--text-primary); width:30px;">5Hz</span>
        </div>
      `;

      const wavePath = document.getElementById("wave-path");
      const freqSlider = document.getElementById("freq-slider");
      const freqVal = document.getElementById("freq-val");

      let t = 0;
      const drawWave = () => {
        let points = [];
        const freq = parseFloat(freqSlider.value);
        freqVal.textContent = `${freq}Hz`;

        for (let x = 0; x <= 400; x += 2) {
          const radian = (x / 400) * 2 * Math.PI * freq + t;
          const y = 50 + Math.sin(radian) * 35; // Amplitude 35px, offset 50px
          points.push(`${x},${y}`);
        }

        wavePath.setAttribute("d", `M ${points.join(" L ")}`);
        t += 0.08; // Velocity
      };

      demoInterval = setInterval(drawWave, 30);

    } else if (projectId === "neuro-predict") {
      modalTitle.textContent = "Interactive Demo: NeuroPredict AI Edge Sim";
      modalDesc.innerHTML = "A simulated edge computing neural network analyzing high-frequency vibrations from manufacturing machinery. Recruiter micro-interaction: Press 'Simulate ML Inference' to run statistical loops.";

      demoViewport.innerHTML = `
        <button class="btn btn-primary" id="btn-run-ml" style="padding:8px 18px; font-size:0.8rem; margin-bottom:15px;">
          Simulate ML Inference
        </button>
        <div class="sim-console" id="ml-console" style="height: 180px; width:100%;">
          [NEUROPREDICT] Standby. Random Forest weights loaded successfully.<br>
          Features array expectation: [Vibration, Temp, DutyCycle, Noise]
        </div>
      `;

      const mlConsole = document.getElementById("ml-console");
      const runBtn = document.getElementById("btn-run-ml");

      runBtn.addEventListener("click", () => {
        runBtn.disabled = true;
        mlConsole.innerHTML = "[ML-RUN] Acquiring high-freq sensor signals...";
        
        let cycle = 0;
        demoInterval = setInterval(() => {
          cycle++;
          if (cycle === 1) {
            mlConsole.innerHTML += `<br>[ACQUISITION] Sensor data: Vib = ${(2.4 + Math.random()*0.8).toFixed(2)}mm/s, Temp = ${(65 + Math.random()*8).toFixed(1)}°C, Duty = 92%`;
          } else if (cycle === 2) {
            mlConsole.innerHTML += `<br>[ML-SCALING] Vector preprocessing... Z-score normalization complete.`;
          } else if (cycle === 3) {
            mlConsole.innerHTML += `<br>[INFERENCE] Model evaluation using deep forest paths...`;
          } else if (cycle === 4) {
            const errorRisk = Math.random();
            if (errorRisk > 0.8) {
              mlConsole.innerHTML += `<br><span style="color:#d90429;">[WARNING] Potential mechanical failure pattern detected! Anomaly Confidence: 91.4%</span>`;
            } else {
              mlConsole.innerHTML += `<br><span style="color:var(--secondary-accent);">[NOMINAL] Diagnostics check: Standard patterns. Operational Health: ${(96.2 + Math.random()*3).toFixed(1)}%.</span>`;
            }
            clearInterval(demoInterval);
            runBtn.disabled = false;
          }
          mlConsole.scrollTop = mlConsole.scrollHeight;
        }, 600);
      });
    }
  };

  const closeModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = ""; // Re-enable background scrolling
    if (demoInterval) {
      clearInterval(demoInterval);
      demoInterval = null;
    }
  };

  // Wire buttons to trigger modal
  liveBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const projId = btn.getAttribute("data-project");
      if (projId) openModal(projId);
    });
  });

  // Modal close handlers
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

/* --- 11. Interactive Certificate Lightbox Modal --- */
function initCertDemos() {
  const certCards = document.querySelectorAll("[data-cert]");
  const certModal = document.getElementById("cert-modal");
  const certModalClose = document.getElementById("cert-modal-close");
  const certModalImg = document.getElementById("cert-modal-img");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certModalDesc = document.getElementById("cert-modal-desc");

  if (!certModal || !certModalClose || !certModalImg) return;

  certCards.forEach(card => {
    card.addEventListener("click", () => {
      const imgSrc = card.getAttribute("data-cert");
      const title = card.querySelector(".cert-title").textContent;
      const issuer = card.querySelector(".cert-issuer").textContent;

      certModalImg.src = imgSrc;
      certModalTitle.textContent = title;
      certModalDesc.textContent = `Official verification of DEVALATHA P's credential for "${title}" issued by ${issuer}.`;
      
      certModal.classList.add("active");
      document.body.style.overflow = "hidden"; // Disable background scrolling
    });
  });

  const closeCertModal = () => {
    certModal.classList.remove("active");
    document.body.style.overflow = ""; // Re-enable background scrolling
  };

  certModalClose.addEventListener("click", closeCertModal);
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });
}

