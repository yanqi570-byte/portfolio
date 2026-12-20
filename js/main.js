document.addEventListener("DOMContentLoaded", () => {
  // Project case-study data for modal
  const PROJECT_DATA = {
    aula: {
      title: "AULA Mobile Storefront",
      category: "UI/UX Design",
      image: "assets/project-aula.png",
      desc: "移动端外设商城界面设计，重点梳理商品层级、筛选路径与购买转化节奏。",
      tags: ["Figma", "UI Components", "Mobile Grid"]
    },
    smartwatch: {
      title: "Minimalist Smartwatch",
      category: "3D Modeling",
      image: "assets/project-smartwatch.png",
      desc: "极简智能手表三维展示，聚焦表壳倒角、材质反光与产品棚拍构图。",
      tags: ["Blender", "Hard-Surface", "Lighting"]
    },
    rimau: {
      title: "Original Character Rimau IP",
      category: "Graphic & IP",
      image: "assets/project-rimau.png",
      desc: "原创角色 IP 设定与视觉延展，突出辨识度造型、色彩搭配与周边延展潜质。",
      tags: ["Adobe Illustrator", "Photoshop", "Character Design"]
    },
    eramarket: {
      title: "ERAMARKET App",
      category: "UI/UX Design",
      image: "assets/project-eramarket.png",
      desc: "校园二手交易 App 体验方案，围绕发布流程、信任信息与快速浏览做卡片化整理。",
      tags: ["Figma", "Wireframe", "Design System"]
    },
    boxdog: {
      title: "Box-Head Office Dog",
      category: "3D Modeling",
      image: "assets/project-boxdog.png",
      desc: "纸箱头打工人小狗角色建模，通过夸张比例与材质对比强化幽默叙事感。",
      tags: ["Blender", "Stylized 3D", "Lookdev"]
    },
    catcafe: {
      title: "Cat Café Promo Motion",
      category: "Motion & Video",
      image: "assets/project-catcafe.png",
      desc: "猫咖宣传动态短片设计，用节奏切换与版式动效突出温暖治愈的门店氛围。",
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

  // Graceful fallback if GSAP or Lenis CDN fails to load
  if (!window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling via Lenis (if available)
  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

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
    tl.fromTo(curtain, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.36, ease: "power3.inOut" })
      .set(text, { opacity: 1 })
      .to(curtain, { scaleX: 0, transformOrigin: "right center", duration: 0.38, ease: "power3.inOut" })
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

  // Hero scroll scale & crop parallax (bidirectional scrub)
  gsap.to("#heroPortraitWrap", {
    scale: 0.86,
    y: 55,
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

  // Horizontal marquee scrub (bidirectional)
  gsap.to("#marqueeTrack", {
    xPercent: -22,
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

  // About arch portrait inner parallax (bidirectional)
  gsap.fromTo(
    "#aboutPortraitImg",
    { yPercent: -8 },
    {
      yPercent: 8,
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

  // Testimonial quote icons subtle bidirectional parallax
  document.querySelectorAll(".quote-icon").forEach((icon) => {
    gsap.fromTo(
      icon,
      { y: 12 },
      {
        y: -12,
        ease: "none",
        scrollTrigger: {
          trigger: icon,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  });
});
