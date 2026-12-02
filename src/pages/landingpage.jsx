import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

const skills = [
  { name: "Figma", level: 90, icon: "🎨", color: "#F24E1E" },
   { name: "UI/UX Design", level: 85, icon: "🖌️", color: "#FF7262" },
    { name: "Prototyping", level: 85, icon: "⚡", color: "#F7DF1E" },
     { name: "HTML/CSS", level: 60, icon: "🌐", color: "#E44D26" },
  { name: "React", level: 40, icon: "⚛️", color: "#61DAFB" },
  { name: "GSAP", level: 30, icon: "✨", color: "#88CE02" },
];

const projects = [
  {
    title: "FitFlow — Fitness Website",
    desc: "Booking system UI for a fitness brand — users browse classes and complete a guided booking flow, prototyped end-to-end in Figma.",
    tags: ["Figma", "UI/UX", "Booking Flow"],
    gradient: "from-cyan-500 to-blue-600",
    image: "/image7.png",
    link: "https://www.figma.com/proto/FmdM9EKklEf1iNoMs2xlxo/Untitled?node-id=6-11&p=f&t=CnFBw0COcbjClo5D-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=6%3A11",
    emoji: "🏋️",
    caseStudy: {
      role: "UI/UX Designer",
      timeline: "2 weeks",
      type: "Self-initiated concept project",
      problem:
        "Fitness studios lose bookings when class selection and scheduling feel confusing. Users need a clear, fast path from browsing classes to a confirmed booking.",
      process: [
        "Mapped the booking journey — browse → select class → pick slot → confirm",
        "Sketched wireframes for each step, keeping the flow linear",
        "Designed high-fidelity screens in Figma with a clean, energetic fitness-brand style",
        "Built a clickable prototype to validate the end-to-end flow",
      ],
      outcome:
        "A complete, clickable booking journey from class discovery to confirmation — with clear CTAs and a low-friction form.",
      learnings:
        "Booking conversion depends heavily on step clarity — fewer decisions per screen made the flow feel faster.",
    },
  },
  {
    title: "Cosmic Burger — Food Ordering App",
    desc: "Interactive Figma prototype for a food ordering app — playful visual identity paired with an intuitive menu, customization, cart, and checkout flow.",
    tags: ["Figma", "UI/UX", "Prototype"],
    gradient: "from-pink-500 to-rose-600",
    image: "/image6.png",
    link: "https://www.figma.com/proto/ky42FzTgHoOUByntAzyn4f/Cosmic-Burger?node-id=9-983&t=wXGp2VJWg4e1SGI1-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=9%3A983",
    emoji: "🍔",
    caseStudy: {
      role: "UI/UX Designer",
      timeline: "2 weeks",
      type: "Self-initiated concept project",
      problem:
        "Food ordering apps often bury customization and cart steps, causing drop-off before checkout. The design needed to feel playful without losing clarity.",
      process: [
        "Defined the ordering flow: menu → item customization → cart → checkout",
        "Built a playful visual identity (color, type, illustrations) suited to a burger brand",
        "Designed each screen with one primary action to keep navigation obvious",
        "Prototyped interaction states and transitions in Figma",
      ],
      outcome:
        "A fully clickable prototype covering menu browsing through checkout, with a clear visual hierarchy at each step.",
      learnings:
        "Balancing personality with usability — playful UI still needs an obvious next step.",
    },
  },
  {
    title: "RealState Webpage — Real Estate Platform",
    desc: "Real estate website concept for browsing, searching, and viewing property listings — clean, scannable layout built to support quick decision-making.",
    tags: ["Figma", "UI/UX", "Responsive"],
    gradient: "from-violet-500 to-purple-700",
    image: "/Image3.png",
    link: "https://www.figma.com/proto/5lAgVsrS04GFoJ4JNCuHC4/RealState-webpage?node-id=2-3&p=f&t=qNZA5MyQXZDXVNtm-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A3",
    emoji: "🏠",
    caseStudy: {
      role: "UI/UX Designer",
      timeline: "1.5 weeks",
      type: "Self-initiated concept project",
      problem:
        "Property listing sites overwhelm users with dense information. Users need to scan listings quickly and compare properties without friction.",
      process: [
        "Structured listing cards around the info buyers scan first: image, price, location, key details",
        "Designed a clean, professional layout with a consistent grid",
        "Connected homepage → listings → property detail into a responsive prototype",
        "Kept visual hierarchy focused on decision-making information",
      ],
      outcome:
        "A responsive prototype with an organized, scannable property browsing experience.",
      learnings:
        "Information hierarchy matters more than decoration in listing-heavy products.",
    },
  },
  {
    title: "FLC Booking System — Fitness Website",
    desc: "Booking system UI for a fitness brand — users browse classes and complete a guided booking flow, prototyped end-to-end in Figma.",
    tags: ["Figma", "UI/UX", "Booking Flow"],
    gradient: "from-cyan-500 to-blue-600",
    image: "/image.png",
    link: "https://www.figma.com/proto/JUbiGBafhwW46n255xvGtY/fitness-website?node-id=74-376&p=f&t=ZzzTSQduWVHkGYvx-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=74%3A376",
    emoji: "🏋️",
    caseStudy: {
      role: "UI/UX Designer",
      timeline: "2 weeks",
      type: "Self-initiated concept project",
      problem:
        "Fitness members need a fast, guided way to browse classes and complete bookings without confusion or repeated steps.",
      process: [
        "Outlined the guided booking flow: browse → select → confirm",
        "Applied a clean, energetic visual style fitting a fitness brand",
        "Designed clear CTAs and structured booking steps",
        "Prototyped the full journey in Figma to validate usability",
      ],
      outcome:
        "A full booking journey prototype from class selection to confirmation.",
      learnings:
        "Guided flows work best when each step has one decision.",
    },
  },
];

const socialLinks = {
  github: "https://github.com/shirishnayaju",
  linkedin: "https://www.linkedin.com/in/shirish-nayaju-95065626a/",
  instagram: "https://www.instagram.com/shirish_nayaju",
  facebook: "https://www.facebook.com/shirish.nayaju.52",
  gmail:
    "mailto:shirishnayaju@gmail.com?subject=Portfolio%20Inquiry&body=Hi%20Shirish%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20get%20in%20touch%20with%20you.%0A%0ABest%2C",
  whatsapp:
    "https://wa.me/9779869602962?text=Hi%20Shirish%2C%20I%20saw%20your%20portfolio",
};

export default function LandingPage() {
  const heroRef = useRef(null);
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const navRef = useRef(null);
  const skillsRef = useRef([]);
  const cardsRef = useRef([]);
  const heroImageRef = useRef(null);
  const aboutImageRef = useRef(null);
  const floatingCardRef = useRef(null);
  const particleContainerRef = useRef(null);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [caseStudyOpen, setCaseStudyOpen] = useState(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (caseStudyOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [caseStudyOpen]);

  // Close modal on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setCaseStudyOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.pageYOffset / totalScroll) * 100;
      setScrollProgress(currentProgress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Particles animation
  useEffect(() => {
    if (isMobile || !particleContainerRef.current) return;

    const container = particleContainerRef.current;
    const particles = [];
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: rgba(167, 139, 250, ${Math.random() * 0.3 + 0.1});
        border-radius: 50%;
        pointer-events: none;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
      `;
      container.appendChild(particle);

      gsap.to(particle, {
        x: `${(Math.random() - 0.5) * 200}px`,
        y: `${(Math.random() - 0.5) * 200}px`,
        opacity: Math.random() * 0.3,
        duration: Math.random() * 5 + 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2,
      });

      particles.push(particle);
    }

    return () => {
      particles.forEach((p) => p.remove());
    };
  }, [isMobile]);

  // Custom cursor
  useEffect(() => {
    if (isMobile) return;

    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;
    if (!cursor || !dot) return;

    let mouseX = 0,
      mouseY = 0;
    let curX = 0,
      curY = 0;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.to(dot, { x: mouseX - 4, y: mouseY - 4, duration: 0 });
    };

    const animate = () => {
      curX += (mouseX - curX) * 0.1;
      curY += (mouseY - curY) * 0.1;
      gsap.set(cursor, { x: curX - 20, y: curY - 20 });
      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", move);
    animate();

    const links = document.querySelectorAll("a, button, .hoverable");
    links.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(cursor, { scale: 2, opacity: 0.5, duration: 0.3 });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 });
      });
    });

    return () => window.removeEventListener("mousemove", move);
  }, [isMobile]);

  // Hero entrance animation
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      navRef.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
      .fromTo(
        ".hero-tag",
        { y: 30, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.3"
      )
      .fromTo(
        nameRef.current,
        { y: 80, opacity: 0, skewY: 5 },
        { y: 0, opacity: 1, skewY: 0, duration: 1, ease: "power4.out" },
        "-=0.2"
      )
      .fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      )
      .fromTo(
        ".hero-desc",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        "-=0.4"
      )
      .fromTo(
        ".hero-cta",
        { y: 20, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "back.out(1.5)",
        },
        "-=0.3"
      )
      .fromTo(
        ".floating-badge",
        { scale: 0, opacity: 0, rotation: 180 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(2)",
        },
        "-=0.4"
      );

    if (heroImageRef.current && !isMobile) {
      tl.fromTo(
        heroImageRef.current,
        { x: 100, opacity: 0, scale: 0.8, rotation: 5 },
        { x: 0, opacity: 1, scale: 1, rotation: 0, duration: 1.2, ease: "power4.out" },
        "-=0.8"
      );
    } else if (heroImageRef.current && isMobile) {
      tl.fromTo(
        heroImageRef.current,
        { y: 50, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power4.out" },
        "-=0.6"
      );
    }

    gsap.to(".floating-badge", {
      y: -10,
      rotation: 3,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: { each: 0.2, from: "random" },
    });

    const speedMultiplier = isMobile ? 1.5 : 1;
    gsap.to(".orb-1", {
      x: 60,
      y: -40,
      scale: 1.2,
      duration: 8 * speedMultiplier,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(".orb-2", {
      x: -50,
      y: 50,
      scale: 0.8,
      duration: 10 * speedMultiplier,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(".orb-3", {
      x: 30,
      y: 30,
      scale: 1.1,
      duration: 7 * speedMultiplier,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    if (heroImageRef.current && !isMobile) {
      gsap.to(heroImageRef.current, {
        y: -20,
        rotation: 2,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }
  }, [isMobile]);

  // Scroll animations
  useEffect(() => {
    ScrollTrigger.getAll().forEach((t) => t.kill());

    // Skills animations
    skillsRef.current.forEach((el, i) => {
      if (!el) return;

      const circle = el.querySelector(".skill-progress-circle");
      const circumference = 263.89;
      const percentage = skills[i].level;
      const offset = circumference - (percentage / 100) * circumference;

      if (circle) {
        gsap.fromTo(
          circle,
          { strokeDashoffset: circumference },
          {
            strokeDashoffset: offset,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      }

      const counter = el.querySelector(".skill-counter");
      if (counter) {
        gsap.fromTo(
          counter,
          { textContent: 0 },
          {
            duration: 1.5,
            textContent: skills[i].level,
            snap: { textContent: 1 },
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      }

      const bar = el.querySelector(".skill-bar-fill");
      if (bar) {
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: skills[i].level + "%",
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      }

      gsap.fromTo(
        el,
        { y: 60, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: i * 0.1,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: el, start: "top 90%" },
        }
      );
    });

    // Projects cards animation
    cardsRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { y: 80, opacity: 0, scale: 0.85, rotationX: isMobile ? 0 : 15 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotationX: 0,
          duration: 0.9,
          delay: i * 0.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );
    });

    // Section titles animation
    gsap.utils.toArray(".section-title").forEach((el) => {
      const line = el.querySelector(".title-line");
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        }
      );
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1,
            delay: 0.3,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          }
        );
      }
    });

    // About section animations
    gsap.fromTo(
      ".about-content",
      { x: isMobile ? 0 : -80, y: isMobile ? 30 : 0, opacity: 0 },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: ".about-content", start: "top 85%" },
      }
    );

    gsap.utils.toArray(".stat-number").forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0, rotation: -180 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: el, start: "top 90%" },
        }
      );
    });

    gsap.utils.toArray(".stat-card").forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        }
      );
    });

    if (aboutImageRef.current) {
      gsap.fromTo(
        aboutImageRef.current,
        { x: isMobile ? 0 : 80, y: isMobile ? 50 : 0, opacity: 0, scale: 0.8, rotation: -5 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: { trigger: aboutImageRef.current, start: "top 85%" },
        }
      );

      if (!isMobile) {
        ScrollTrigger.create({
          trigger: aboutImageRef.current,
          start: "top 85%",
          onEnter: () => {
            gsap.to(aboutImageRef.current, {
              y: -15,
              rotation: 1,
              duration: 4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 1.2,
            });
          },
        });
      }
    }

    if (floatingCardRef.current) {
      gsap.fromTo(
        floatingCardRef.current,
        { x: isMobile ? 0 : -80, y: 40, opacity: 0, scale: 0.3, rotation: -10 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.9,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: floatingCardRef.current, start: "top 95%" },
        }
      );
    }
  }, [isMobile]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  const handleHeroImageMouseMove = (e) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;

    gsap.to(e.currentTarget.querySelector("img"), {
      scale: 1.08,
      rotationX: rotateX,
      rotationY: rotateY,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleHeroImageMouseLeave = (e) => {
    if (isMobile) return;
    gsap.to(e.currentTarget.querySelector("img"), {
      scale: 1,
      rotationX: 0,
      rotationY: 0,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleAboutImageMouseMove = (e) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(e.currentTarget.querySelector("img"), {
      scale: 1.05,
      rotationX: rotateX,
      rotationY: rotateY,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleAboutImageMouseLeave = (e) => {
    if (isMobile) return;
    gsap.to(e.currentTarget.querySelector("img"), {
      scale: 1,
      rotationX: 0,
      rotationY: 0,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "3px",
          background: "linear-gradient(90deg, #7c3aed, #a78bfa, #60a5fa)",
          width: `${scrollProgress}%`,
          zIndex: 1001,
          transition: "width 0.1s ease",
        }}
      />

      {/* Custom Cursor */}
      {!isMobile && (
        <>
          <div
            ref={cursorRef}
            style={{
              position: "fixed",
              width: 40,
              height: 40,
              border: "2px solid #a78bfa",
              borderRadius: "50%",
              pointerEvents: "none",
              zIndex: 9999,
              mixBlendMode: "difference",
              transition: "opacity 0.3s",
            }}
          />
          <div
            ref={cursorDotRef}
            style={{
              position: "fixed",
              width: 8,
              height: 8,
              background: "#a78bfa",
              borderRadius: "50%",
              pointerEvents: "none",
              zIndex: 9999,
            }}
          />
        </>
      )}

      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          background: "#080810",
          color: "#f0f0ff",
          minHeight: "100vh",
          overflowX: "hidden",
          cursor: isMobile ? "auto" : "none",
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:ital@0;1&display=swap');
          
          * { box-sizing: border-box; margin: 0; padding: 0; }
          ::-webkit-scrollbar { width: 4px; }
          ::-webkit-scrollbar-track { background: #080810; }
          ::-webkit-scrollbar-thumb { background: #a78bfa; border-radius: 2px; }
          html { scroll-behavior: smooth; }
          
          .skill-bar-fill { transition: none; }
          
          .nav-link { position: relative; }
          .nav-link::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 0;
            height: 2px;
            background: #a78bfa;
            transition: width 0.3s ease;
          }
          .nav-link:hover::after { width: 100%; }
          
          .card-hover {
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .card-hover:hover {
            transform: translateY(-12px);
            box-shadow: 0 40px 80px rgba(167, 139, 250, 0.2);
          }
          
          .btn-primary {
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
          }
          .btn-primary::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.2);
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
          }
          .btn-primary:hover::before {
            width: 300px;
            height: 300px;
          }
          .btn-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 20px 50px rgba(124, 58, 237, 0.5);
          }
          
          .btn-outline {
            transition: all 0.3s ease;
          }
          .btn-outline:hover {
            background: rgba(167, 139, 250, 0.15);
            transform: translateY(-3px);
            border-color: rgba(167, 139, 250, 0.8);
          }
          
          .image-container {
            perspective: 1000px;
          }
          
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          @keyframes borderGlow {
            0%, 100% { border-color: rgba(167,139,250,0.3); box-shadow: 0 0 20px rgba(167,139,250,0.1); }
            50% { border-color: rgba(167,139,250,0.8); box-shadow: 0 0 40px rgba(167,139,250,0.3); }
          }
          @keyframes scrollLine {
            0% { transform: scaleY(0); transform-origin: top; }
            50% { transform: scaleY(1); transform-origin: top; }
            51% { transform: scaleY(1); transform-origin: bottom; }
            100% { transform: scaleY(0); transform-origin: bottom; }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.1); }
          }
          @keyframes floatUpDown {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes slideInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes pulseRing {
            0% { transform: scale(0.8); opacity: 0.8; }
            50% { transform: scale(1.1); opacity: 0.2; }
            100% { transform: scale(0.8); opacity: 0.8; }
          }
          @keyframes modalIn {
            from { opacity: 0; transform: translateY(20px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          
          .shimmer-effect {
            background: linear-gradient(90deg, transparent, rgba(167,139,250,0.1), transparent);
            background-size: 200% 100%;
            animation: shimmer 3s infinite;
          }
          .glow-border {
            animation: borderGlow 3s infinite;
          }
          .gradient-text {
            background: linear-gradient(135deg, #a78bfa 0%, #60a5fa 50%, #f472b6 100%);
            background-size: 200% 200%;
            animation: gradientShift 3s ease infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .skill-card-3d {
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            transform-style: preserve-3d;
            perspective: 800px;
            cursor: pointer;
          }
          .skill-card-3d:hover {
            background: rgba(167, 139, 250, 0.08) !important;
          }
          .skill-progress-circle {
            transition: stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .skill-glow {
            pointer-events: none;
            transition: opacity 0.4s ease;
          }
          
          .stat-card {
            transition: all 0.3s ease;
          }
          
          .project-image-container {
            position: relative;
            overflow: hidden;
          }
          .project-image-container .project-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(to top, rgba(124,58,237,0.9), rgba(0,0,0,0.3));
            opacity: 0;
            transition: all 0.4s ease;
            display: flex;
            align-items: flex-end;
            justify-content: center;
            padding: 20px;
          }
          .project-image-container:hover .project-overlay { opacity: 1; }
          .project-image-container:hover img { transform: scale(1.15); }
          .project-image-container img { transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1); }
          
          .social-link {
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .social-link:hover {
            color: #a78bfa !important;
            transform: translateY(-3px);
          }
          
          .whatsapp-btn {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
          }
          .whatsapp-btn::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
          }
          .whatsapp-btn:hover::before {
            width: 400px;
            height: 400px;
          }
          .whatsapp-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 25px 60px rgba(37, 211, 102, 0.5) !important;
          }
          
          .nav-desktop { display: flex !important; }
          .nav-mobile { display: none !important; }
          
          @media (max-width: 768px) {
            .nav-desktop { display: none !important; }
            .nav-mobile { display: flex !important; align-items: center !important; }
            
            .hero-flex-container { flex-direction: column !important; gap: 40px !important; text-align: center; padding-top: 40px; }
            .hero-text-content { max-width: 100% !important; align-items: center !important; }
            .hero-desc { max-width: 100% !important; text-align: center !important; }
            .hero-image-container { max-width: 350px !important; margin: 0 auto; }
            .hero-title { font-size: clamp(42px, 10vw, 64px) !important; text-align: center !important; }
            .section-title-text { font-size: clamp(32px, 7vw, 42px) !important; }
            .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
            .about-image-wrapper { order: -1; max-width: 400px !important; margin: 0 auto !important; }
            .projects-grid { grid-template-columns: 1fr !important; }
            .skills-grid { grid-template-columns: 1fr !important; }
            .floating-badge-container { justify-content: center !important; }
            .hero-cta-container { justify-content: center !important; flex-direction: column; align-items: center; }
            .stats-container { justify-content: center !important; }
            .contact-links { flex-wrap: wrap; justify-content: center; gap: 16px !important; }
            
            .skill-card-3d:active { transform: scale(0.98) !important; }
          }
          
          @media (max-width: 480px) {
            .hero-flex-container { padding: 80px 4% 40px !important; }
            section { padding: 60px 4% !important; }
            .hero-image-container { max-width: 280px !important; }
            .hero-tag { font-size: 11px !important; padding: 4px 12px !important; }
            .hero-title { font-size: clamp(36px, 12vw, 52px) !important; }
            .section-title-text { font-size: clamp(28px, 8vw, 36px) !important; }
            .btn-primary, .btn-outline { padding: 12px 24px !important; font-size: 14px !important; width: 100%; text-align: center; }
            .floating-badge { font-size: 11px !important; padding: 6px 12px !important; }
            .whatsapp-btn { padding: 14px 32px !important; font-size: 15px !important; width: 100%; justify-content: center; }
          }
          
          @media (min-width: 1025px) {
            .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (min-width: 769px) and (max-width: 1024px) {
            .hero-flex-container { flex-direction: column !important; gap: 40px !important; text-align: center; }
            .hero-text-content { max-width: 100% !important; align-items: center; }
            .hero-desc { max-width: 100% !important; }
            .hero-image-container { max-width: 350px !important; margin: 0 auto; }
            .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
            .about-image-wrapper { order: -1; }
            .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
            .skills-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>

        {/* Particle Container */}
        <div
          ref={particleContainerRef}
          style={{
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* NAV */}
        <nav
          ref={navRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            padding: "16px 6%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backdropFilter: "blur(20px)",
            background: "rgba(8,8,16,0.8)",
            borderBottom: "1px solid rgba(167,139,250,0.1)",
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: isMobile ? 20 : 22,
              letterSpacing: "-0.5px",
              color: "#a78bfa",
            }}
          >
            Shirish Nayaju<span style={{ color: "#f0f0ff" }}>.</span>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-desktop">
            {["home", "about", "skills", "projects", "contact"].map((s) => (
              <button
                key={s}
                className="nav-link"
                onClick={() => scrollTo(s)}
                style={{
                  background: "none",
                  border: "none",
                  color: activeSection === s ? "#f2f2f4" : "#9090b0",
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: "0.5px",
                  textTransform: "capitalize",
                  padding: "4px 0",
                  marginLeft: "36px",
                }}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="nav-mobile">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              style={{
                background: "none",
                border: "none",
                color: "#f0f0ff",
                cursor: "pointer",
                padding: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                width: 44,
                height: 44,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 2,
                  background: mobileMenuOpen ? "#a78bfa" : "#f0f0ff",
                  transition: "all 0.3s ease",
                  transform: mobileMenuOpen
                    ? "rotate(45deg) translate(5px, 5px)"
                    : "none",
                }}
              />
              <div
                style={{
                  width: 26,
                  height: 2,
                  background: mobileMenuOpen ? "transparent" : "#f0f0ff",
                  transition: "all 0.3s ease",
                }}
              />
              <div
                style={{
                  width: 26,
                  height: 2,
                  background: mobileMenuOpen ? "#a78bfa" : "#f0f0ff",
                  transition: "all 0.3s ease",
                  transform: mobileMenuOpen
                    ? "rotate(-45deg) translate(5px, -5px)"
                    : "none",
                }}
              />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(8,8,16,0.98)",
              backdropFilter: "blur(20px)",
              zIndex: 99,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
            }}
          >
            {["home", "about", "skills", "projects", "contact"].map((s, i) => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                style={{
                  background: "none",
                  border: "none",
                  color: activeSection === s ? "#a78bfa" : "#f0f0ff",
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 30,
                  fontWeight: 700,
                  cursor: "pointer",
                  textTransform: "capitalize",
                  letterSpacing: "2px",
                  opacity: 0,
                  animation: `slideInUp 0.5s ${i * 0.1}s forwards`,
                }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* HERO */}
        <section
          id="home"
          ref={heroRef}
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            position: "relative",
            padding: isMobile ? "100px 4% 60px" : "120px 6% 80px",
            overflow: "hidden",
          }}
        >
          <div className="orb-1" style={{ position: "absolute", top: "10%", right: "5%", width: isMobile ? 200 : 500, height: isMobile ? 200 : 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.2) 0%, rgba(96,165,250,0.1) 40%, transparent 70%)", filter: "blur(60px)" }} />
          <div className="orb-2" style={{ position: "absolute", bottom: "15%", left: "3%", width: isMobile ? 150 : 400, height: isMobile ? 150 : 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,114,182,0.15) 0%, rgba(167,139,250,0.1) 40%, transparent 70%)", filter: "blur(50px)" }} />
          <div className="orb-3" style={{ position: "absolute", top: "40%", left: "40%", width: isMobile ? 100 : 300, height: isMobile ? 100 : 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(96,165,250,0.12) 0%, transparent 70%)", filter: "blur(40px)" }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(167,139,250,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.03) 1px, transparent 1px)", backgroundSize: isMobile ? "40px 40px" : "60px 60px" }} />

          <div className="hero-flex-container" style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: isMobile ? 30 : 80, width: "100%", maxWidth: 1200, margin: "0 auto", flexDirection: isMobile ? "column-reverse" : "row" }}>
            <div className="hero-text-content" style={{ flex: 1, maxWidth: isMobile ? "100%" : 600, display: "flex", flexDirection: "column", alignItems: isMobile ? "center" : "flex-start" }}>
              <div className="hero-tag" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(239, 234, 234, 0.08)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 100, padding: isMobile ? "4px 12px" : "6px 16px", fontSize: isMobile ? 11 : 13, color: "#f4f3f7", fontFamily: "'Space Mono', monospace", marginBottom: isMobile ? 20 : 28, letterSpacing: "0.5px", backdropFilter: "blur(10px)" }}>
                <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#00ff11", display: "inline-block", boxShadow: "0 0 10px rgba(0, 255, 17, 0.5)", animation: "pulse 2s infinite" }} />
                Available for opportunities
              </div>

              <h1 ref={nameRef} className="hero-title" style={{ fontSize: isMobile ? "clamp(42px, 10vw, 64px)" : "clamp(52px, 8vw, 96px)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-3px", marginBottom: isMobile ? 16 : 20, textAlign: isMobile ? "center" : "left" }}>
                Shirish
                <span className="gradient-text" style={{ display: "block" }}>Nayaju</span>
              </h1>

              <div ref={subtitleRef} style={{ fontFamily: "'Space Mono', monospace", fontSize: isMobile ? "clamp(12px, 3vw, 16px)" : "clamp(14px, 2vw, 18px)", color: "#f9f9fb", marginBottom: isMobile ? 16 : 20, letterSpacing: "2px", textAlign: isMobile ? "center" : "left" }}>
                BIT Graduate · UI/UX Designer · React Developer
              </div>

              <p className="hero-desc" style={{ fontSize: isMobile ? 15 : 17, lineHeight: 1.9, color: "#a0a0c0", maxWidth: isMobile ? "100%" : 560, marginBottom: isMobile ? 30 : 40, textAlign: isMobile ? "center" : "left" }}>
                I bridge the gap between design and development — crafting beautiful interfaces in Figma and bringing them to life with React & GSAP animations.
              </p>

              <div
                className="hero-cta-container"
                style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  marginBottom: isMobile ? 40 : 60,
                  justifyContent: isMobile ? "center" : "flex-start",
                }}
              >
                <button
                  className="hero-cta btn-primary"
                  onClick={() => scrollTo("projects")}
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                    border: "none",
                    borderRadius: 12,
                    padding: isMobile ? "14px 28px" : "16px 36px",
                    color: "#fff",
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: isMobile ? 14 : 16,
                    cursor: isMobile ? "pointer" : "none",
                    letterSpacing: "0.3px",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  View My Work →
                </button>
                <button
                  className="hero-cta btn-outline"
                  onClick={() => scrollTo("contact")}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(167,139,250,0.5)",
                    borderRadius: 12,
                    padding: isMobile ? "14px 28px" : "16px 36px",
                    color: "#f9f9f9",
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 600,
                    fontSize: isMobile ? 14 : 16,
                    cursor: isMobile ? "pointer" : "none",
                  }}
                >
                  Get In Touch
                </button>
              </div>

              <div className="floating-badge-container" style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start" }}>
                {["🎨 Figma Pro", "⚛️ React", "✨ GSAP", "🎓 BIT"].map((b) => (
                  <div key={b} className="floating-badge hoverable" style={{ background: "rgba(133, 92, 246, 0.15)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 8, padding: isMobile ? "8px 14px" : "10px 18px", fontSize: isMobile ? 11 : 13, color: "#e0d0ff", fontFamily: "'Space Mono', monospace", backdropFilter: "blur(10px)" }}>
                    {b}
                  </div>
                ))}
              </div>
            </div>

            <div ref={heroImageRef} className="hero-image-container" style={{ flex: isMobile ? "0 0 auto" : 1, display: "flex", justifyContent: "center", alignItems: "center", position: "relative", width: isMobile ? "100%" : "auto", maxWidth: isMobile ? 350 : "none" }}>
              <div className="image-container glow-border" onMouseMove={handleHeroImageMouseMove} onMouseLeave={handleHeroImageMouseLeave} style={{ width: "100%", maxWidth: isMobile ? 300 : 480, aspectRatio: "1/1", borderRadius: 24, overflow: "hidden", border: "2px solid rgba(167,139,250,0.4)", boxShadow: "0 40px 80px rgba(167,139,250,0.3), 0 0 60px rgba(167,139,250,0.1)", position: "relative", background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(96,165,250,0.1))" }}>
                <img src="/my1.jpg" alt="Shirish Nayaju" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;text-align:center;padding:20px"><div><div style="font-size:${isMobile?'60px':'80px'};margin-bottom:16px">👨‍💻</div><div style="font-family:'Space Mono',monospace;color:#a78bfa;font-size:14px">Your Photo</div></div></div>`; }} />
                <div className="shimmer-effect" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
                <div style={{ position: "absolute", inset: -30, borderRadius: 24, background: "radial-gradient(circle, rgba(167,139,250,0.3) 0%, transparent 60%)", filter: "blur(30px)", zIndex: -1, pointerEvents: "none", animation: "pulse 3s infinite" }} />
              </div>
            </div>
          </div>

          {!isMobile && (
            <div style={{ position: "absolute", bottom: 40, right: "6%", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#ffffff", letterSpacing: "3px" }}>SCROLL</div>
              <div style={{ width: 2, height: 60, background: "linear-gradient(to bottom, #a78bfa, transparent)", animation: "scrollLine 2s infinite" }} />
            </div>
          )}
        </section>

        {/* ABOUT */}
        <section id="about" style={{ padding: isMobile ? "60px 4%" : "100px 6%", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "20%", right: "-10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(167,139,250,0.06) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "10%", left: "-5%", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(96,165,250,0.05) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 40 : 80, alignItems: "center", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
            <div className="about-content">
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: 20, fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 11 : 12, color: "#a78bfa", letterSpacing: "1px" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#a78bfa", display: "inline-block", animation: "pulse 2s infinite" }} />
                ABOUT ME
              </div>

              <h2 className="section-title section-title-text" style={{ fontSize: isMobile ? "clamp(32px, 7vw, 42px)" : "clamp(36px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 1.1, marginBottom: 24, position: "relative" }}>
                Designer who
                <span className="gradient-text" style={{ display: "block", background: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 40%, #f472b6 70%, #a78bfa 100%)", backgroundSize: "300% 300%", animation: "gradientShift 4s ease infinite", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  codes.
                </span>
              </h2>

              <div style={{ marginBottom: 32 }}>
                <p style={{ fontSize: isMobile ? 15 : 16, lineHeight: 1.9, color: "#9090b0", marginBottom: 16, position: "relative", paddingLeft: isMobile ? 0 : 20, borderLeft: isMobile ? "none" : "2px solid rgba(167,139,250,0.3)" }}>
                  I'm a fresh BIT graduate passionate about creating digital experiences that are both visually stunning and functionally excellent. My journey started with design — I fell in love with Figma and the craft of UI/UX.
                </p>
                <p style={{ fontSize: isMobile ? 15 : 16, lineHeight: 1.9, color: "#8080a0", paddingLeft: isMobile ? 0 : 20, borderLeft: isMobile ? "none" : "2px solid rgba(167,139,250,0.15)" }}>
                  Now I'm bridging that design knowledge into development, learning <span style={{ color: "#a78bfa", fontWeight: 600 }}>React</span> and <span style={{ color: "#88CE02", fontWeight: 600 }}>GSAP</span> to bring my own designs to life. I believe the best products come from people who understand both sides.
                </p>
              </div>
<div className="stats-container" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: isMobile ? 12 : 24, maxWidth: isMobile ? "100%" : 540 }}>
  {[
    { num: "Figma", label: "Main Tool", icon: "🎨", color: "#F24E1E" },
    { num: "3+", label: "UI Projects", icon: "🚀", color: "#a78bfa" },
    { num: "∞", label: "Curiosity", icon: "✨", color: "#f472b6" },
  ].map((stat, index) => (
    <div
      key={stat.label}
      className="stat-card"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: isMobile ? "16px 12px" : "20px 16px", textAlign: "center", transition: "all 0.3s ease", position: "relative", overflow: "hidden", cursor: isMobile ? "default" : "pointer" }}
      onMouseEnter={(e) => {
        if (!isMobile) {
          gsap.to(e.currentTarget, { background: "rgba(167,139,250,0.08)", borderColor: stat.color, scale: 1.05, y: -5, duration: 0.3, ease: "power2.out" });
          const glow = e.currentTarget.querySelector(".stat-glow");
          if (glow) gsap.to(glow, { opacity: 0.6, scale: 1.5, duration: 0.5, ease: "power2.out" });
        }
      }}
      onMouseLeave={(e) => {
        if (!isMobile) {
          gsap.to(e.currentTarget, { background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.06)", scale: 1, y: 0, duration: 0.3, ease: "power2.out" });
          const glow = e.currentTarget.querySelector(".stat-glow");
          if (glow) gsap.to(glow, { opacity: 0, scale: 0.5, duration: 0.3, ease: "power2.out" });
        }
      }}
    >
      <div className="stat-glow" style={{ position: "absolute", top: "-50%", left: "-50%", width: "200%", height: "200%", background: `radial-gradient(circle, ${stat.color}22, transparent 60%)`, opacity: 0, pointerEvents: "none", transition: "opacity 0.4s ease", borderRadius: "50%" }} />
      
      <div style={{ fontSize: isMobile ? 28 : 36, marginBottom: 6, position: "relative", zIndex: 1, display: "inline-block", animation: `floatUpDown ${2 + index * 0.5}s ease-in-out infinite` }}>
        {stat.icon}
      </div>
      
      {/* Adjusted font size & added whiteSpace: "nowrap" so "Figma" fits perfectly */}
      <div 
        className="stat-number" 
        style={{ 
          fontSize: isMobile ? 20 : 24, 
          fontWeight: 800, 
          color: stat.color, 
          letterSpacing: "-1px", 
          marginBottom: 2, 
          position: "relative", 
          zIndex: 1,
          whiteSpace: "nowrap"
        }}
      >
        {stat.num}
      </div>
      
      <div style={{ fontSize: isMobile ? 11 : 12, fontFamily: "'Space Mono', monospace", color: "#606080", position: "relative", zIndex: 1, letterSpacing: "0.5px" }}>
        {stat.label}
      </div>
    </div>
  ))}
</div>

              <div style={{ marginTop: 32 }}>
                <button
                  onClick={() => scrollTo("contact")}
                  style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "linear-gradient(135deg, rgba(167,139,250,0.15), rgba(96,165,250,0.1))", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 12, padding: isMobile ? "12px 24px" : "14px 32px", color: "#f0f0ff", fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: isMobile ? 14 : 15, cursor: isMobile ? "pointer" : "none", transition: "all 0.3s ease" }}
                  onMouseEnter={(e) => { if (!isMobile) gsap.to(e.currentTarget, { background: "linear-gradient(135deg, rgba(167,139,250,0.25), rgba(96,165,250,0.2))", borderColor: "#a78bfa", scale: 1.05, duration: 0.3 }); }}
                  onMouseLeave={(e) => { if (!isMobile) gsap.to(e.currentTarget, { background: "linear-gradient(135deg, rgba(167,139,250,0.15), rgba(96,165,250,0.1))", borderColor: "rgba(167,139,250,0.3)", scale: 1, duration: 0.3 }); }}
                >
                  Let's Work Together
                  <span style={{ fontSize: "1.2em" }}>→</span>
                </button>
              </div>
            </div>

            <div ref={aboutImageRef} className="about-image about-image-wrapper" style={{ position: "relative", maxWidth: isMobile ? 400 : "none", margin: isMobile ? "0 auto" : 0 }}>
              <div className="image-container glow-border" onMouseMove={handleAboutImageMouseMove} onMouseLeave={handleAboutImageMouseLeave} style={{ position: "relative", width: "100%", aspectRatio: "4/5", borderRadius: 24, overflow: "hidden", background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(96,165,250,0.1))", border: "2px solid rgba(167,139,250,0.3)", boxShadow: "0 30px 60px rgba(167,139,250,0.2)" }}>
                <img src="/image8.png" alt="About Me" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)" }} onError={(e) => { e.target.style.display = "none"; e.target.parentElement.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;text-align:center;padding:20px;flex-direction:column"><div style="font-size:80px;margin-bottom:16px">👨‍💻</div><div style="font-family:'Space Mono',monospace;color:#505080;font-size:14px">My Photo</div></div>`; }} />
                <div className="shimmer-effect" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.05), transparent)", backgroundSize: "200% 100%", animation: "shimmer 3s infinite" }} />
                <div style={{ position: "absolute", bottom: -30, right: -30, width: isMobile ? 120 : 180, height: isMobile ? 120 : 180, borderRadius: "50%", background: "rgba(167,139,250,0.15)", filter: "blur(40px)", animation: "pulse 4s infinite" }} />
                <div style={{ position: "absolute", top: -20, left: -20, width: isMobile ? 80 : 120, height: isMobile ? 80 : 120, borderRadius: "50%", background: "rgba(96,165,250,0.1)", filter: "blur(30px)" }} />
              </div>

              <div ref={floatingCardRef} style={{ position: "absolute", bottom: isMobile ? 20 : 40, left: isMobile ? "50%" : -30, transform: isMobile ? "translateX(-50%)" : "none", background: "rgba(8,8,16,0.95)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 16, padding: isMobile ? "14px 18px" : "18px 24px", backdropFilter: "blur(20px)", boxShadow: "0 15px 40px rgba(167,139,250,0.2)", whiteSpace: "nowrap", zIndex: 2, animation: "floatUpDown 3s ease-in-out infinite", minWidth: isMobile ? "auto" : 180 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <div style={{ fontSize: isMobile ? 10 : 11, color: "#a78bfa", fontFamily: "'Space Mono', monospace", letterSpacing: "1px", marginBottom: 2, display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#88CE02", display: "inline-block", animation: "pulse 1.5s infinite" }} />
                      Currently Learning
                    </div>
                    <div style={{ fontWeight: 700, fontSize: isMobile ? 14 : 16, display: "flex", alignItems: "center", gap: 8 }}>
                      React + GSAP <span style={{ fontSize: "1.2em" }}>✨</span>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ position: "absolute", top: isMobile ? -10 : 20, right: isMobile ? -10 : -15, background: "rgba(8,8,16,0.95)", border: "1px solid rgba(167,139,250,0.4)", borderRadius: 12, padding: isMobile ? "8px 12px" : "12px 16px", backdropFilter: "blur(20px)", boxShadow: "0 10px 30px rgba(167,139,250,0.15)", zIndex: 2, display: "flex", alignItems: "center", gap: 8, animation: "floatUpDown 2.5s ease-in-out infinite 0.5s" }}>
                <span style={{ fontSize: isMobile ? 18 : 24 }}>🎯</span>
                <div>
                  <div style={{ fontSize: isMobile ? 9 : 10, color: "#8080a0", fontFamily: "'Space Mono', monospace", letterSpacing: "0.5px" }}>Focus</div>
                  <div style={{ fontWeight: 700, fontSize: isMobile ? 11 : 13, color: "#f0f0ff" }}>UI/UX </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" style={{ padding: isMobile ? "60px 4%" : "100px 6%", background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-50%", right: "-20%", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "-30%", left: "-10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

          <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", color: "#a78bfa", fontSize: isMobile ? 12 : 13, letterSpacing: "3px", marginBottom: 12, display: "flex", alignItems: "center", gap: 12 }}>
              <span>02 / SKILLS</span>
              <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg, rgba(167,139,250,0.3), transparent)", display: isMobile ? "none" : "block" }} />
            </div>

            <h2 className="section-title section-title-text" style={{ fontSize: isMobile ? "clamp(32px, 7vw, 42px)" : "clamp(36px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-2px", marginBottom: isMobile ? 32 : 48, lineHeight: 1.1 }}>
              My{" "}
              <span className="gradient-text" style={{ background: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 50%, #f472b6 100%)", backgroundSize: "200% 200%", animation: "gradientShift 3s ease infinite", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Toolkit
              </span>
            </h2>

            <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: isMobile ? 16 : 24 }}>
              {skills.map((skill, i) => (
                <div
                  key={skill.name}
                  ref={(el) => (skillsRef.current[i] = el)}
                  className="skill-card-3d"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: isMobile ? "24px" : "32px 28px", transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)", position: "relative", overflow: "hidden", cursor: isMobile ? "default" : "pointer", backdropFilter: "blur(10px)", transformStyle: "preserve-3d" }}
                  onMouseEnter={(e) => {
                    if (!isMobile) {
                      const card = e.currentTarget;
                      const glow = card.querySelector(".skill-glow");
                      gsap.to(card, { background: "rgba(167,139,250,0.1)", borderColor: skill.color, scale: 1.03, boxShadow: `0 20px 60px ${skill.color}22`, duration: 0.4, ease: "power2.out" });
                      if (glow) gsap.to(glow, { opacity: 1, scale: 1.5, duration: 0.6, ease: "power2.out" });
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isMobile) {
                      const card = e.currentTarget;
                      const glow = card.querySelector(".skill-glow");
                      gsap.to(card, { background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.08)", scale: 1, boxShadow: "none", duration: 0.4, ease: "power2.out" });
                      if (glow) gsap.to(glow, { opacity: 0, scale: 0.5, duration: 0.4, ease: "power2.out" });
                    }
                  }}
                  onMouseMove={(e) => {
                    if (!isMobile) {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = e.clientX - rect.left;
                      const y = e.clientY - rect.top;
                      const centerX = rect.width / 2;
                      const centerY = rect.height / 2;
                      const rotateX = ((y - centerY) / centerY) * -8;
                      const rotateY = ((x - centerX) / centerX) * 8;
                      gsap.to(e.currentTarget, { rotationX: rotateX, rotationY: rotateY, duration: 0.3, ease: "power2.out" });
                    }
                  }}
                >
                  <div className="skill-glow" style={{ position: "absolute", top: "-50%", right: "-50%", width: "200%", height: "200%", background: `radial-gradient(circle, ${skill.color}33, transparent 60%)`, opacity: 0, pointerEvents: "none", transition: "opacity 0.4s ease", borderRadius: "50%" }} />

                  <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 14 : 16, marginBottom: isMobile ? 16 : 20, position: "relative", zIndex: 1 }}>
                    <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ position: "absolute", width: isMobile ? 44 : 56, height: isMobile ? 44 : 56, borderRadius: "50%", border: `2px solid ${skill.color}44`, animation: "pulseRing 2s ease-in-out infinite", animationDelay: `${i * 0.3}s` }} />
                      <span style={{ fontSize: isMobile ? 28 : 36, position: "relative", zIndex: 1, display: "inline-block" }}>{skill.icon}</span>
                    </div>
                    <div>
                      <span style={{ fontWeight: 700, fontSize: isMobile ? 16 : 18, color: "#f0f0ff", display: "block", marginBottom: 2 }}>{skill.name}</span>
                      <span style={{ fontSize: isMobile ? 11 : 12, color: "#7070a0", fontFamily: "'Space Mono', monospace", letterSpacing: "0.5px" }}>Proficiency</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 20, position: "relative", zIndex: 1 }}>
                    <div style={{ position: "relative", width: isMobile ? 60 : 72, height: isMobile ? 60 : 72, flexShrink: 0 }}>
                      <svg width="100%" height="100%" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                        <circle className="skill-progress-circle" cx="50" cy="50" r="42" fill="none" stroke={skill.color} strokeWidth="6" strokeLinecap="round" strokeDasharray="263.89" strokeDashoffset="263.89" style={{ transform: "rotate(-90deg)", transformOrigin: "center", transition: "stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)" }} />
                      </svg>
                      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 14 : 16, fontWeight: 700, color: skill.color }}>
                        <span className="skill-counter">{skill.level}</span>%
                      </div>
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: isMobile ? 11 : 12, color: "#8080a0", fontFamily: "'Space Mono', monospace" }}>
                        <span>Beginner</span>
                        <span>Expert</span>
                      </div>
                      <div style={{ height: isMobile ? 4 : 5, background: "rgba(255,255,255,0.06)", borderRadius: 100, overflow: "hidden", position: "relative" }}>
                        <div className="skill-bar-fill" style={{ height: "100%", width: "0%", borderRadius: 100, background: `linear-gradient(90deg, ${skill.color}66, ${skill.color})`, boxShadow: `0 0 20px ${skill.color}44`, position: "relative" }} />
                        <div style={{ position: "absolute", top: 0, left: 0, height: "100%", width: "100%", background: `linear-gradient(90deg, transparent, ${skill.color}22, transparent)`, backgroundSize: "200% 100%", animation: "shimmer 2s infinite", pointerEvents: "none" }} />
                      </div>
                    </div>
                  </div>

                  <div style={{ position: "absolute", bottom: 12, right: 16, display: "flex", gap: 4, opacity: 0.2, zIndex: 0 }}>
                    {[...Array(4)].map((_, idx) => (
                      <span key={idx} style={{ display: "inline-block", width: 4, height: 4, borderRadius: "50%", background: skill.color, opacity: 0.3 + idx * 0.2 }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ padding: isMobile ? "60px 4%" : "100px 6%" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", color: "#a78bfa", fontSize: isMobile ? 12 : 13, letterSpacing: "3px", marginBottom: 16 }}>03 / PROJECTS</div>
            <h2 className="section-title section-title-text" style={{ fontSize: isMobile ? "clamp(32px, 7vw, 42px)" : "clamp(36px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-2px", marginBottom: isMobile ? 40 : 64, display: "flex", alignItems: "center", gap: 16 }}>
              Selected Work
              <span className="title-line" style={{ flex: 1, height: 2, background: "linear-gradient(90deg, #a78bfa, transparent)", display: isMobile ? "none" : "block", transformOrigin: "left" }} />
            </h2>
            <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: isMobile ? 24 : 28 }}>
              {projects.map((p, i) => (
                <div
                  key={p.title}
                  ref={(el) => (cardsRef.current[i] = el)}
                  onClick={() => setCaseStudyOpen(p)}
                  className="card-hover hoverable"
                  style={{ background: "rgba(35, 33, 33, 0.94)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, overflow: "hidden", cursor: "pointer", display: "block" }}
                >
                  <div className="project-image-container" style={{ height: isMobile ? 200 : 240, position: "relative", overflow: "hidden" }}>
                    <img src={p.image} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} onError={(e) => { e.target.style.display = "none"; e.target.parentElement.style.background = `linear-gradient(135deg,${p.gradient.includes("pink") ? "#ec4899,#e11d48" : p.gradient.includes("violet") ? "#8b5cf6,#6d28d9" : "#06b6d4,#2563eb"})`; e.target.parentElement.innerHTML += `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:64px">${p.emoji}</div>`; }} />
                    <div className="project-overlay">
                      <span style={{ background: "rgba(255,255,255,0.95)", color: "#7c3aed", padding: "10px 24px", borderRadius: 8, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.5px" }}>View Case Study →</span>
                    </div>
                  </div>
                  <div style={{ padding: isMobile ? "20px" : "28px" }}>
                    <h3 style={{ fontSize: isMobile ? 18 : 21, fontWeight: 700, marginBottom: 12, letterSpacing: "-0.5px", color: "#f0f0ff" }}>{p.title}</h3>
                    <p style={{ fontSize: isMobile ? 13 : 14, color: "#7070a0", lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {p.tags.map((tag) => (
                        <span key={tag} style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)", borderRadius: 6, padding: "5px 12px", fontSize: isMobile ? 11 : 12, color: "#c0b0ff", fontFamily: "'Space Mono', monospace" }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: isMobile ? "60px 4% 50px" : "120px 6% 100px", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", color: "#a78bfa", fontSize: isMobile ? 12 : 13, letterSpacing: "3px", marginBottom: 16 }}>04 / CONTACT</div>
            <h2 className="section-title section-title-text" style={{ fontSize: isMobile ? "clamp(32px, 7vw, 48px)" : "clamp(40px, 5vw, 64px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 1.1, marginBottom: 24 }}>
              Let's build something
              <span className="gradient-text" style={{ display: "block" }}>great together.</span>
            </h2>
            <p style={{ fontSize: isMobile ? 15 : 18, color: "#8080a0", lineHeight: 1.8, marginBottom: 56 }}>I'm open to internships, freelance projects, and full-time opportunities. Let's talk on WhatsApp!</p>

            <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="whatsapp-btn" style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "linear-gradient(135deg, #25D366, #128C7E)", border: "none", borderRadius: 16, padding: isMobile ? "16px 40px" : "20px 56px", color: "#fff", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: isMobile ? 16 : 18, textDecoration: "none", marginBottom: 56, width: isMobile ? "100%" : "auto", justifyContent: "center" }}>
              <span style={{ fontSize: "1.4em" }}>💬</span> Say Hello on WhatsApp →
            </a>

            <div className="contact-links" style={{ display: "flex", justifyContent: "center", gap: isMobile ? 20 : 36, flexWrap: "wrap", marginBottom: 32 }}>
              {[
                { name: "GitHub", icon: "💻", link: socialLinks.github },
                { name: "LinkedIn", icon: "💼", link: socialLinks.linkedin },
                { name: "Instagram", icon: "📸", link: socialLinks.instagram },
                { name: "Facebook", icon: "👥", link: socialLinks.facebook },
                { name: "Gmail", icon: "📧", link: socialLinks.gmail },
              ].map((social) => (
                <a key={social.name} href={social.link} target="_blank" rel="noopener noreferrer" className="social-link" style={{ fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 13 : 14, color: "#8080b0", textDecoration: "none", letterSpacing: "1px" }}>
                  <span style={{ fontSize: "1.2em" }}>{social.icon}</span> {social.name}
                </a>
              ))}
            </div>

            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 12 : 13, color: "#606080", marginTop: 16 }}>
              Or email me at{" "}
              <a href={socialLinks.gmail} style={{ color: "#a78bfa", textDecoration: "none", borderBottom: "1px dashed rgba(167,139,250,0.5)" }}>Shirishnayaju@gmail.com</a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ padding: isMobile ? "24px 4%" : "32px 6%", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center", flexDirection: isMobile ? "column" : "row", gap: isMobile ? 16 : 0 }}>
          <div style={{ fontWeight: 800, fontSize: isMobile ? 16 : 18, background: "linear-gradient(135deg, #a78bfa, #60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Shirish Nayaju.</div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 11 : 12, color: "#505070" }}>Built with ❤️ using React + GSAP · {new Date().getFullYear()}</div>
        </footer>
      </div>

      {/* CASE STUDY MODAL */}
      {caseStudyOpen && (
        <div
          onClick={() => setCaseStudyOpen(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            background: "rgba(4,4,10,0.85)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? "16px" : "40px",
            overflowY: "auto",
            cursor: "auto",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#0d0d1a",
              border: "1px solid rgba(167,139,250,0.3)",
              borderRadius: 24,
              maxWidth: 800,
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: isMobile ? "24px" : "40px",
              position: "relative",
              animation: "modalIn 0.35s ease",
            }}
          >
            <button
              onClick={() => setCaseStudyOpen(null)}
              aria-label="Close case study"
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                background: "rgba(167,139,250,0.15)",
                border: "1px solid rgba(167,139,250,0.3)",
                borderRadius: 10,
                color: "#f0f0ff",
                width: 36,
                height: 36,
                cursor: "pointer",
                fontSize: 16,
                fontFamily: "'Syne', sans-serif",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✕
            </button>

            <div style={{ fontFamily: "'Space Mono', monospace", color: "#a78bfa", fontSize: 12, letterSpacing: "3px", marginBottom: 12 }}>
              CASE STUDY
            </div>
            <h3 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 800, color: "#f5f3f9", letterSpacing: "-1px", marginBottom: 16, paddingRight: 40, lineHeight: 1.15 }}>
              {caseStudyOpen.title}
            </h3>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
              {[caseStudyOpen.caseStudy.role, caseStudyOpen.caseStudy.timeline, caseStudyOpen.caseStudy.type].map((m) => (
                <span key={m} style={{ background: "rgba(245, 244, 247, 0.1)", border: "1px solid rgba(167,139,250,0.2)", borderRadius: 6, padding: "5px 12px", fontSize: 12, color: "#f6f6f8", fontFamily: "'Space Mono', monospace" }}>{m}</span>
              ))}
            </div>

            <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: 32, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}>
              <img src={caseStudyOpen.image} alt={caseStudyOpen.title} style={{ width: "100%", display: "block" }} />
            </div>

            <h4 style={{ color: "#a78bfa", fontFamily: "'Space Mono', monospace", fontSize: 13, letterSpacing: "2px", marginBottom: 10 }}>THE PROBLEM</h4>
            <p style={{ color: "#ebebed", lineHeight: 1.8, marginBottom: 32, fontSize: isMobile ? 14 : 15 }}>{caseStudyOpen.caseStudy.problem}</p>

            <h4 style={{ color: "#a78bfa", fontFamily: "'Space Mono', monospace", fontSize: 13, letterSpacing: "2px", marginBottom: 10 }}>THE PROCESS</h4>
            <ul style={{ color: "#f1f1f5", lineHeight: 1.9, marginBottom: 32, paddingLeft: 20, fontSize: isMobile ? 14 : 15 }}>
              {caseStudyOpen.caseStudy.process.map((step, idx) => (
                <li key={idx} style={{ marginBottom: 8 }}>{step}</li>
              ))}
            </ul>

            <h4 style={{ color: "#a78bfa", fontFamily: "'Space Mono', monospace", fontSize: 13, letterSpacing: "2px", marginBottom: 10 }}>OUTCOME</h4>
            <p style={{ color: "#f3f3f8", lineHeight: 1.8, marginBottom: 32, fontSize: isMobile ? 14 : 15 }}>{caseStudyOpen.caseStudy.outcome}</p>

            <h4 style={{ color: "#a78bfa", fontFamily: "'Space Mono', monospace", fontSize: 13, letterSpacing: "2px", marginBottom: 10 }}>WHAT I LEARNED</h4>
            <p style={{ color: "#f1f1f9", lineHeight: 1.8, marginBottom: 36, fontSize: isMobile ? 14 : 15 }}>{caseStudyOpen.caseStudy.learnings}</p>

            <a
              href={caseStudyOpen.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "linear-gradient(135deg, #7c3aed, #6d28d9)", borderRadius: 12, padding: "14px 28px", color: "#fff", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, textDecoration: "none", position: "relative", overflow: "hidden" }}
            >
              Open Figma Prototype →
            </a>
          </div>
        </div>
      )}
    </>
  );
}