/**
 * =========================================================================
 * APLIKASI UTAMA (MAIN.JS) - AZ-ZAHRA PUTRI
 * =========================================================================
 * Berisi logika interaksi UI:
 *  - Theme Engine (Light, Dark, System + LocalStorage)
 *  - Nav Link Click Langsung ke Target (Tanpa animasi satu-satu melewati section lain)
 *  - Animasi Scroll Blur-Reveal dengan IntersectionObserver
 *  - Drag-to-Scroll Physics pada galeri proyek & sertifikasi
 *  - Modal Viewer Sertifikat & PDF Interaktif
 *  - Mobile Navigation Drawer Toggle
 *  - Copy email to clipboard with responsive toast feedback
 */

(function () {
  'use strict';

  // -----------------------------------------------------------------------
  // 1. SISTEM PEMILIH TEMA (LIGHT, DARK, SYSTEM DENGAN LOCALSTORAGE)
  // -----------------------------------------------------------------------
  const STORAGE_KEY = 'theme_preference';
  const rootHtml = document.documentElement;
  const themeMenuBtn = document.getElementById('theme-menu-btn');
  const themeDropdownMenu = document.getElementById('theme-dropdown-menu');
  const themeActiveIconContainer = document.getElementById('theme-active-icon');
  const themeOptions = document.querySelectorAll('.theme-option');

  const icons = {
    light: `<svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`,
    dark: `<svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>`,
    system: `<svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>`
  };

  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(preference) {
    const effectiveTheme = preference === 'system' ? getSystemTheme() : preference;
    
    if (effectiveTheme === 'dark') {
      rootHtml.classList.add('dark');
    } else {
      rootHtml.classList.remove('dark');
    }

    // Perbarui icon switcher tombol
    if (themeActiveIconContainer && icons[preference]) {
      themeActiveIconContainer.innerHTML = icons[preference];
    }

    // Tandai opsi aktif pada dropdown
    themeOptions.forEach(opt => {
      const val = opt.getAttribute('data-theme-value');
      const checkIcon = opt.querySelector('.check-icon');
      if (val === preference) {
        if (checkIcon) checkIcon.classList.remove('opacity-0');
        opt.classList.add('font-bold', 'text-accent-indigo', 'dark:text-violet-400');
      } else {
        if (checkIcon) checkIcon.classList.add('opacity-0');
        opt.classList.remove('font-bold', 'text-accent-indigo', 'dark:text-violet-400');
      }
    });
  }

  function setTheme(preference) {
    localStorage.setItem(STORAGE_KEY, preference);
    applyTheme(preference);
  }

  // Inisialisasi tema saat pertama kali dijalankan
  const savedTheme = localStorage.getItem(STORAGE_KEY) || 'system';
  applyTheme(savedTheme);

  // Dengarkan perubahan preferensi skema warna OS secara langsung
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const currentSaved = localStorage.getItem(STORAGE_KEY) || 'system';
    if (currentSaved === 'system') {
      applyTheme('system');
    }
  });

  // Toggle Dropdown Menu Tema
  if (themeMenuBtn && themeDropdownMenu) {
    themeMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = themeDropdownMenu.classList.contains('hidden');
      themeDropdownMenu.classList.toggle('hidden', !isHidden);
      themeMenuBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });

    themeOptions.forEach(option => {
      option.addEventListener('click', () => {
        const val = option.getAttribute('data-theme-value');
        setTheme(val);
        themeDropdownMenu.classList.add('hidden');
        themeMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!themeMenuBtn.contains(e.target) && !themeDropdownMenu.contains(e.target)) {
        themeDropdownMenu.classList.add('hidden');
        themeMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }


  // -----------------------------------------------------------------------
  // 2. NAV LINK CLICK, CUSTOM SMOOTH SCROLL & SLIDING PILL INDICATOR
  // -----------------------------------------------------------------------
  let isNavClicking = false;
  let targetSectionId = null;
  let currentActiveHref = '';
  let scrollAnimId = null;
  let cancelManualScrollHandler = null;
  let cachedSectionOffsets = [];

  const navIndicator = document.getElementById('nav-pill-indicator');
  const desktopNav = document.getElementById('desktop-nav');

  function cancelSmoothScroll() {
    if (scrollAnimId !== null) {
      cancelAnimationFrame(scrollAnimId);
      scrollAnimId = null;
    }
    if (cancelManualScrollHandler) {
      window.removeEventListener('wheel', cancelManualScrollHandler);
      window.removeEventListener('touchstart', cancelManualScrollHandler);
      cancelManualScrollHandler = null;
    }
  }

  function updateSectionOffsets() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    cachedSectionOffsets = Array.from(sections).map(sec => ({
      id: sec.id,
      top: sec.getBoundingClientRect().top + scrollY
    }));
  }

  function endNavClickLock() {
    isNavClicking = false;
    document.body.removeAttribute('data-nav-scrolling');
    if (targetSectionId) {
      setActiveNavLink(`#${targetSectionId}`, true);
      targetSectionId = null;
    }
    if (window.refreshScrollReveal) {
      window.refreshScrollReveal();
    }
  }

  function smoothScrollTo(targetY, onComplete) {
    cancelSmoothScroll();

    const startY = window.pageYOffset || document.documentElement.scrollTop;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clampedTargetY = Math.max(0, Math.min(targetY, maxScroll));
    const distance = clampedTargetY - startY;

    if (Math.abs(distance) < 2) {
      window.scrollTo({ top: clampedTargetY, behavior: 'auto' });
      if (onComplete) onComplete();
      return;
    }

    document.body.setAttribute('data-nav-scrolling', 'true');

    // Durasi proporsional dengan kurva easeInOutSine agar gerakan di semua jarak tetap halus dan stabil
    const duration = Math.min(950, Math.max(460, 320 + Math.abs(distance) * 0.19));
    let startTime = null;

    // Jika user menggulir manual saat animasi berlangsung, hentikan segera agar responsif
    cancelManualScrollHandler = () => {
      cancelSmoothScroll();
      endNavClickLock();
    };
    window.addEventListener('wheel', cancelManualScrollHandler, { passive: true, once: true });
    window.addEventListener('touchstart', cancelManualScrollHandler, { passive: true, once: true });

    // easeInOutSine: puncak kecepatan paling landai sehingga bebas stutter/jumping di layar 60Hz maupun 120Hz
    function easeInOutSine(t) {
      return -(Math.cos(Math.PI * t) - 1) / 2;
    }

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutSine(progress);

      window.scrollTo({ top: startY + distance * eased, behavior: 'auto' });

      if (progress < 1) {
        scrollAnimId = requestAnimationFrame(step);
      } else {
        window.scrollTo({ top: clampedTargetY, behavior: 'auto' });
        cancelSmoothScroll();
        if (onComplete) onComplete();
      }
    }

    scrollAnimId = requestAnimationFrame(step);
  }

  function updateNavPill(targetLink) {
    if (!navIndicator || !desktopNav || !targetLink) return;

    // Pastikan link terlihat dan memiliki dimensi pada layar desktop
    const width = targetLink.offsetWidth;
    const height = targetLink.offsetHeight;
    if (width === 0 || height === 0) return;

    const left = targetLink.offsetLeft;
    const top = targetLink.offsetTop;

    navIndicator.style.width = `${width}px`;
    navIndicator.style.height = `${height}px`;
    navIndicator.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    navIndicator.style.opacity = '1';
  }

  function setActiveNavLink(activeHref, force = false) {
    if (!force && currentActiveHref === activeHref) return;
    currentActiveHref = activeHref;

    const navLinks = document.querySelectorAll('.nav-link');
    let targetLink = null;

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === activeHref) {
        link.setAttribute('data-active', 'true');
        targetLink = link;
      } else {
        link.removeAttribute('data-active');
      }
    });

    if (targetLink) {
      updateNavPill(targetLink);
    }
  }

  function setupDirectNavJumps() {
    const allAnchorLinks = document.querySelectorAll('a[href^="#"]');

    allAnchorLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.length <= 1) return;
      const targetId = href.substring(1);
      if (!document.getElementById(targetId)) return;

      link.addEventListener('click', (e) => {
        const targetSection = document.getElementById(targetId);
        if (!targetSection) return;

        e.preventDefault();

        // 1. Kunci scroll spy agar pill indikator meluncur mulus langsung ke target tanpa bolak-balik
        isNavClicking = true;
        targetSectionId = targetId;

        // 2. Luncurkan pill indikator langsung ke link yang dituju (tanpa memicu Tailwind MutationObserver)
        setActiveNavLink(href, true);

        // 3. Pastikan konten di section target tampil sebelum bergulir
        targetSection.querySelectorAll('.scroll-blur-reveal').forEach(el => {
          el.setAttribute('data-revealed', 'true');
        });
        targetSection.setAttribute('data-revealed', 'true');

        // 4. Tutup mobile drawer jika sedang terbuka
        closeMobileDrawer();

        // 5. Hitung target offset & jalankan smooth scroll 60/120fps
        const navbar = document.getElementById('navbar');
        const navHeight = navbar ? navbar.offsetHeight : 80;
        const targetOffsetTop = targetId === 'home'
          ? 0
          : Math.max(0, targetSection.getBoundingClientRect().top + window.pageYOffset - navHeight - 12);

        smoothScrollTo(targetOffsetTop, () => {
          endNavClickLock();
        });
      });
    });

    // Sesuaikan posisi pill indikator & cache section jika jendela browser di-resize
    window.addEventListener('resize', () => {
      updateSectionOffsets();
      if (window.innerWidth >= 1024) {
        closeMobileDrawer();
        const activeEl = document.querySelector('.nav-link[data-active="true"]') || document.querySelector('.nav-link[href="#home"]');
        if (activeEl) {
          updateNavPill(activeEl);
        }
      }
    });

    // Inisialisasi pill & offset saat dokumen selesai dimuat
    window.addEventListener('load', () => {
      updateSectionOffsets();
      const initialHash = window.location.hash || '#home';
      setActiveNavLink(initialHash, true);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        updateSectionOffsets();
        const activeEl = document.querySelector('.nav-link[data-active="true"]') || document.querySelector('.nav-link[href="#home"]');
        if (activeEl) updateNavPill(activeEl);
      });
    }

    requestAnimationFrame(() => {
      updateSectionOffsets();
      const initialHash = window.location.hash || '#home';
      setActiveNavLink(initialHash, true);
    });
  }


  // -----------------------------------------------------------------------
  // 3. ANIMASI SCROLL REVEAL DENGAN INTERSECTION OBSERVER
  // -----------------------------------------------------------------------
  function initScrollBlurReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.scroll-blur-reveal').forEach(el => el.setAttribute('data-revealed', 'true'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      // Hindari memicu animasi kartu di tengah jalan saat loncat antar menu navbar
      if (isNavClicking) return;

      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-revealed', 'true');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -20px 0px',
      threshold: 0.05
    });

    const observeElements = () => {
      document.querySelectorAll('.scroll-blur-reveal:not([data-revealed="true"])').forEach(el => {
        observer.unobserve(el);
        observer.observe(el);
      });
      updateSectionOffsets();
    };

    observeElements();
    window.refreshScrollReveal = observeElements;
  }


  // -----------------------------------------------------------------------
  // 4. ACTIVE NAVIGATION LINK SAAT USER MENGGULIR HALAMAN SECARA MANUAL
  // -----------------------------------------------------------------------
  function getActiveSectionId() {
    if (!cachedSectionOffsets.length) {
      updateSectionOffsets();
    }
    if (!cachedSectionOffsets.length) return '';

    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // 1. Jika sudah mentok di bagian paling bawah halaman -> Kunci ke Contact
    if (scrollY + windowHeight >= docHeight - 70) {
      return 'contact';
    }

    // 2. Jika masih di bagian paling atas halaman -> Kunci ke Home
    if (scrollY < 100) {
      return 'home';
    }

    // 3. Tentukan section aktif dengan titik probe di 32% tinggi viewport (tanpa layout reflow!)
    const probeY = scrollY + (windowHeight * 0.32);

    let currentId = cachedSectionOffsets[0].id;
    for (let i = 0; i < cachedSectionOffsets.length; i++) {
      if (probeY >= cachedSectionOffsets[i].top) {
        currentId = cachedSectionOffsets[i].id;
      } else {
        break;
      }
    }

    return currentId;
  }

  function initScrollSpy() {
    let ticking = false;

    window.addEventListener('scroll', () => {
      // Saat program sedang menganimasikan perpindahan navbar, biarkan selesai tanpa interupsi
      if (isNavClicking) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const activeSecId = getActiveSectionId();
          if (activeSecId) {
            setActiveNavLink(`#${activeSecId}`);
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }


  // -----------------------------------------------------------------------
  // 5. CLICK-AND-DRAG SCROLL UNTUK GALERI PROYEK & SERTIFIKASI (CLEAN)
  // -----------------------------------------------------------------------
  function setupDragScroll(trackId) {
    const slider = document.getElementById(trackId);
    if (!slider) return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let hasDragged = false;
    const threshold = 6;

    slider.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDown = true;
      hasDragged = false;
      startX = e.clientX;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const x = e.clientX;
      const walk = (x - startX) * 1.5;

      if (Math.abs(walk) > threshold) {
        if (!hasDragged) {
          hasDragged = true;
          slider.classList.add('is-dragging');
          try {
            slider.setPointerCapture(e.pointerId);
          } catch (_) {}
        }
        slider.scrollLeft = scrollLeft - walk;
      }
    });

    const endDrag = (e) => {
      if (!isDown) return;
      isDown = false;
      slider.classList.remove('is-dragging');
      if (e && e.pointerId) {
        try {
          slider.releasePointerCapture(e.pointerId);
        } catch (_) {}
      }
      setTimeout(() => {
        hasDragged = false;
      }, 60);
    };

    slider.addEventListener('pointerup', endDrag);
    slider.addEventListener('pointercancel', endDrag);
    slider.addEventListener('mouseleave', () => {
      if (isDown) endDrag();
    });

    slider.addEventListener('click', (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  function initDragScroll() {
    setupDragScroll('projects-track');
    setupDragScroll('certificates-track');
  }


  // -----------------------------------------------------------------------
  // 6. MODAL POPUP PREVIEW SERTIFIKAT & PDF VIEWER
  // -----------------------------------------------------------------------
  function initCertificateModal() {
    const modal = document.getElementById('cert-pdf-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    if (!modal) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.closeCertModal();
      });
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
        window.closeCertModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('modal-visible')) {
        window.closeCertModal();
      }
    });
  }


  // -----------------------------------------------------------------------
  // 7. MOBILE MENU DRAWER (HAMBURGER TOGGLE FLOATING OVERLAY)
  // -----------------------------------------------------------------------
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-menu-drawer');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  let isDrawerOpen = false;

  function closeMobileDrawer() {
    isDrawerOpen = false;
    if (mobileDrawer) {
      mobileDrawer.style.maxHeight = '0px';
    }
    if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
    if (closeIcon) closeIcon.classList.add('hidden');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
  }

  function openMobileDrawer() {
    isDrawerOpen = true;
    if (mobileDrawer) {
      // Dibatasi secara dinamis agar tidak melebihi sisa tinggi viewport pada HP maupun tablet
      const navEl = document.getElementById('navbar');
      const navH = navEl ? navEl.offsetHeight : 64;
      mobileDrawer.style.maxHeight = Math.min(mobileDrawer.scrollHeight, window.innerHeight - navH - 12) + 'px';
    }
    if (hamburgerIcon) hamburgerIcon.classList.add('hidden');
    if (closeIcon) closeIcon.classList.remove('hidden');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'true');
  }

  function toggleMobileMenu() {
    if (isDrawerOpen) {
      closeMobileDrawer();
    } else {
      openMobileDrawer();
    }
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });

    // Tutup mobile drawer saat user klik di luar area menu
    document.addEventListener('click', (e) => {
      if (isDrawerOpen && !mobileDrawer.contains(e.target) && !mobileBtn.contains(e.target)) {
        closeMobileDrawer();
      }
    });
  }


  // -----------------------------------------------------------------------
  // 8. COPY EMAIL INTERACTIVE FEEDBACK
  // -----------------------------------------------------------------------
  const copyBtn = document.getElementById('copy-email-btn');
  const emailLinkBtn = document.getElementById('contact-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  function showCopyFeedback(email) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(email).then(() => {
      if (copyFeedback) {
        copyFeedback.classList.remove('opacity-0');
        copyFeedback.classList.add('opacity-100');
        setTimeout(() => {
          copyFeedback.classList.remove('opacity-100');
          copyFeedback.classList.add('opacity-0');
        }, 3000);
      }
    }).catch(err => {
      console.error('Failed to copy email: ', err);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.getAttribute('data-email') || "azzahra.ptr031@gmail.com";
      showCopyFeedback(email);
    });
  }

  if (emailLinkBtn) {
    emailLinkBtn.addEventListener('click', (e) => {
      const email = (copyBtn ? copyBtn.getAttribute('data-email') : null) || "azzahra.ptr031@gmail.com";
      showCopyFeedback(email);

      const isMobileOrTablet = /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
        || (navigator.maxTouchPoints > 1 && window.innerWidth <= 1024);

      if (isMobileOrTablet) {
        e.preventDefault();
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Update tahun otomatis di footer
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Inisialisasi setelah DOM selesai dimuat
  document.addEventListener('DOMContentLoaded', () => {
    setActiveNavLink('#home');
    setupDirectNavJumps();
    initScrollSpy();
    initScrollBlurReveal();
    initDragScroll();
    initCertificateModal();

    setTimeout(() => {
      if (window.refreshScrollReveal) window.refreshScrollReveal();
    }, 200);
  });

})();
