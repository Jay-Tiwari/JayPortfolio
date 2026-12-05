/**
 * =========================================================================
 * JAY TIWARI — EDITORIAL PORTFOLIO JAVASCRIPT CONTROLLER
 * Architecture: Vanilla JavaScript (ES6+) with GSAP & ScrollTrigger
 * 
 * Capabilities:
 * - GSAP ScrollTrigger Pinned Hero Animation (Phase 1 -> Phase 4 Timeline)
 * - Three-column synchronized reveals (left content & right content)
 * - Centered photograph pinned without obstruction or drift
 * - Graceful fade-and-reveal animations (opacity 0->1, blur 4px->0, y 15px->0)
 * - Smooth reverse animation upon upward scrolling
 * - Transparent navbar with scroll blur & active link tracking
 * - Mobile responsive navigation drawer
 * - Interactive Project Details modal dialog with full specs
 * - Genuine contact form validation & API routing with explicit configuration alerts
 * - Automatically updated footer copyright year & back-to-top scrolling
 * =========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Update footer year dynamically
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Initialize navigation behavior
  initNavigation();

  // Initialize GSAP Pinned Hero Story Sequence
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    initPinnedHeroSequence();
    initScrollReveals();
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  } else {
    console.warn('GSAP or ScrollTrigger library failed to load from CDN.');
  }

  // Initialize Projects modal dialog
  initProjectModals();

  // Initialize functional contact form handling
  initContactForm();

  // Initialize back to top button
  initBackToTop();

  // Initialize subtle 3D portrait parallax & lighting
  init3DPortrait();
});

/* =========================================================================
   1. PINNED HERO SCROLL SEQUENCE (PHASES 1 TO 4)
   ========================================================================= */
function initPinnedHeroSequence() {
  const heroSection = document.getElementById('heroScrollSection');
  const pinContainer = document.getElementById('heroPinContainer');
  const progressBar = document.getElementById('progressBar');
  
  // Phase elements
  const initialOverlay = document.getElementById('initialOverlay');
  const scrollIndicator = document.getElementById('scrollIndicator');
  const profileFrame = document.getElementById('profileFrame');
  
  // Left Column Story Panels
  const panelIntroLeft = document.getElementById('panelIntroLeft');
  const panelDetailsLeft = document.getElementById('panelDetailsLeft');
  
  // Right Column Story Panels
  const panelIntroRight = document.getElementById('panelIntroRight');
  const panelDetailsRight = document.getElementById('panelDetailsRight');

  if (!heroSection || !pinContainer || !profileFrame) return;

  const mm = gsap.matchMedia();

  // Desktop / Laptop / Tablet Pinned Animation (>= 768px)
  mm.add('(min-width: 768px)', () => {
    // Initial setup: ensure panels start hidden with subtle downward offset and soft blur
    gsap.set([panelIntroLeft, panelIntroRight, panelDetailsLeft, panelDetailsRight], {
      opacity: 0,
      y: 15,
      filter: 'blur(4px)',
      pointerEvents: 'none'
    });

    // Set initial overlay to fully visible
    gsap.set(initialOverlay, { opacity: 1, y: 0, filter: 'none' });
    gsap.set(scrollIndicator, { opacity: 1, y: 0 });
    gsap.set(profileFrame, { scale: 1, opacity: 1 });

    // Master Timeline with single pinned ScrollTrigger instance
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: '+=2000',
        pin: true,
        pinSpacing: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressBar) {
            gsap.set(progressBar, { scaleX: self.progress });
          }
        }
      }
    });

    /**
     * PHASE 1 -> PHASE 2:
     * - Initial centered text ("JAY TIWARI / SOFTWARE DEVELOPER") fades out upward
     * - Scroll indicator fades out downward
     * - Profile photograph slightly scales down into its refined framed scale
     * - Introduction reveals on the left (opacity 0->1, blur 4px->0, y 15px->0)
     * - Technical skills reveal on the right (opacity 0->1, blur 4px->0, y 15px->0)
     * - Photograph remains stationary and centered in its dedicated center column
     */
    heroTl
      // Fade out initial overlay (using yPercent so CSS translate(-50%,-50%) isn't disrupted)
      .to(initialOverlay, {
        opacity: 0,
        yPercent: -8,
        filter: 'blur(3px)',
        duration: 0.8,
        ease: 'power2.out'
      }, 0)
      // Fade out scroll indicator
      .to(scrollIndicator, {
        opacity: 0,
        y: 10,
        duration: 0.5,
        ease: 'power2.in'
      }, 0)
      // Increase photo size & center the 3-col grid vertically when scrolling starts
      .to('.hero-three-col-grid', {
        y: -55,
        duration: 1,
        ease: 'power2.out'
      }, 0)
      .to(profileFrame, {
        scale: 1.24,
        duration: 1,
        ease: 'power2.out'
      }, 0)
      // Reveal Phase 2 Left (Intro) & Right (Skills)
      .fromTo([panelIntroLeft, panelIntroRight], 
        { opacity: 0, y: 15, filter: 'blur(4px)', pointerEvents: 'none' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)', 
          pointerEvents: 'auto', 
          duration: 0.9, 
          stagger: 0.12, 
          ease: 'power2.out' 
        },
        0.7
      )
      // Phase 2 Hold duration so the reader can absorb the content
      .to({}, { duration: 0.9 })

      /**
       * PHASE 2 -> PHASE 3:
       * - Previous content disappears gracefully (opacity 1->0, blur 0->3px, y 0->-10px)
       * - Profile details appear in its place:
       *   * Education & internship on the left
       *   * Technical skills (database, tools, architecture) on the right
       * - Photograph remains centered and stationary
       */
      .to([panelIntroLeft, panelIntroRight], {
        opacity: 0,
        y: -10,
        filter: 'blur(3px)',
        pointerEvents: 'none',
        duration: 0.6,
        ease: 'power2.in'
      })
      .fromTo([panelDetailsLeft, panelDetailsRight],
        { opacity: 0, y: 15, filter: 'blur(4px)', pointerEvents: 'none' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)', 
          pointerEvents: 'auto', 
          duration: 0.9, 
          stagger: 0.12, 
          ease: 'power2.out' 
        }
      )
      // Phase 3 Hold duration
      .to({}, { duration: 1.0 })

      /**
       * PHASE 4: TRANSITION & RELEASE
       * - Phase 3 content fades away gracefully (opacity 1->0, blur 0->3px, y 0->-10px)
       * - Photograph subtly scales down and fades into the background
       * - Pinned hero releases cleanly into the Projects section
       */
      .to([panelDetailsLeft, panelDetailsRight], {
        opacity: 0,
        y: -10,
        filter: 'blur(3px)',
        pointerEvents: 'none',
        duration: 0.7,
        ease: 'power2.in'
      })
      .to(profileFrame, {
        scale: 0.88,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.in'
      }, '<');

    // Clean teardown when resizing below 900px
    return () => {
      heroTl.kill();
    };
  });

  // Mobile Clean State (< 768px)
  mm.add('(max-width: 767px)', () => {
    // Reset any styles on elements
    gsap.set([panelIntroLeft, panelIntroRight, panelDetailsLeft, panelDetailsRight], {
      clearProps: 'all'
    });
    if (progressBar) {
      gsap.set(progressBar, { scaleX: 1 });
    }
  });
}

/* =========================================================================
   2. SCROLL REVEALS FOR POST-HERO SECTIONS
   ========================================================================= */
function initScrollReveals() {
  // Animate Section Headers and Project Cards subtly when entering viewport
  const projectCards = document.querySelectorAll('.project-editorial-card');
  projectCards.forEach((card, index) => {
    gsap.fromTo(card, 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  const timelineEntries = document.querySelectorAll('.timeline-entry');
  timelineEntries.forEach((entry) => {
    gsap.fromTo(entry,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: entry,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  const scrollReveals = document.querySelectorAll('.reveal-on-scroll');
  scrollReveals.forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
}

/* =========================================================================
   3. NAVIGATION BAR (SCROLL BLUR, ACTIVE INDICATOR, MOBILE DRAWER)
   ========================================================================= */
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const projectsSection = document.getElementById('projects');
  const toggleBtn = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
  const sections = document.querySelectorAll('section[id], body#top');

  // Show navbar from the start on mobile (< 768px); on desktop, show only after Projects appears
  function updateHeaderVisibility() {
    if (!header || !projectsSection) return;
    if (window.innerWidth < 768) {
      header.classList.add('visible');
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      return;
    }

    const projectsTop = projectsSection.getBoundingClientRect().top;
    if (projectsTop <= 140) {
      header.classList.add('visible', 'scrolled');
    } else {
      header.classList.remove('visible', 'scrolled');
      if (mobileMenu && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      }
    }
  }

  window.addEventListener('scroll', () => {
    updateHeaderVisibility();
    updateActiveNavLink();
  }, { passive: true });

  updateHeaderVisibility();

  // Mobile menu toggle
  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        mobileMenu.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      } else {
        mobileMenu.classList.add('open');
        toggleBtn.setAttribute('aria-expanded', 'true');
        mobileMenu.setAttribute('aria-hidden', 'false');
      }
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // Active section tracking during scroll
  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 200;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}` || (id === 'heroScrollSection' && (href === '#top' || href === '#about'))) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }
}

/* =========================================================================
   4. PROJECT DETAILS MODAL DIALOG
   ========================================================================= */
const projectDataStore = {
  'port-management-system': {
    title: 'Port Management System',
    description: 'An enterprise maritime operations and logistics portal architected using Java, JSP, and MySQL following the MVC design pattern. The platform coordinates ship arrivals, customs manifests, berth allocations, and container handling pipelines without scheduling deadlocks.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Role-based secure authentication & session management for harbor authorities',
      'Real-time vessel scheduling, arrival manifests, and cargo inventory',
      'Automated dock & berth allocation algorithms to minimize turnaround delays',
      'Database transactional safety and audit-compliant logging'
    ],
    technologies: ['Java', 'JSP', 'Servlets', 'MySQL', 'MVC Architecture', 'Bootstrap'],
    githubUrl: 'https://github.com/Jay-Tiwari/Port-Management-ERP',
    liveUrl: ''
  },
  'apni-kheti': {
    title: 'Apni Kheti',
    description: 'A socio-economic agritech platform bridging regional agricultural producers directly with grain mandis and verified buyers. Eliminates predatory middlemen by providing automated mandi slot booking, digital tokens, and instant transparent payouts.',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Farmer onboarding with vernacular UI support & SMS notifications',
      'Online mandi slot booking system preventing physical market congestion',
      'Digital queue token tracking with live status updates',
      'PostgreSQL database integration via Supabase for real-time order processing'
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
    githubUrl: 'https://github.com/jaytiwari/apni-kheti',
    liveUrl: 'https://apni-kheti-demo.vercel.app'
  },
  'scamshield': {
    title: 'ScamShield',
    description: 'An AI-powered job and internship security scanner developed to protect early-career students. Inspects questionable offer letters, recruiter domains, and placement listings to detect fraudulent fee demands and deceptive hiring patterns.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    features: [
      'URL and recruiter email DNS authenticity verification',
      'NLP-powered job description text analysis identifying extortion markers',
      'Scam vulnerability scoring with clear risk breakdowns and citations',
      'Crowdsourced fraudulent employer blacklist directory'
    ],
    technologies: ['React.js', 'Node.js', 'Python / NLP Model', 'MongoDB', 'REST APIs'],
    githubUrl: 'https://github.com/jaytiwari/scamshield',
    liveUrl: ''
  },
  'ingenios': {
    title: 'Ingenios',
    description: 'A MERN-stack collaborative peer-to-peer knowledge exchange platform for developers and university students. Enables reciprocal barter learning—teach a peer Java in exchange for learning React through milestone tracking and verified skill credentials.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Dynamic user profiles categorizing "Can Teach" and "Want to Learn"',
      'Bi-directional skill matching algorithm pairing complementary learners',
      'Milestone scheduling and progress checkpoints',
      'Community peer reviews and verified proof submissions'
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io'],
    githubUrl: 'https://github.com/Jay-Tiwari/Ingenios',
    liveUrl: 'https://ingenios.vercel.app/'
  }
};

function initProjectModals() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const triggerButtons = document.querySelectorAll('.open-modal-trigger');

  if (!modal) return;

  triggerButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectKey = btn.getAttribute('data-project-ref');
      openModal(projectKey);
    });
  });

  function openModal(projectKey) {
    const data = projectDataStore[projectKey];
    if (!data) return;

    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalImg').src = data.image;
    document.getElementById('modalImg').alt = `${data.title} preview screenshot`;
    document.getElementById('modalDesc').textContent = data.description;

    // Populate highlights
    const featuresContainer = document.getElementById('modalFeatures');
    featuresContainer.innerHTML = data.features.map(f => `
      <div class="modal-feature-item">
        <span class="check">✓</span>
        <span>${f}</span>
      </div>
    `).join('');

    // Populate technology pills
    const techContainer = document.getElementById('modalTech');
    techContainer.innerHTML = data.technologies.map(t => `
      <span>${t}</span>
    `).join('');

    // Buttons
    const ghBtn = document.getElementById('modalGithubBtn');
    if (data.githubUrl) {
      ghBtn.href = data.githubUrl;
      ghBtn.style.display = 'inline-flex';
    } else {
      ghBtn.style.display = 'none';
    }

    const liveBtn = document.getElementById('modalLiveBtn');
    if (data.liveUrl) {
      liveBtn.href = data.liveUrl;
      liveBtn.style.display = 'inline-flex';
    } else {
      liveBtn.style.display = 'none';
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* =========================================================================
   5. FUNCTIONAL CONTACT FORM (WITH EXPLICIT CONFIGURATION SAFEGUARD)
   ========================================================================= */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitBtn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // Client-side validation
    if (!name || !email || !message) {
      showAlert('Please fill in all required fields (Name, Email, Message).', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showAlert('Please enter a valid email address.', 'error');
      return;
    }

    // Configurable endpoint check
    const endpoint = form.getAttribute('data-endpoint') || '';
    const isPlaceholderEndpoint = !endpoint || endpoint.includes('placeholder') || endpoint.includes('localhost');

    // If endpoint is unconfigured or a placeholder, do NOT falsely claim success.
    // Explicitly notify the user that configuration is required, while offering direct mailto.
    if (isPlaceholderEndpoint) {
      showAlert(
        `Backend Form Endpoint Unconfigured: To transmit messages directly, configure your Formspree/Formcarry/Getform API URL in the form's 'data-endpoint' attribute. Alternatively, reach out directly at jaytiwari.sphs@gmail.com.`,
        'warning'
      );
      return;
    }

    // When an actual endpoint is present, transmit via fetch
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>TRANSMITTING...</span>`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ name, email, message })
      });

      if (response.ok) {
        showAlert('Thank you, your message has been sent successfully! I will reply shortly.', 'success');
        form.reset();
      } else {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Submission service returned an error status.');
      }
    } catch (err) {
      showAlert(`Submission Failed: ${err.message}. Please send an email directly to jaytiwari.sphs@gmail.com.`, 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <span>SEND MESSAGE</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
      `;
    }
  });

  function showAlert(msg, type) {
    if (!alertBox) return;
    alertBox.textContent = msg;
    alertBox.className = `form-alert alert-${type}`;
    alertBox.style.display = 'block';
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

/* =========================================================================
   6. BACK TO TOP BUTTON
   ========================================================================= */
function initBackToTop() {
  const btn = document.getElementById('btnBackToTop');
  if (btn) {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* =========================================================================
   7. SUBTLE 3D PORTRAIT PARALLAX & LIGHTING
   Targets .profile-frame-inner so it never conflicts with GSAP on #profileFrame
   ========================================================================= */
function init3DPortrait() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const frameInner = document.querySelector('.profile-frame-inner');
  if (!frameInner) return;

  let targetRx = 2;
  let targetRy = -5;
  let currentRx = 2;
  let currentRy = -5;
  let targetLx = 30;
  let targetLy = 20;
  let currentLx = 30;
  let currentLy = 20;
  let rafId = null;

  function animate() {
    currentRx += (targetRx - currentRx) * 0.08;
    currentRy += (targetRy - currentRy) * 0.08;
    currentLx += (targetLx - currentLx) * 0.08;
    currentLy += (targetLy - currentLy) * 0.08;

    frameInner.style.transform = `rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg) translateZ(16px)`;
    frameInner.style.setProperty('--light-x', `${currentLx.toFixed(1)}%`);
    frameInner.style.setProperty('--light-y', `${currentLy.toFixed(1)}%`);

    if (
      Math.abs(targetRx - currentRx) > 0.01 ||
      Math.abs(targetRy - currentRy) > 0.01
    ) {
      rafId = requestAnimationFrame(animate);
    } else {
      rafId = null;
    }
  }

  function startLoop() {
    if (!rafId) {
      rafId = requestAnimationFrame(animate);
    }
  }

  window.addEventListener('mousemove', (e) => {
    const nx = (e.clientX / window.innerWidth) - 0.5;
    const ny = (e.clientY / window.innerHeight) - 0.5;

    targetRy = nx * 16;
    targetRx = -ny * 14;
    targetLx = 50 + nx * 60;
    targetLy = 50 + ny * 60;
    startLoop();
  }, { passive: true });

  // Apply initial subtle 3D pose
  frameInner.style.transform = `rotateX(${currentRx}deg) rotateY(${currentRy}deg) translateZ(16px)`;
}
