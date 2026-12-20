document.addEventListener("DOMContentLoaded", () => {
  // Project case-study data for modal (all descriptions in English)
  const PROJECT_DATA = {
    aula: {
      title: "AULA Mobile Storefront",
      category: "UI/UX Design",
      image: "assets/project-aula.png",
      desc: "A mobile peripheral storefront UI concept focused on clear product hierarchy, streamlined filtering paths, and smooth checkout conversion.",
      tags: ["Figma", "UI Components", "Mobile Grid"]
    },
    smartwatch: {
      title: "Minimalist Smartwatch",
      category: "3D Modeling",
      image: "assets/project-smartwatch.png",
      desc: "A minimalist 3D smartwatch product showcase highlighting precision case bevels, realistic material reflections, and studio lighting composition.",
      tags: ["Blender", "Hard-Surface", "Lighting"]
    },
    rimau: {
      title: "Original Character Rimau IP",
      category: "Graphic & IP",
      image: "assets/project-rimau.png",
      desc: "An original character IP and visual identity system built around a distinctive silhouette, bold color pairing, and strong merchandise potential.",
      tags: ["Adobe Illustrator", "Photoshop", "Character Design"]
    },
    eramarket: {
      title: "ERAMARKET App",
      category: "UI/UX Design",
      image: "assets/project-eramarket.png",
      desc: "A campus secondhand marketplace app designed around fast card-based browsing, clear trust cues, and a frictionless listing flow.",
      tags: ["Figma", "Wireframe", "Design System"]
    },
    boxdog: {
      title: "Box-Head Office Dog",
      category: "3D Modeling",
      image: "assets/project-boxdog.png",
      desc: "A stylized 3D character model of a cardboard-box-headed office dog, using exaggerated proportions and material contrast for playful storytelling.",
      tags: ["Blender", "Stylized 3D", "Lookdev"]
    },
    catcafe: {
      title: "Cat Café Promo Motion",
      category: "Motion & Video",
      image: "assets/project-catcafe.png",
      desc: "A promotional motion graphics piece for a cat café, combining rhythmic cuts and kinetic typography to convey a warm, inviting atmosphere.",
      tags: ["Adobe After Effects", "Motion Design", "Storyboarding"]
    }
  };

  // Mobile nav toggle
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Smooth scroll for anchor nav links (native, zero lag)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      const y = targetEl.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });

  // Portfolio category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const match = target === "all" || card.dataset.category === target;
        card.classList.toggle("hidden", !match);
      });

      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  // Project Detail Modal
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalImg = document.getElementById("modalImg");
  const modalFallback = document.getElementById("modalFallback");
  const modalCat = document.getElementById("modalCat");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalTags = document.getElementById("modalTags");

  function openModal(key) {
    const data = PROJECT_DATA[key];
    if (!data || !modal) return;
    modalCat.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalTags.innerHTML = data.tags.map((t) => `<span class="modal-tag">${t}</span>`).join("");

    modalImg.style.display = "block";
    modalFallback.style.display = "none";
    modalImg.alt = data.title;
    modalImg.onerror = () => {
      modalImg.style.display = "none";
      modalFallback.style.display = "block";
      modalFallback.textContent = `Put image at ${data.image}`;
    };
    modalImg.src = data.image;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.project);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value;
      const message = contactForm.message.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailOk || !subject || !message) {
        formStatus.style.color = "#f87171";
        formStatus.textContent = "Please complete all required fields with a valid email address.";
        return;
      }

      formStatus.style.color = "#4ade80";
      formStatus.textContent = "Thank you! Your message has been validated and prepared.";
      contactForm.reset();
    });
  }

  // True animated topographic contour lines via Marching Squares on a slowly evolving 2D scalar field
  const topoCanvas = document.getElementById("topoCanvas");
  if (topoCanvas) {
    const ctx = topoCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let field = [];
    let lastFrame = 0;
    let t = 0;
    const cellSize = 26;

    function resizeTopo() {
      const rect = topoCanvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      topoCanvas.width = Math.floor(width * dpr);
      topoCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cellSize) + 1;
      rows = Math.ceil(height / cellSize) + 1;
      field = new Float32Array(cols * rows);
    }

    function scalar(x, y, time) {
      // Smooth multi-octave trigonometric heightfield that produces closed loops, peaks, and valleys
      const nx = x * 0.0052;
      const ny = y * 0.0052;
      return (
        Math.sin(nx * 1.4 + time * 0.32) * Math.cos(ny * 1.3 - time * 0.24) +
        0.58 * Math.sin(nx * 2.5 - ny * 1.9 + time * 0.21) +
        0.34 * Math.cos(nx * 3.8 + ny * 2.7 - time * 0.17)
      );
    }

    function interp(x1, y1, v1, x2, y2, v2, level) {
      const denom = v2 - v1;
      if (Math.abs(denom) < 1e-6) return [(x1 + x2) * 0.5, (y1 + y2) * 0.5];
      const frac = (level - v1) / denom;
      return [x1 + frac * (x2 - x1), y1 + frac * (y2 - y1)];
    }

    function drawSegment(p1, p2) {
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
    }

    function drawTopo(now) {
      if (now - lastFrame >= 40) {
        lastFrame = now;
        t += 0.018;

        for (let r = 0; r < rows; r++) {
          const y = r * cellSize;
          for (let c = 0; c < cols; c++) {
            field[r * cols + c] = scalar(c * cellSize, y, t);
          }
        }

        ctx.clearRect(0, 0, width, height);
        ctx.lineWidth = 1.25;

        const levels = [-1.1, -0.75, -0.4, -0.05, 0.3, 0.65, 1.0, 1.35];
        for (let li = 0; li < levels.length; li++) {
          const level = levels[li];
          ctx.beginPath();
          ctx.strokeStyle =
            li % 3 === 0 ? "rgba(249, 115, 22, 0.24)" : "rgba(243, 244, 246, 0.16)";

          for (let r = 0; r < rows - 1; r++) {
            const y0 = r * cellSize;
            const y1 = y0 + cellSize;
            for (let c = 0; c < cols - 1; c++) {
              const x0 = c * cellSize;
              const x1 = x0 + cellSize;

              const v0 = field[r * cols + c];
              const v1 = field[r * cols + c + 1];
              const v2 = field[(r + 1) * cols + c + 1];
              const v3 = field[(r + 1) * cols + c];

              const idx =
                (v0 >= level ? 8 : 0) |
                (v1 >= level ? 4 : 0) |
                (v2 >= level ? 2 : 0) |
                (v3 >= level ? 1 : 0);

              if (idx === 0 || idx === 15) continue;

              const top = interp(x0, y0, v0, x1, y0, v1, level);
              const right = interp(x1, y0, v1, x1, y1, v2, level);
              const bottom = interp(x0, y1, v3, x1, y1, v2, level);
              const left = interp(x0, y0, v0, x0, y1, v3, level);

              switch (idx) {
                case 1:
                case 14:
                  drawSegment(left, bottom);
                  break;
                case 2:
                case 13:
                  drawSegment(bottom, right);
                  break;
                case 3:
                case 12:
                  drawSegment(left, right);
                  break;
                case 4:
                case 11:
                  drawSegment(top, right);
                  break;
                case 5:
                  drawSegment(left, top);
                  drawSegment(bottom, right);
                  break;
                case 6:
                case 9:
                  drawSegment(top, bottom);
                  break;
                case 7:
                case 8:
                  drawSegment(left, top);
                  break;
                case 10:
                  drawSegment(top, right);
                  drawSegment(left, bottom);
                  break;
              }
            }
          }
          ctx.stroke();
        }
      }
      requestAnimationFrame(drawTopo);
    }

    resizeTopo();
    window.addEventListener("resize", resizeTopo, { passive: true });
    window.addEventListener("load", resizeTopo, { passive: true });
    if (window.ResizeObserver && topoCanvas.parentElement) {
      new ResizeObserver(resizeTopo).observe(topoCanvas.parentElement);
    }
    requestAnimationFrame(drawTopo);
  }

  // Graceful fallback if GSAP CDN fails to load
  if (!window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Top orange scroll progress bar (bidirectional)
  gsap.to("#scrollProgressBar", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: true
    }
  });

  // Update active nav item on scroll
  const navLinks = document.querySelectorAll(".site-nav .nav-link");
  const sections = document.querySelectorAll("main section[id]");
  sections.forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: "top 40%",
      end: "bottom 40%",
      onToggle: (self) => {
        if (self.isActive) {
          const id = sec.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      }
    });
  });

  // Color-block wipe text reveal (plays once per block)
  function playBlockReveal(el, delay = 0) {
    const text = el.querySelector(".block-reveal__text");
    if (!text) return;
    const curtain = document.createElement("span");
    curtain.className = "block-reveal__curtain";
    curtain.style.setProperty("--curtain-color", el.dataset.blockColor || "#f97316");
    el.appendChild(curtain);

    gsap.set(text, { opacity: 0 });
    const tl = gsap.timeline({ delay });
    tl.fromTo(
      curtain,
      { scaleX: 0, transformOrigin: "left center" },
      { scaleX: 1, duration: 0.36, ease: "power3.inOut" }
    )
      .set(text, { opacity: 1 })
      .to(curtain, {
        scaleX: 0,
        transformOrigin: "right center",
        duration: 0.38,
        ease: "power3.inOut"
      })
      .call(() => curtain.remove());
  }

  // Hero block reveals (immediately on load, once)
  document.querySelectorAll("#home .block-reveal").forEach((el, idx) => {
    playBlockReveal(el, 0.12 + idx * 0.16);
  });

  gsap.from(".hero-fade", {
    y: 22,
    opacity: 0,
    duration: 0.7,
    stagger: 0.12,
    delay: 0.55,
    ease: "power2.out"
  });

  // Restrained hero portrait bidirectional scroll scale (anchored at bottom)
  gsap.to("#heroPortraitImg", {
    scale: 1.04,
    ease: "none",
    scrollTrigger: {
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to("#heroContent", {
    y: -36,
    opacity: 0.35,
    ease: "none",
    scrollTrigger: {
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  // Horizontal marquee scrub (bidirectional, restrained)
  gsap.to("#marqueeTrack", {
    xPercent: -24,
    ease: "none",
    scrollTrigger: {
      trigger: ".marquee-band",
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  });

  // Section heading color-block reveals (once)
  document.querySelectorAll("section:not(#home) .block-reveal").forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top 86%",
      once: true,
      onEnter: () => playBlockReveal(el, 0)
    });
  });

  // About arch portrait subtle scale (anchored bottom)
  gsap.fromTo(
    "#aboutPortraitImg",
    { scale: 1.0 },
    {
      scale: 1.05,
      ease: "none",
      scrollTrigger: {
        trigger: "#aboutPortraitWrap",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    }
  );

  // One-time fade-up elements
  document.querySelectorAll(".reveal-once").forEach((el) => {
    gsap.from(el, {
      y: 26,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true
      }
    });
  });

  // Skills rings animate 0% -> target% (once)
  const CIRC = 276.46;
  document.querySelectorAll(".skill-item").forEach((item, idx) => {
    const target = Number(item.dataset.target || 0);
    const fill = item.querySelector(".ring-fill");
    const numEl = item.querySelector(".skill-num");
    if (!fill || !numEl) return;

    const state = { val: 0 };
    gsap.set(fill, { strokeDashoffset: CIRC });
    numEl.textContent = "0";

    ScrollTrigger.create({
      trigger: "#skillsGrid",
      start: "top 82%",
      once: true,
      onEnter: () => {
        gsap.to(state, {
          val: target,
          duration: 1.25,
          delay: idx * 0.08,
          ease: "power2.out",
          onUpdate: () => {
            numEl.textContent = Math.round(state.val);
            fill.style.strokeDashoffset = String(CIRC - (CIRC * state.val) / 100);
          }
        });
      }
    });
  });

  // Portfolio cards staggered entrance (once)
  gsap.from(".project-card", {
    y: 30,
    opacity: 0,
    duration: 0.65,
    stagger: 0.09,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#portfolioGrid",
      start: "top 84%",
      once: true
    }
  });
});
