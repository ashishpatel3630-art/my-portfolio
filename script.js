/* =========================
   ASHISH MEWADA PORTFOLIO
   COMPLETE FIXED ELITE GSAP
========================= */

gsap.registerPlugin(ScrollTrigger);

/* =========================
   GLOBAL CONFIG
========================= */
gsap.config({
  nullTargetWarn: false,
  force3D: true
});

ScrollTrigger.defaults({
  markers: false
});

window.addEventListener("load", () => {
  document.body.style.overflow = "auto";

  /* Ensure navbar always visible on load */
  gsap.set(".navbar", {
    y: 0,
    opacity: 1
  });

  ScrollTrigger.refresh();
});

/* =========================
   SMOOTH SECTION REVEAL
========================= */
gsap.utils.toArray("section").forEach((section) => {
  gsap.from(section, {
    opacity: 0,
    y: 60,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: section,
      start: "top 92%",
      toggleActions: "play none none reverse"
    }
  });
});

/* =========================
   NAVBAR MASTER TIMELINE
========================= */
const navTl = gsap.timeline();

navTl
  .fromTo(
    ".navbar",
    {
      y: 120,
      opacity: 1
    },
    {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power4.out"
    }
  )
  .from(".logo", {
    y: -30,
    opacity: 1,
    duration: 0.8,
    ease: "power3.out"
  }, "-=0.7")
  .from(".talk, .resume-btn", {
    y: -20,
    opacity: 1,
    stagger: 0.15,
    duration: 0.7,
    ease: "power3.out"
  }, "-=0.6");

/* =========================
   NAVBAR SCROLL EFFECT
========================= */
ScrollTrigger.create({
  start: 50,
  onUpdate: () => {
    document.querySelector(".navbar")?.classList.add("scrolled");
  },
  onLeaveBack: () => {
    document.querySelector(".navbar")?.classList.remove("scrolled");
  }
});

/* =========================
   HERO TEXT SPLIT ANIMATION
========================= */
const heroHeading = document.querySelector("#main h1");

if (heroHeading) {
  const heroText = heroHeading.textContent;

  heroHeading.innerHTML = heroText
    .split("")
    .map((char) =>
      char === " "
        ? `<span class="hero-letter">&nbsp;</span>`
        : `<span class="hero-letter">${char}</span>`
    )
    .join("");

  gsap.from(".hero-letter", {
    yPercent: 120,
    opacity: 0,
    stagger: 0.03,
    duration: 1.4,
    ease: "power4.out"
  });

  gsap.to("#main h1", {
    yPercent: -18,
    scale: 0.96,
    ease: "none",
    scrollTrigger: {
      trigger: "#main",
      start: "top top",
      end: "bottom top",
      scrub: 1.2
    }
  });
}

/* =========================
   HERO MAGNETIC GLOW
========================= */
if (heroHeading) {
  heroHeading.addEventListener("mousemove", (e) => {
    const rect = heroHeading.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;

    gsap.to(heroHeading, {
      rotationY: x * 0.02,
      transformPerspective: 1200,
      duration: 0.5,
      ease: "power3.out"
    });
  });

  heroHeading.addEventListener("mouseenter", () => {
    gsap.to(heroHeading, {
      scale: 1.03,
      textShadow: "0 0 45px rgba(217,167,255,0.45)",
      duration: 0.4
    });

    heroHeading.style.background =
      "linear-gradient(135deg, #ffffff, #F3D3F3, #D9A7FF)";
    heroHeading.style.webkitBackgroundClip = "text";
    heroHeading.style.webkitTextFillColor = "transparent";
  });

  heroHeading.addEventListener("mouseleave", () => {
    gsap.to(heroHeading, {
      scale: 1,
      rotationY: 0,
      textShadow: "none",
      duration: 0.6
    });

    heroHeading.style.background = "none";
    heroHeading.style.webkitTextFillColor = "#ffffff";
  });
}

/* =========================
   RESUME BUTTON FIX
========================= */
const resumeBtn = document.querySelector(".resume-btn");

if (resumeBtn) {
  resumeBtn.style.pointerEvents = "auto";
  resumeBtn.style.position = "relative";
  resumeBtn.style.zIndex = "2000";

  resumeBtn.addEventListener("mousemove", (e) => {
    const rect = resumeBtn.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(resumeBtn, {
      x: x * 0.25,
      y: y * 0.25,
      rotate: x * 0.03,
      duration: 0.3,
      ease: "power2.out"
    });
  });

  resumeBtn.addEventListener("mouseleave", () => {
    gsap.to(resumeBtn, {
      x: 0,
      y: 0,
      rotate: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.4)"
    });
  });

  resumeBtn.addEventListener("click", () => {
    gsap.fromTo(
      resumeBtn,
      { scale: 1 },
      {
        scale: 0.9,
        duration: 0.12,
        yoyo: true,
        repeat: 1
      }
    );

    window.open("resume.pdf", "_blank");
  });
}

/* =========================
   PREMIUM CURSOR
========================= */
const cursor = document.querySelector("#cursor");

if (cursor) {
  const follower = document.createElement("div");
  document.body.appendChild(follower);

  gsap.set([cursor, follower], {
    xPercent: -50,
    yPercent: -50,
    position: "fixed",
    top: 0,
    left: 0,
    pointerEvents: "none",
    zIndex: 9999
  });

  gsap.set(cursor, {
    width: 14,
    height: 14,
    borderRadius: "50%",
    background: "#18c8f0"
  });

  gsap.set(follower, {
    width: 42,
    height: 42,
    border: "1px solid rgba(24,200,240,0.4)",
    borderRadius: "50%"
  });

  window.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1
    });

    gsap.to(follower, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.35
    });
  });

  document.querySelectorAll("a, button, .resume-btn, .talk, #work1, #work2").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(follower, {
        scale: 1.8,
        borderColor: "#D9A7FF",
        duration: 0.3
      });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to(follower, {
        scale: 1,
        borderColor: "rgba(24,200,240,0.4)",
        duration: 0.3
      });
    });
  });
}

/* =========================
   INTRO PARAGRAPH FIX
========================= */
const introParagraph = document.querySelector("#intro p");

if (introParagraph) {
  const originalNodes = Array.from(introParagraph.childNodes);
  let wrappedHTML = "";

  originalNodes.forEach((node) => {
    if (node.nodeType === 3) {
      wrappedHTML += node.textContent
        .split("")
        .map((char) =>
          char === " "
            ? `<span class="letter space">&nbsp;</span>`
            : `<span class="letter">${char}</span>`
        )
        .join("");
    } else if (node.nodeName === "BR") {
      wrappedHTML += "<br>";
    }
  });

  introParagraph.innerHTML = wrappedHTML;

  const letters = introParagraph.querySelectorAll(".letter");

  gsap.fromTo(
    letters,
    { opacity: 0, y: 25 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.002,
      duration: 0.45,
      scrollTrigger: {
        trigger: "#intro",
        start: "top 82%"
      }
    }
  );
}

/* =========================
   WORK SECTION
========================= */
gsap.from("#work h1", {
  y: 100,
  opacity: 0,
  duration: 1.2,
  scrollTrigger: {
    trigger: "#work",
    start: "top 75%"
  }
});

["#work1", "#work2"].forEach((card, i) => {
  gsap.from(card, {
    y: 120,
    opacity: 0,
    delay: i * 0.15,
    duration: 1.2,
    scrollTrigger: {
      trigger: card,
      start: "top 85%"
    }
  });
});

/* =========================
   SERVICES HORIZONTAL
========================= */
if (document.querySelector(".service-h1")) {
  gsap.to(".service-h1", {
    xPercent: -55,
    ease: "none",
    scrollTrigger: {
      trigger: "#service",
      start: "top top",
      end: "+=2500",
      scrub: true,
      pin: true
    }
  });
}

/* =========================
   SKILLS REVEAL
========================= */
["#skills1", "#skills2", "#skills3"].forEach((skill, index) => {
  gsap.from(skill, {
    x: index === 1 ? 250 : -250,
    opacity: 0,
    duration: 1.5,
    ease: "expo.out",
    scrollTrigger: {
      trigger: skill,
      start: "top 82%"
    }
  });
});

/* =========================
   SVG STRING
========================= */
const string = document.querySelector("#string");
const path = document.querySelector("#string path");

if (string && path) {
  const finalPath = `M 0 100 Q 500 100 1000 100`;

  path.setAttribute("d", finalPath);

  string.addEventListener("mousemove", (e) => {
    const rect = string.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 1000;
    const y = ((e.clientY - rect.top) / rect.height) * 200;

    gsap.to(path, {
      attr: {
        d: `M 0 100 Q ${x} ${y} 1000 100`
      },
      duration: 0.15
    });
  });

  string.addEventListener("mouseleave", () => {
    gsap.to(path, {
      attr: { d: finalPath },
      duration: 1.4,
      ease: "elastic.out(1, 0.22)"
    });
  });
}

/* =========================
   FOOTER REVEAL
========================= */
gsap.from("#footer h1", {
  y: 80,
  opacity: 0,
  stagger: 0.15,
  duration: 1.2,
  scrollTrigger: {
    trigger: "#footer",
    start: "top 85%"
  }
});