/**
 * =========================================================================
 * ENGINE PERENDER DATA KE DALAM TEMPLATE HTML (RENDER.JS) - AZ-ZAHRA PUTRI
 * =========================================================================
 * Mendukung tema Light Mode & Dark Mode secara menyeluruh:
 *  - Hero Section dengan Avatar Portrait & Tech Chips
 *  - Experience Timeline Sesuai Referensi 5
 *  - Skills Grid dengan Icon Boxes & Chips Sesuai Referensi 2
 *  - Featured Projects dengan Preview Mockup Sesuai Referensi 4
 *  - Certificates Carousel dengan Image Preview & Filter Tabs Sesuai Referensi 1
 *  - Modal Viewer Sertifikat & PDF Interaktif
 */

(function () {
  'use strict';

  // 1. RENDER PROFIL & IDENTITAS
  function renderProfile() {
    const data = window.profileData;
    if (!data) return;

    // Navbar Brand
    const brandName = document.getElementById('brand-name');
    if (brandName) {
      brandName.innerHTML = `Az-Zahra<span class="text-accent-indigo dark:text-violet-400"> Putri</span>`;
    }

    // Hero Section
    const heroBadge = document.getElementById('hero-role-badge');
    const heroTitle1 = document.getElementById('hero-title-line1');
    const heroTitle2 = document.getElementById('hero-title-line2');
    const heroTagline = document.getElementById('hero-tagline');
    const heroSubdesc = document.getElementById('hero-subdesc');
    const heroTechTags = document.getElementById('hero-tech-tags');
    const heroDownloadCv = document.getElementById('hero-download-cv');
    const heroAvatarImg = document.getElementById('hero-avatar-img');
    const heroPersonName = document.getElementById('hero-person-name');
    const heroPersonRole = document.getElementById('hero-person-role');

    if (heroBadge && data.hero) heroBadge.textContent = data.hero.badge;
    if (heroTitle1 && data.hero) heroTitle1.textContent = data.hero.titleLine1;
    if (heroTitle2 && data.hero) heroTitle2.textContent = data.hero.titleLine2;
    if (heroTagline && data.hero) heroTagline.textContent = data.hero.tagline;
    if (heroSubdesc && data.hero) heroSubdesc.textContent = data.hero.subDescription;

    if (heroDownloadCv && data.cvDownloadUrl) {
      heroDownloadCv.setAttribute('href', data.cvDownloadUrl);
      heroDownloadCv.setAttribute('download', data.cvDownloadUrl.split('/').pop() || 'CV_Az-Zahra_Putri.pdf');
    }

    if (heroAvatarImg && data.avatarImage) {
      heroAvatarImg.setAttribute('src', data.avatarImage);
    }

    if (heroPersonName) heroPersonName.textContent = data.fullName;
    if (heroPersonRole) heroPersonRole.textContent = data.degreeShort || "Informatics Engineering Student";

    if (heroTechTags && data.hero && data.hero.techTags) {
      heroTechTags.innerHTML = data.hero.techTags.map(tag => `
        <span class="px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-medium bg-stone-100 dark:bg-[#141525] border border-stone-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-accent-indigo/40 dark:hover:border-violet-500/50 hover:text-accent-indigo dark:hover:text-white transition-all shadow-sm">
          ${tag}
        </span>
      `).join('');
    }

    // About Section
    const aboutHeading = document.getElementById('about-heading');
    const aboutParagraphs = document.getElementById('about-paragraphs');
    if (aboutHeading && data.about) aboutHeading.textContent = data.about.heading;
    if (aboutParagraphs && data.about && data.about.paragraphs) {
      aboutParagraphs.innerHTML = data.about.paragraphs.map(p => `
        <p class="text-slate-600 dark:text-slate-300 leading-relaxed text-xs sm:text-base mb-2 sm:mb-3 last:mb-0">
          ${p}
        </p>
      `).join('');
    }

    // Education Dynamic List
    const eduContainer = document.getElementById('education-container');
    if (eduContainer && data.education && Array.isArray(data.education)) {
      eduContainer.innerHTML = data.education.map(edu => `
        <div class="relative pl-4 sm:pl-6 border-l-2 border-accent-indigo/30 dark:border-violet-500/30 space-y-0.5 sm:space-y-1">
          <span class="inline-block px-2 py-0.5 sm:px-2.5 rounded-full text-[10px] sm:text-xs font-semibold bg-accent-indigo/10 text-accent-indigo dark:bg-violet-500/15 dark:text-violet-300 mb-0.5 sm:mb-1">
            ${edu.period}
          </span>
          <h5 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
            ${edu.degree}
          </h5>
          <p class="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
            ${edu.institution}
          </p>
          <div class="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 pt-0.5 sm:pt-1 leading-relaxed">
            ${edu.details.map(d => `<p>• ${d}</p>`).join('')}
          </div>
        </div>
      `).join('');
    }

    // Experience Summary Timeline (Sesuai Referensi 5)
    renderExperienceTimeline();

    // Contact & Footer Links
    const contactEmailBtn = document.getElementById('contact-email-btn');
    const contactEmailText = document.getElementById('contact-email-text');
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyEmailText = document.getElementById('copy-email-text');
    const whatsappBtn = document.getElementById('contact-whatsapp-btn');
    const linkedinBtn = document.getElementById('contact-linkedin-btn');
    const footerInitials = document.getElementById('footer-initials');
    const footerName = document.getElementById('footer-name');
    const footerGithub = document.getElementById('footer-github');
    const footerLinkedin = document.getElementById('footer-linkedin');
    const footerMedium = document.getElementById('footer-medium');

    if (data.contact) {
      const isMobileOrTablet = /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
        || (navigator.maxTouchPoints > 1 && window.innerWidth <= 1024);

      if (contactEmailBtn) {
        if (isMobileOrTablet) {
          contactEmailBtn.setAttribute('href', `mailto:${data.contact.email}`);
          contactEmailBtn.removeAttribute('target');
          contactEmailBtn.removeAttribute('rel');
        } else {
          contactEmailBtn.setAttribute('href', `https://mail.google.com/mail/?view=cm&fs=1&to=${data.contact.email}`);
          contactEmailBtn.setAttribute('target', '_blank');
          contactEmailBtn.setAttribute('rel', 'noopener noreferrer');
        }
      }
      if (contactEmailText) contactEmailText.textContent = data.contact.email;
      if (copyEmailBtn) copyEmailBtn.setAttribute('data-email', data.contact.email);
      if (copyEmailText) copyEmailText.textContent = `Copy Email: ${data.contact.email}`;
      if (linkedinBtn) linkedinBtn.setAttribute('href', data.contact.linkedinUrl);
      if (whatsappBtn && data.contact.phone) {
        const cleanPhone = data.contact.phone.replace(/[^0-9]/g, '');
        whatsappBtn.setAttribute('href', `https://wa.me/${cleanPhone}`);
      }
      if (footerGithub) footerGithub.setAttribute('href', data.contact.githubUrl);
      if (footerLinkedin) footerLinkedin.setAttribute('href', data.contact.linkedinUrl);
      if (footerMedium) footerMedium.setAttribute('href', data.contact.mediumUrl || 'https://medium.com');
    }

    if (footerInitials) footerInitials.textContent = data.initials;
    if (footerName) footerName.textContent = data.fullName;
  }

  // 2. RENDER EXPERIENCE TIMELINE (SESUAI REFERENSI GAMBAR 5)
  function renderExperienceTimeline() {
    const expContainer = document.getElementById('experience-timeline-container');
    const data = window.profileData;
    if (!expContainer || !data || !Array.isArray(data.experiences)) return;

    expContainer.innerHTML = data.experiences.map((exp, idx) => `
      <div class="relative pl-8 sm:pl-10 pb-5 sm:pb-8 last:pb-0 scroll-blur-reveal delay-${(idx % 4) * 100}">
        <!-- Garis Timeline Penghubung -->
        <div class="absolute left-3 sm:left-3.5 top-4 sm:top-5 bottom-0 w-0.5 bg-gradient-to-b from-accent-indigo/40 dark:from-violet-500/40 via-purple-500/20 to-transparent"></div>

        <!-- Node Icon Circle -->
        <div class="absolute left-0 top-1 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-stone-100 dark:bg-[#18192a] border border-accent-indigo/50 dark:border-violet-500/50 flex items-center justify-center text-accent-indigo dark:text-violet-400 shadow-sm">
          <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
        </div>

        <!-- Card Experience -->
        <div class="ref-card p-4 sm:p-7 hover:border-accent-indigo/40 dark:hover:border-violet-500/50 transition-all">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 mb-1 sm:mb-1.5">
            <h4 class="text-sm sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              ${exp.role}
            </h4>
            <span class="text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 font-medium shrink-0">
              ${exp.period}
            </span>
          </div>

          <p class="text-xs sm:text-sm font-semibold text-accent-indigo dark:text-violet-400 mb-2 sm:mb-3">
            ${exp.institution}
          </p>

          <ul class="text-[11px] sm:text-sm text-slate-600 dark:text-slate-400 space-y-1.5 sm:space-y-2 leading-relaxed">
            ${exp.points.map(pt => `<li class="flex items-start gap-1.5 sm:gap-2"><span class="text-accent-indigo dark:text-violet-400 font-bold">•</span><span>${pt}</span></li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  }

  // 3. RENDER KEAHLIAN / TECH STACK (SESUAI REFERENSI GAMBAR 2)
  function renderSkills() {
    const container = document.getElementById('skills-container');
    const skills = window.skillsData;
    if (!container || !skills || !Array.isArray(skills)) return;

    container.innerHTML = skills.map((group, idx) => `
      <div class="ref-card p-4 sm:p-8 flex flex-col justify-between scroll-blur-reveal delay-${(idx % 3) * 100}">
        <div>
          <!-- Header with Purple Icon Box -->
          <div class="flex items-center gap-2.5 sm:gap-3.5 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-stone-100 dark:border-white/5">
            <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent-indigo/10 dark:bg-violet-600/15 border border-accent-indigo/20 dark:border-violet-500/30 flex items-center justify-center shrink-0">
              ${group.icon || '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-accent-indigo dark:text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>'}
            </div>
            <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight">
              ${group.category}
            </h3>
          </div>

          <!-- Skill Chips -->
          <div class="flex flex-wrap gap-1.5 sm:gap-2.5">
            ${group.items.map(item => `
              <span class="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-medium bg-stone-100 dark:bg-[#161726] border border-stone-200 dark:border-[#27293d] text-slate-700 dark:text-slate-300 hover:border-accent-indigo/40 dark:hover:border-violet-500/50 hover:text-accent-indigo dark:hover:text-white transition-all">
                ${item}
              </span>
            `).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  // 4. RENDER FEATURED PROJECTS (SESUAI REFERENSI GAMBAR 4)
  function renderProjects(filter = 'All') {
    const track = document.getElementById('projects-track');
    const filterContainer = document.getElementById('project-filter-tabs');
    const projects = window.projectsData;
    if (!track || !projects || !Array.isArray(projects)) return;

    // Filter Buttons (Tanpa border putih)
    if (filterContainer) {
      const categories = ['All', 'Machine Learning', 'Data Analytics'];
      filterContainer.innerHTML = categories.map(cat => `
        <button data-project-filter="${cat}" class="project-filter-btn px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-all ${cat === filter ? 'bg-accent-indigo text-white dark:bg-violet-600 dark:text-white shadow-sm' : 'bg-stone-200/70 dark:bg-[#151624] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}">
          ${cat}
        </button>
      `).join('');

      filterContainer.querySelectorAll('.project-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-project-filter');
          renderProjects(cat);
          if (window.refreshScrollReveal) window.refreshScrollReveal();
        });
      });
    }

    const filteredProjects = filter === 'All' 
      ? projects 
      : projects.filter(p => p.category === filter || (filter === 'Data Analytics' && p.category.includes('Analytics')));

    track.innerHTML = filteredProjects.map(proj => `
      <article class="ref-card flex-none w-[265px] sm:w-[440px] md:w-[480px] overflow-hidden flex flex-col justify-between scroll-blur-reveal">
        <!-- Top Preview Mockup -->
        <div class="relative h-40 sm:h-64 bg-slate-950 overflow-hidden border-b border-stone-200 dark:border-white/10 group">
          <img src="${proj.image || 'images/projects/project-fraud-detection.svg'}" alt="${proj.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
          
          <!-- Category Badges Overlay -->
          <div class="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 flex flex-wrap gap-1.5 sm:gap-2 z-10">
            <span class="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-accent-indigo/90 dark:bg-violet-600/90 backdrop-blur-md text-white shadow-sm">
              ${proj.category}
            </span>
            ${proj.badgeOverlay ? `
              <span class="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-medium bg-black/60 backdrop-blur-md text-slate-200 border border-white/10">
                ${proj.badgeOverlay}
              </span>
            ` : ''}
          </div>

          <!-- Metric badge right -->
          ${proj.metricBadge ? `
            <div class="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-mono font-semibold bg-black/70 backdrop-blur-md ${proj.metricColor || 'text-emerald-400'} border border-white/10">
              ${proj.metricBadge}
            </div>
          ` : ''}
        </div>

        <!-- Body Content -->
        <div class="p-4 sm:p-7 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
          <div>
            <span class="text-[10px] sm:text-xs font-semibold text-accent-indigo dark:text-violet-400 uppercase tracking-wider">
              ${proj.role || 'Data & ML Project'}
            </span>
            <h3 class="text-base sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5 sm:mt-1 leading-snug tracking-tight">
              ${proj.title}
            </h3>
            <p class="text-slate-600 dark:text-slate-400 text-[11px] sm:text-sm mt-1.5 sm:mt-2.5 leading-relaxed">
              ${proj.description}
            </p>
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5 sm:pt-1">
            ${proj.tags.map(t => `
              <span class="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg text-[10px] sm:text-[11px] font-medium bg-stone-100 dark:bg-[#18192a] text-slate-700 dark:text-slate-300 border border-stone-200/80 dark:border-white/5">
                ${t}
              </span>
            `).join('')}
          </div>

          <!-- Action Links -->
          <div class="pt-3 sm:pt-4 border-t border-stone-100 dark:border-white/5 flex items-center gap-2 sm:gap-3">
            <a href="${proj.liveDemoUrl || '#'}" target="_blank" rel="noopener noreferrer" class="flex-1 text-center py-2 px-3 sm:py-2.5 sm:px-4 rounded-lg sm:rounded-xl bg-accent-indigo hover:bg-accent-indigo-light dark:bg-violet-600 dark:hover:bg-violet-500 text-white font-semibold text-[11px] sm:text-xs transition-colors shadow-sm">
              ${proj.buttonText || 'Read on Medium ↗'}
            </a>
            <a href="${proj.githubUrl || '#'}" target="_blank" rel="noopener noreferrer" class="p-2 sm:p-2.5 rounded-lg sm:rounded-xl border border-stone-300 dark:border-white/10 hover:border-accent-indigo dark:hover:border-violet-500 text-slate-700 dark:text-slate-300 hover:text-accent-indigo dark:hover:text-white transition-colors" aria-label="GitHub Repository">
              <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path></svg>
            </a>
          </div>
        </div>
      </article>
    `).join('');
  }

  // 5. RENDER CERTIFICATES & LICENSES (SESUAI REFERENSI GAMBAR 1)
  function renderCertificates(filter = 'All') {
    const track = document.getElementById('certificates-track');
    const filterContainer = document.getElementById('cert-filter-tabs');
    const certs = window.certificatesData;
    if (!track || !certs || !Array.isArray(certs)) return;

    // Filter Buttons (Dynamic categories from certificates data)
    if (filterContainer) {
      const uniqueCats = Array.from(new Set(certs.map(c => c.category).filter(Boolean)));
      const categories = ['All', ...uniqueCats];
      filterContainer.innerHTML = categories.map(cat => `
        <button data-cert-filter="${cat}" class="cert-filter-btn px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-all ${cat === filter ? 'bg-accent-indigo text-white dark:bg-violet-600 dark:text-white shadow-sm' : 'bg-stone-200/70 dark:bg-[#151624] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}">
          ${cat}
        </button>
      `).join('');

      filterContainer.querySelectorAll('.cert-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-cert-filter');
          renderCertificates(cat);
          if (window.refreshScrollReveal) window.refreshScrollReveal();
        });
      });
    }

    const filteredCerts = filter === 'All'
      ? certs
      : certs.filter(c => c.category === filter);

    track.innerHTML = filteredCerts.map(c => `
      <div class="ref-card flex-none w-[250px] sm:w-[360px] md:w-[380px] p-3.5 sm:p-6 flex flex-col justify-between scroll-blur-reveal">
        <div class="space-y-2.5 sm:space-y-4">
          <!-- Certificate Preview Frame -->
          <div class="relative rounded-xl sm:rounded-2xl overflow-hidden border border-stone-200 dark:border-white/10 bg-slate-100 dark:bg-slate-900 shadow-sm group cursor-pointer" onclick="window.openCertModal('${c.id}')">
            <img src="${c.image || 'images/certificates/' + c.id + '.svg'}" alt="${c.title}" class="w-full h-36 sm:h-48 object-cover object-top group-hover:scale-105 transition-transform duration-400" loading="lazy" />
            
            <!-- Category Tag on Top Right -->
            <span class="absolute top-2 right-2 sm:top-3 sm:right-3 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-semibold bg-accent-indigo/90 dark:bg-violet-600/90 backdrop-blur-md text-white shadow-sm">
              ${c.category || 'Certification'}
            </span>

            <!-- Zoom overlay hint -->
            <div class="absolute inset-0 bg-accent-indigo/30 dark:bg-violet-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-[11px] sm:text-xs font-semibold backdrop-blur-[2px]">
              <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"></path></svg>
              <span>View Details</span>
            </div>
          </div>

          <!-- Metadata -->
          <div>
            <div class="flex items-start justify-between gap-2">
              <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug tracking-tight">
                ${c.title}
              </h3>
              <span class="text-[11px] sm:text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                ${c.year || '2026'}
              </span>
            </div>
            <div class="flex items-center gap-2 mt-0.5 sm:mt-1">
              <p class="text-[11px] sm:text-xs font-semibold text-accent-indigo dark:text-violet-400">
                ${c.issuer}
              </p>
            </div>
          </div>

          <p class="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3" title="${c.description}">
            ${c.description}
          </p>
        </div>

        <!-- Footer Action Links (View Certificate modal & View PDF new tab) -->
        <div class="pt-3 mt-3 sm:pt-4 sm:mt-4 border-t border-stone-100 dark:border-white/5 flex items-center justify-between gap-2">
          <button type="button" onclick="window.openCertModal('${c.id}')" class="text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-accent-indigo dark:hover:text-white flex items-center gap-1 sm:gap-1.5 transition-colors">
            <svg class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-accent-indigo dark:text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
            <span>View Certificate</span>
          </button>

          <a href="${c.pdfUrl}" target="_blank" rel="noopener noreferrer" class="text-[11px] sm:text-xs font-semibold text-accent-indigo dark:text-violet-400 hover:underline flex items-center gap-1 transition-colors">
            <span>View PDF</span>
            <svg class="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          </a>
        </div>
      </div>
    `).join('');
  }

  // 6. MODAL VIEWER SERTIFIKAT & PDF
  window.openCertModal = function (certId) {
    const certs = window.certificatesData;
    if (!certs) return;
    const cert = certs.find(c => c.id === certId);
    if (!cert) return;

    const modal = document.getElementById('cert-pdf-modal');
    const modalTitle = document.getElementById('modal-cert-title');
    const modalIssuer = document.getElementById('modal-cert-issuer');
    const modalId = document.getElementById('modal-cert-id');
    const modalDate = document.getElementById('modal-cert-date');
    const modalPreviewImg = document.getElementById('modal-cert-img');
    const modalDownloadBtn = document.getElementById('modal-download-pdf-btn');
    const modalOpenTabBtn = document.getElementById('modal-opentab-pdf-btn');
    const modalDesc = document.getElementById('modal-cert-desc');
    const modalBadgeCategory = document.getElementById('modal-cert-badge-category');
    const modalVerifyLink = document.getElementById('modal-cert-verify-link');
    const modalBody = document.getElementById('modal-cert-body');

    if (modalTitle) modalTitle.textContent = cert.title;
    if (modalIssuer) modalIssuer.textContent = cert.issuer;
    if (modalId) modalId.textContent = `ID: ${cert.credentialId}`;
    if (modalDate) modalDate.textContent = cert.period;
    if (modalPreviewImg) {
      modalPreviewImg.setAttribute('src', cert.image || 'images/certificates/' + cert.id + '.svg');
    }

    if (modalDesc) {
      modalDesc.textContent = cert.description;
    }
    if (modalBadgeCategory) {
      modalBadgeCategory.textContent = cert.category || 'Certification';
    }
    if (modalVerifyLink) {
      modalVerifyLink.setAttribute('href', cert.verifyUrl || `https://dicoding.com/certificates/${cert.credentialId}`);
    }
    if (modalBody) {
      modalBody.scrollTop = 0;
    }

    if (modalDownloadBtn) {
      modalDownloadBtn.setAttribute('href', cert.pdfUrl);
      modalDownloadBtn.setAttribute('download', cert.pdfUrl.split('/').pop());
    }
    if (modalOpenTabBtn) {
      modalOpenTabBtn.setAttribute('href', cert.pdfUrl);
    }

    if (modal) {
      modal.classList.remove('modal-hidden');
      modal.classList.add('modal-visible');
      document.body.classList.add('overflow-hidden');
    }
  };

  window.openCertPdf = function (certId) {
    window.openCertModal(certId);
  };

  window.closeCertModal = function () {
    const modal = document.getElementById('cert-pdf-modal');
    if (modal) {
      modal.classList.remove('modal-visible');
      modal.classList.add('modal-hidden');
      document.body.classList.remove('overflow-hidden');
    }
  };

  // JALANKAN SAAT DOKUMEN SIAP
  document.addEventListener('DOMContentLoaded', () => {
    renderProfile();
    renderSkills();
    renderProjects('All');
    renderCertificates('All');
  });

})();
