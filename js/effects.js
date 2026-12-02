/* ==========================================================================
   ReederDevelopments — Interactive Futuristic Engine (effects.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initCustomCursor();
    initParticleNetwork();
    initSpotlightAndTilt();
    initScrollReveal();
    initHeroCommandCenter();
    initMobileMenu();
    initCounters();
    initInteractiveArchitect();
    initDesktopQrModal();
    initAttributionAnalytics();
    initCentralSeoAndSocialSync();
});

/* 1. Top Scroll Progress Bar */
function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = `${pct}%`;
    }, { passive: true });
}

/* 2. Custom Glowing Cursor */
function initCustomCursor() {
    const glow = document.getElementById('cursor-glow');
    const dot = document.getElementById('cursor-dot');
    if (!glow || !dot || window.matchMedia('(pointer: coarse)').matches) {
        if (glow) glow.style.display = 'none';
        if (dot) dot.style.display = 'none';
        return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
    }, { passive: true });

    function renderCursor() {
        glowX += (mouseX - glowX) * 0.12;
        glowY += (mouseY - glowY) * 0.12;
        glow.style.left = `${glowX}px`;
        glow.style.top = `${glowY}px`;
        requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    document.querySelectorAll('a, button, .interactive-el').forEach(el => {
        el.addEventListener('mouseenter', () => {
            dot.style.transform = 'translate(-50%, -50%) scale(2.4)';
            dot.style.background = '#10b981';
        });
        el.addEventListener('mouseleave', () => {
            dot.style.transform = 'translate(-50%, -50%) scale(1)';
            dot.style.background = '#38bdf8';
        });
    });
}

/* 3. Interactive Data Constellation Canvas */
function initParticleNetwork() {
    const canvas = document.getElementById('cyber-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const particles = [];
    const count = Math.min(65, Math.floor((width * height) / 22000));
    const mouse = { x: null, y: null, radius: 160 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const colors = ['#38bdf8', '#1e6be6', '#10b981', '#8b5cf6'];

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.55,
            vy: (Math.random() - 0.5) * 0.55,
            size: Math.random() * 2 + 1,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            // Draw node
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.65;
            ctx.fill();

            // Connect nearby particles
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 135) {
                    ctx.beginPath();
                    ctx.strokeStyle = '#38bdf8';
                    ctx.globalAlpha = (1 - dist / 135) * 0.16;
                    ctx.lineWidth = 0.8;
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }

            // Connect to mouse
            if (mouse.x !== null && mouse.y !== null) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    ctx.beginPath();
                    ctx.strokeStyle = '#00f2fe';
                    ctx.globalAlpha = (1 - dist / mouse.radius) * 0.45;
                    ctx.lineWidth = 1.2;
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

/* 4. 3D Tilt & Spotlight Hover Effect */
function initSpotlightAndTilt() {
    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            if (card.classList.contains('tilt-card') && window.innerWidth >= 768) {
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            if (card.classList.contains('tilt-card')) {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            }
        });
    });
}

/* 5. Scroll Reveal Animations */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));
}

/* 6. Interactive Hero Command Center */
function initHeroCommandCenter() {
    const tabs = document.querySelectorAll('.cmd-tab');
    const panels = document.querySelectorAll('.cmd-panel');
    if (!tabs.length) return;

    let currentIndex = 0;
    let autoTimer = null;

    function activateTab(idx) {
        currentIndex = idx;
        tabs.forEach((t, i) => {
            if (i === idx) {
                t.classList.add('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/50', 'shadow-lg');
                t.classList.remove('text-slate-400', 'border-slate-800');
            } else {
                t.classList.remove('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/50', 'shadow-lg');
                t.classList.add('text-slate-400', 'border-slate-800');
            }
        });

        panels.forEach((p, i) => {
            if (i === idx) {
                p.classList.remove('hidden');
                p.classList.add('animate-fadeIn');
            } else {
                p.classList.add('hidden');
            }
        });
    }

    tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => {
            activateTab(idx);
            clearInterval(autoTimer);
            startAutoCycle();
        });
    });

    function startAutoCycle() {
        autoTimer = setInterval(() => {
            const next = (currentIndex + 1) % tabs.length;
            activateTab(next);
        }, 5500);
    }

    startAutoCycle();
}

/* 7. Mobile Menu Toggle */
function initMobileMenu() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!mobileBtn || !mobileMenu || mobileBtn.dataset.bound === 'true') return;
    mobileBtn.dataset.bound = 'true';

    mobileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
}

/* 8. Animated Metric Counters */
function initCounters() {
    const counters = document.querySelectorAll('.counter-val');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'), 10);
                const suffix = el.getAttribute('data-suffix') || '';
                let count = 0;
                const step = Math.max(1, Math.ceil(target / 45));
                const timer = setInterval(() => {
                    count += step;
                    if (count >= target) {
                        el.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        el.textContent = count + suffix;
                    }
                }, 28);
                obs.unobserve(el);
            }
        });
    }, { threshold: 0.4 });

    counters.forEach(c => observer.observe(c));
}

/* 9. Interactive Solution Architect / Quote Configurator */
function initInteractiveArchitect() {
    const chips = document.querySelectorAll('.arch-chip');
    const summaryEl = document.getElementById('arch-summary');
    const stackEl = document.getElementById('arch-stack');
    const waLink = document.getElementById('arch-wa-btn');
    const mailLink = document.getElementById('arch-mail-btn');

    if (!chips.length || !summaryEl) return;

    const selected = new Set(['Web & UI Design']);

    function updateArchitect() {
        const items = Array.from(selected);
        if (items.length === 0) {
            summaryEl.textContent = 'Select one or more modules above to generate a tailored technical blueprint & direct inquiry.';
            stackEl.innerHTML = '<span class="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-400">Awaiting selection...</span>';
            return;
        }

        summaryEl.textContent = `Custom ${items.join(' + ')} architecture engineered directly 1-on-1 with ReederDevelopments.`;

        const stackMap = {
            'Data Engineering & BI': ['SQL', 'Google Cloud (GCP)', 'Jasper Reports', 'BI Dashboards'],
            'Web & UI Design': ['HTML5 / Tailwind', 'Futuristic Motion UI', 'Cloud Hosting', 'SEO Ready'],
            'Flutter Android App': ['Flutter', 'Dart', 'Google Play Release', 'Firebase / REST'],
            'PC Software (Go/Wails)': ['Golang', 'Wails Native UI', 'Cross-Platform EXE', 'Low Memory Footprint'],
            'Tech & Process Consulting': ['Process Automation', 'Database Architecture', 'System Audits']
        };

        const techSet = new Set();
        items.forEach(item => {
            (stackMap[item] || []).forEach(t => techSet.add(t));
        });

        stackEl.innerHTML = Array.from(techSet)
            .map(t => `<span class="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-medium">${t}</span>`)
            .join('');

        const msg = encodeURIComponent(`Hi ReederDevelopments! I'd like to discuss a project involving: ${items.join(', ')}.`);
        if (waLink) waLink.href = `https://wa.me/27798869699?text=${msg}`;
        if (mailLink) mailLink.href = `mailto:admin@reederdevelopments.co.za?subject=${encodeURIComponent('Project Inquiry: ' + items.join(', '))}&body=${msg}`;
    }

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            const val = chip.getAttribute('data-service');
            if (selected.has(val)) {
                selected.delete(val);
                chip.classList.remove('bg-cyan-500/20', 'border-cyan-400', 'text-white', 'shadow-[0_0_20px_rgba(14,165,233,0.3)]');
                chip.classList.add('bg-slate-900/80', 'border-slate-800', 'text-slate-400');
            } else {
                selected.add(val);
                chip.classList.add('bg-cyan-500/20', 'border-cyan-400', 'text-white', 'shadow-[0_0_20px_rgba(14,165,233,0.3)]');
                chip.classList.remove('bg-slate-900/80', 'border-slate-800', 'text-slate-400');
            }
            updateArchitect();
        });
    });

    updateArchitect();
}


/* 10. Desktop-to-Mobile QR Code Install Bridge (Pillar 4) */
const REEDER_APP_QRS = {
    shelfmed: {
        name: 'ShelfMed v2.0.0',
        subtitle: 'Family Medicine Cabinet, Script & Expiry Tracker',
        packageId: 'com.reederdevelopments.shelfmed',
        playUrl: 'https://play.google.com/store/apps/details?id=com.reederdevelopments.shelfmed&utm_source=website&utm_medium=qr_modal&utm_campaign=shelfmed_web',
        accent: '#10b981',
        svg: "<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 198 198\"  preserveAspectRatio=\"xMinYMin meet\"><rect width=\"100%\" height=\"100%\" fill=\"white\" cx=\"0\" cy=\"0\"/><path d=\"M1,1l4,0 0,4 -4,0 0,-4z M5,1l4,0 0,4 -4,0 0,-4z M9,1l4,0 0,4 -4,0 0,-4z M13,1l4,0 0,4 -4,0 0,-4z M17,1l4,0 0,4 -4,0 0,-4z M21,1l4,0 0,4 -4,0 0,-4z M25,1l4,0 0,4 -4,0 0,-4z M33,1l4,0 0,4 -4,0 0,-4z M41,1l4,0 0,4 -4,0 0,-4z M49,1l4,0 0,4 -4,0 0,-4z M53,1l4,0 0,4 -4,0 0,-4z M57,1l4,0 0,4 -4,0 0,-4z M61,1l4,0 0,4 -4,0 0,-4z M65,1l4,0 0,4 -4,0 0,-4z M73,1l4,0 0,4 -4,0 0,-4z M77,1l4,0 0,4 -4,0 0,-4z M81,1l4,0 0,4 -4,0 0,-4z M85,1l4,0 0,4 -4,0 0,-4z M105,1l4,0 0,4 -4,0 0,-4z M109,1l4,0 0,4 -4,0 0,-4z M121,1l4,0 0,4 -4,0 0,-4z M125,1l4,0 0,4 -4,0 0,-4z M133,1l4,0 0,4 -4,0 0,-4z M137,1l4,0 0,4 -4,0 0,-4z M141,1l4,0 0,4 -4,0 0,-4z M149,1l4,0 0,4 -4,0 0,-4z M161,1l4,0 0,4 -4,0 0,-4z M169,1l4,0 0,4 -4,0 0,-4z M173,1l4,0 0,4 -4,0 0,-4z M177,1l4,0 0,4 -4,0 0,-4z M181,1l4,0 0,4 -4,0 0,-4z M185,1l4,0 0,4 -4,0 0,-4z M189,1l4,0 0,4 -4,0 0,-4z M193,1l4,0 0,4 -4,0 0,-4z M1,5l4,0 0,4 -4,0 0,-4z M25,5l4,0 0,4 -4,0 0,-4z M33,5l4,0 0,4 -4,0 0,-4z M37,5l4,0 0,4 -4,0 0,-4z M45,5l4,0 0,4 -4,0 0,-4z M49,5l4,0 0,4 -4,0 0,-4z M65,5l4,0 0,4 -4,0 0,-4z M85,5l4,0 0,4 -4,0 0,-4z M89,5l4,0 0,4 -4,0 0,-4z M93,5l4,0 0,4 -4,0 0,-4z M97,5l4,0 0,4 -4,0 0,-4z M105,5l4,0 0,4 -4,0 0,-4z M109,5l4,0 0,4 -4,0 0,-4z M113,5l4,0 0,4 -4,0 0,-4z M145,5l4,0 0,4 -4,0 0,-4z M149,5l4,0 0,4 -4,0 0,-4z M153,5l4,0 0,4 -4,0 0,-4z M157,5l4,0 0,4 -4,0 0,-4z M161,5l4,0 0,4 -4,0 0,-4z M169,5l4,0 0,4 -4,0 0,-4z M193,5l4,0 0,4 -4,0 0,-4z M1,9l4,0 0,4 -4,0 0,-4z M9,9l4,0 0,4 -4,0 0,-4z M13,9l4,0 0,4 -4,0 0,-4z M17,9l4,0 0,4 -4,0 0,-4z M25,9l4,0 0,4 -4,0 0,-4z M37,9l4,0 0,4 -4,0 0,-4z M65,9l4,0 0,4 -4,0 0,-4z M69,9l4,0 0,4 -4,0 0,-4z M77,9l4,0 0,4 -4,0 0,-4z M81,9l4,0 0,4 -4,0 0,-4z M85,9l4,0 0,4 -4,0 0,-4z M89,9l4,0 0,4 -4,0 0,-4z M97,9l4,0 0,4 -4,0 0,-4z M117,9l4,0 0,4 -4,0 0,-4z M125,9l4,0 0,4 -4,0 0,-4z M129,9l4,0 0,4 -4,0 0,-4z M133,9l4,0 0,4 -4,0 0,-4z M137,9l4,0 0,4 -4,0 0,-4z M141,9l4,0 0,4 -4,0 0,-4z M157,9l4,0 0,4 -4,0 0,-4z M161,9l4,0 0,4 -4,0 0,-4z M169,9l4,0 0,4 -4,0 0,-4z M177,9l4,0 0,4 -4,0 0,-4z M181,9l4,0 0,4 -4,0 0,-4z M185,9l4,0 0,4 -4,0 0,-4z M193,9l4,0 0,4 -4,0 0,-4z M1,13l4,0 0,4 -4,0 0,-4z M9,13l4,0 0,4 -4,0 0,-4z M13,13l4,0 0,4 -4,0 0,-4z M17,13l4,0 0,4 -4,0 0,-4z M25,13l4,0 0,4 -4,0 0,-4z M33,13l4,0 0,4 -4,0 0,-4z M41,13l4,0 0,4 -4,0 0,-4z M53,13l4,0 0,4 -4,0 0,-4z M61,13l4,0 0,4 -4,0 0,-4z M65,13l4,0 0,4 -4,0 0,-4z M77,13l4,0 0,4 -4,0 0,-4z M89,13l4,0 0,4 -4,0 0,-4z M97,13l4,0 0,4 -4,0 0,-4z M109,13l4,0 0,4 -4,0 0,-4z M121,13l4,0 0,4 -4,0 0,-4z M125,13l4,0 0,4 -4,0 0,-4z M133,13l4,0 0,4 -4,0 0,-4z M149,13l4,0 0,4 -4,0 0,-4z M157,13l4,0 0,4 -4,0 0,-4z M169,13l4,0 0,4 -4,0 0,-4z M177,13l4,0 0,4 -4,0 0,-4z M181,13l4,0 0,4 -4,0 0,-4z M185,13l4,0 0,4 -4,0 0,-4z M193,13l4,0 0,4 -4,0 0,-4z M1,17l4,0 0,4 -4,0 0,-4z M9,17l4,0 0,4 -4,0 0,-4z M13,17l4,0 0,4 -4,0 0,-4z M17,17l4,0 0,4 -4,0 0,-4z M25,17l4,0 0,4 -4,0 0,-4z M33,17l4,0 0,4 -4,0 0,-4z M41,17l4,0 0,4 -4,0 0,-4z M57,17l4,0 0,4 -4,0 0,-4z M61,17l4,0 0,4 -4,0 0,-4z M69,17l4,0 0,4 -4,0 0,-4z M73,17l4,0 0,4 -4,0 0,-4z M81,17l4,0 0,4 -4,0 0,-4z M85,17l4,0 0,4 -4,0 0,-4z M89,17l4,0 0,4 -4,0 0,-4z M93,17l4,0 0,4 -4,0 0,-4z M97,17l4,0 0,4 -4,0 0,-4z M101,17l4,0 0,4 -4,0 0,-4z M105,17l4,0 0,4 -4,0 0,-4z M117,17l4,0 0,4 -4,0 0,-4z M121,17l4,0 0,4 -4,0 0,-4z M133,17l4,0 0,4 -4,0 0,-4z M145,17l4,0 0,4 -4,0 0,-4z M169,17l4,0 0,4 -4,0 0,-4z M177,17l4,0 0,4 -4,0 0,-4z M181,17l4,0 0,4 -4,0 0,-4z M185,17l4,0 0,4 -4,0 0,-4z M193,17l4,0 0,4 -4,0 0,-4z M1,21l4,0 0,4 -4,0 0,-4z M25,21l4,0 0,4 -4,0 0,-4z M33,21l4,0 0,4 -4,0 0,-4z M45,21l4,0 0,4 -4,0 0,-4z M53,21l4,0 0,4 -4,0 0,-4z M61,21l4,0 0,4 -4,0 0,-4z M69,21l4,0 0,4 -4,0 0,-4z M77,21l4,0 0,4 -4,0 0,-4z M85,21l4,0 0,4 -4,0 0,-4z M89,21l4,0 0,4 -4,0 0,-4z M105,21l4,0 0,4 -4,0 0,-4z M109,21l4,0 0,4 -4,0 0,-4z M125,21l4,0 0,4 -4,0 0,-4z M129,21l4,0 0,4 -4,0 0,-4z M133,21l4,0 0,4 -4,0 0,-4z M137,21l4,0 0,4 -4,0 0,-4z M141,21l4,0 0,4 -4,0 0,-4z M145,21l4,0 0,4 -4,0 0,-4z M149,21l4,0 0,4 -4,0 0,-4z M153,21l4,0 0,4 -4,0 0,-4z M169,21l4,0 0,4 -4,0 0,-4z M193,21l4,0 0,4 -4,0 0,-4z M1,25l4,0 0,4 -4,0 0,-4z M5,25l4,0 0,4 -4,0 0,-4z M9,25l4,0 0,4 -4,0 0,-4z M13,25l4,0 0,4 -4,0 0,-4z M17,25l4,0 0,4 -4,0 0,-4z M21,25l4,0 0,4 -4,0 0,-4z M25,25l4,0 0,4 -4,0 0,-4z M33,25l4,0 0,4 -4,0 0,-4z M41,25l4,0 0,4 -4,0 0,-4z M49,25l4,0 0,4 -4,0 0,-4z M57,25l4,0 0,4 -4,0 0,-4z M65,25l4,0 0,4 -4,0 0,-4z M73,25l4,0 0,4 -4,0 0,-4z M81,25l4,0 0,4 -4,0 0,-4z M89,25l4,0 0,4 -4,0 0,-4z M97,25l4,0 0,4 -4,0 0,-4z M105,25l4,0 0,4 -4,0 0,-4z M113,25l4,0 0,4 -4,0 0,-4z M121,25l4,0 0,4 -4,0 0,-4z M129,25l4,0 0,4 -4,0 0,-4z M137,25l4,0 0,4 -4,0 0,-4z M145,25l4,0 0,4 -4,0 0,-4z M153,25l4,0 0,4 -4,0 0,-4z M161,25l4,0 0,4 -4,0 0,-4z M169,25l4,0 0,4 -4,0 0,-4z M173,25l4,0 0,4 -4,0 0,-4z M177,25l4,0 0,4 -4,0 0,-4z M181,25l4,0 0,4 -4,0 0,-4z M185,25l4,0 0,4 -4,0 0,-4z M189,25l4,0 0,4 -4,0 0,-4z M193,25l4,0 0,4 -4,0 0,-4z M45,29l4,0 0,4 -4,0 0,-4z M49,29l4,0 0,4 -4,0 0,-4z M69,29l4,0 0,4 -4,0 0,-4z M73,29l4,0 0,4 -4,0 0,-4z M77,29l4,0 0,4 -4,0 0,-4z M81,29l4,0 0,4 -4,0 0,-4z M85,29l4,0 0,4 -4,0 0,-4z M89,29l4,0 0,4 -4,0 0,-4z M105,29l4,0 0,4 -4,0 0,-4z M117,29l4,0 0,4 -4,0 0,-4z M121,29l4,0 0,4 -4,0 0,-4z M125,29l4,0 0,4 -4,0 0,-4z M137,29l4,0 0,4 -4,0 0,-4z M141,29l4,0 0,4 -4,0 0,-4z M149,29l4,0 0,4 -4,0 0,-4z M153,29l4,0 0,4 -4,0 0,-4z M157,29l4,0 0,4 -4,0 0,-4z M161,29l4,0 0,4 -4,0 0,-4z M13,33l4,0 0,4 -4,0 0,-4z M25,33l4,0 0,4 -4,0 0,-4z M41,33l4,0 0,4 -4,0 0,-4z M53,33l4,0 0,4 -4,0 0,-4z M61,33l4,0 0,4 -4,0 0,-4z M69,33l4,0 0,4 -4,0 0,-4z M81,33l4,0 0,4 -4,0 0,-4z M85,33l4,0 0,4 -4,0 0,-4z M89,33l4,0 0,4 -4,0 0,-4z M93,33l4,0 0,4 -4,0 0,-4z M97,33l4,0 0,4 -4,0 0,-4z M101,33l4,0 0,4 -4,0 0,-4z M105,33l4,0 0,4 -4,0 0,-4z M121,33l4,0 0,4 -4,0 0,-4z M129,33l4,0 0,4 -4,0 0,-4z M133,33l4,0 0,4 -4,0 0,-4z M137,33l4,0 0,4 -4,0 0,-4z M149,33l4,0 0,4 -4,0 0,-4z M153,33l4,0 0,4 -4,0 0,-4z M173,33l4,0 0,4 -4,0 0,-4z M177,33l4,0 0,4 -4,0 0,-4z M181,33l4,0 0,4 -4,0 0,-4z M189,33l4,0 0,4 -4,0 0,-4z M193,33l4,0 0,4 -4,0 0,-4z M5,37l4,0 0,4 -4,0 0,-4z M41,37l4,0 0,4 -4,0 0,-4z M53,37l4,0 0,4 -4,0 0,-4z M57,37l4,0 0,4 -4,0 0,-4z M69,37l4,0 0,4 -4,0 0,-4z M81,37l4,0 0,4 -4,0 0,-4z M85,37l4,0 0,4 -4,0 0,-4z M89,37l4,0 0,4 -4,0 0,-4z M93,37l4,0 0,4 -4,0 0,-4z M101,37l4,0 0,4 -4,0 0,-4z M109,37l4,0 0,4 -4,0 0,-4z M113,37l4,0 0,4 -4,0 0,-4z M141,37l4,0 0,4 -4,0 0,-4z M145,37l4,0 0,4 -4,0 0,-4z M165,37l4,0 0,4 -4,0 0,-4z M173,37l4,0 0,4 -4,0 0,-4z M181,37l4,0 0,4 -4,0 0,-4z M193,37l4,0 0,4 -4,0 0,-4z M1,41l4,0 0,4 -4,0 0,-4z M21,41l4,0 0,4 -4,0 0,-4z M25,41l4,0 0,4 -4,0 0,-4z M29,41l4,0 0,4 -4,0 0,-4z M33,41l4,0 0,4 -4,0 0,-4z M37,41l4,0 0,4 -4,0 0,-4z M41,41l4,0 0,4 -4,0 0,-4z M49,41l4,0 0,4 -4,0 0,-4z M53,41l4,0 0,4 -4,0 0,-4z M57,41l4,0 0,4 -4,0 0,-4z M61,41l4,0 0,4 -4,0 0,-4z M65,41l4,0 0,4 -4,0 0,-4z M81,41l4,0 0,4 -4,0 0,-4z M85,41l4,0 0,4 -4,0 0,-4z M97,41l4,0 0,4 -4,0 0,-4z M101,41l4,0 0,4 -4,0 0,-4z M105,41l4,0 0,4 -4,0 0,-4z M109,41l4,0 0,4 -4,0 0,-4z M121,41l4,0 0,4 -4,0 0,-4z M125,41l4,0 0,4 -4,0 0,-4z M129,41l4,0 0,4 -4,0 0,-4z M137,41l4,0 0,4 -4,0 0,-4z M141,41l4,0 0,4 -4,0 0,-4z M149,41l4,0 0,4 -4,0 0,-4z M161,41l4,0 0,4 -4,0 0,-4z M165,41l4,0 0,4 -4,0 0,-4z M177,41l4,0 0,4 -4,0 0,-4z M185,41l4,0 0,4 -4,0 0,-4z M193,41l4,0 0,4 -4,0 0,-4z M5,45l4,0 0,4 -4,0 0,-4z M13,45l4,0 0,4 -4,0 0,-4z M29,45l4,0 0,4 -4,0 0,-4z M33,45l4,0 0,4 -4,0 0,-4z M41,45l4,0 0,4 -4,0 0,-4z M45,45l4,0 0,4 -4,0 0,-4z M49,45l4,0 0,4 -4,0 0,-4z M53,45l4,0 0,4 -4,0 0,-4z M61,45l4,0 0,4 -4,0 0,-4z M65,45l4,0 0,4 -4,0 0,-4z M69,45l4,0 0,4 -4,0 0,-4z M73,45l4,0 0,4 -4,0 0,-4z M81,45l4,0 0,4 -4,0 0,-4z M85,45l4,0 0,4 -4,0 0,-4z M97,45l4,0 0,4 -4,0 0,-4z M101,45l4,0 0,4 -4,0 0,-4z M117,45l4,0 0,4 -4,0 0,-4z M137,45l4,0 0,4 -4,0 0,-4z M145,45l4,0 0,4 -4,0 0,-4z M161,45l4,0 0,4 -4,0 0,-4z M165,45l4,0 0,4 -4,0 0,-4z M189,45l4,0 0,4 -4,0 0,-4z M193,45l4,0 0,4 -4,0 0,-4z M1,49l4,0 0,4 -4,0 0,-4z M5,49l4,0 0,4 -4,0 0,-4z M9,49l4,0 0,4 -4,0 0,-4z M13,49l4,0 0,4 -4,0 0,-4z M25,49l4,0 0,4 -4,0 0,-4z M29,49l4,0 0,4 -4,0 0,-4z M33,49l4,0 0,4 -4,0 0,-4z M37,49l4,0 0,4 -4,0 0,-4z M45,49l4,0 0,4 -4,0 0,-4z M53,49l4,0 0,4 -4,0 0,-4z M57,49l4,0 0,4 -4,0 0,-4z M65,49l4,0 0,4 -4,0 0,-4z M69,49l4,0 0,4 -4,0 0,-4z M73,49l4,0 0,4 -4,0 0,-4z M89,49l4,0 0,4 -4,0 0,-4z M93,49l4,0 0,4 -4,0 0,-4z M101,49l4,0 0,4 -4,0 0,-4z M105,49l4,0 0,4 -4,0 0,-4z M113,49l4,0 0,4 -4,0 0,-4z M125,49l4,0 0,4 -4,0 0,-4z M129,49l4,0 0,4 -4,0 0,-4z M141,49l4,0 0,4 -4,0 0,-4z M145,49l4,0 0,4 -4,0 0,-4z M149,49l4,0 0,4 -4,0 0,-4z M173,49l4,0 0,4 -4,0 0,-4z M177,49l4,0 0,4 -4,0 0,-4z M193,49l4,0 0,4 -4,0 0,-4z M5,53l4,0 0,4 -4,0 0,-4z M9,53l4,0 0,4 -4,0 0,-4z M17,53l4,0 0,4 -4,0 0,-4z M21,53l4,0 0,4 -4,0 0,-4z M37,53l4,0 0,4 -4,0 0,-4z M45,53l4,0 0,4 -4,0 0,-4z M49,53l4,0 0,4 -4,0 0,-4z M53,53l4,0 0,4 -4,0 0,-4z M69,53l4,0 0,4 -4,0 0,-4z M73,53l4,0 0,4 -4,0 0,-4z M77,53l4,0 0,4 -4,0 0,-4z M89,53l4,0 0,4 -4,0 0,-4z M97,53l4,0 0,4 -4,0 0,-4z M109,53l4,0 0,4 -4,0 0,-4z M121,53l4,0 0,4 -4,0 0,-4z M137,53l4,0 0,4 -4,0 0,-4z M149,53l4,0 0,4 -4,0 0,-4z M157,53l4,0 0,4 -4,0 0,-4z M161,53l4,0 0,4 -4,0 0,-4z M173,53l4,0 0,4 -4,0 0,-4z M181,53l4,0 0,4 -4,0 0,-4z M189,53l4,0 0,4 -4,0 0,-4z M193,53l4,0 0,4 -4,0 0,-4z M9,57l4,0 0,4 -4,0 0,-4z M21,57l4,0 0,4 -4,0 0,-4z M25,57l4,0 0,4 -4,0 0,-4z M45,57l4,0 0,4 -4,0 0,-4z M49,57l4,0 0,4 -4,0 0,-4z M61,57l4,0 0,4 -4,0 0,-4z M77,57l4,0 0,4 -4,0 0,-4z M81,57l4,0 0,4 -4,0 0,-4z M89,57l4,0 0,4 -4,0 0,-4z M97,57l4,0 0,4 -4,0 0,-4z M117,57l4,0 0,4 -4,0 0,-4z M121,57l4,0 0,4 -4,0 0,-4z M129,57l4,0 0,4 -4,0 0,-4z M133,57l4,0 0,4 -4,0 0,-4z M145,57l4,0 0,4 -4,0 0,-4z M149,57l4,0 0,4 -4,0 0,-4z M153,57l4,0 0,4 -4,0 0,-4z M165,57l4,0 0,4 -4,0 0,-4z M185,57l4,0 0,4 -4,0 0,-4z M193,57l4,0 0,4 -4,0 0,-4z M5,61l4,0 0,4 -4,0 0,-4z M13,61l4,0 0,4 -4,0 0,-4z M33,61l4,0 0,4 -4,0 0,-4z M37,61l4,0 0,4 -4,0 0,-4z M45,61l4,0 0,4 -4,0 0,-4z M53,61l4,0 0,4 -4,0 0,-4z M57,61l4,0 0,4 -4,0 0,-4z M73,61l4,0 0,4 -4,0 0,-4z M77,61l4,0 0,4 -4,0 0,-4z M85,61l4,0 0,4 -4,0 0,-4z M101,61l4,0 0,4 -4,0 0,-4z M105,61l4,0 0,4 -4,0 0,-4z M121,61l4,0 0,4 -4,0 0,-4z M125,61l4,0 0,4 -4,0 0,-4z M129,61l4,0 0,4 -4,0 0,-4z M133,61l4,0 0,4 -4,0 0,-4z M141,61l4,0 0,4 -4,0 0,-4z M145,61l4,0 0,4 -4,0 0,-4z M157,61l4,0 0,4 -4,0 0,-4z M161,61l4,0 0,4 -4,0 0,-4z M173,61l4,0 0,4 -4,0 0,-4z M177,61l4,0 0,4 -4,0 0,-4z M189,61l4,0 0,4 -4,0 0,-4z M193,61l4,0 0,4 -4,0 0,-4z M9,65l4,0 0,4 -4,0 0,-4z M21,65l4,0 0,4 -4,0 0,-4z M25,65l4,0 0,4 -4,0 0,-4z M29,65l4,0 0,4 -4,0 0,-4z M41,65l4,0 0,4 -4,0 0,-4z M85,65l4,0 0,4 -4,0 0,-4z M89,65l4,0 0,4 -4,0 0,-4z M105,65l4,0 0,4 -4,0 0,-4z M113,65l4,0 0,4 -4,0 0,-4z M121,65l4,0 0,4 -4,0 0,-4z M129,65l4,0 0,4 -4,0 0,-4z M133,65l4,0 0,4 -4,0 0,-4z M141,65l4,0 0,4 -4,0 0,-4z M145,65l4,0 0,4 -4,0 0,-4z M149,65l4,0 0,4 -4,0 0,-4z M153,65l4,0 0,4 -4,0 0,-4z M161,65l4,0 0,4 -4,0 0,-4z M177,65l4,0 0,4 -4,0 0,-4z M185,65l4,0 0,4 -4,0 0,-4z M193,65l4,0 0,4 -4,0 0,-4z M5,69l4,0 0,4 -4,0 0,-4z M21,69l4,0 0,4 -4,0 0,-4z M37,69l4,0 0,4 -4,0 0,-4z M45,69l4,0 0,4 -4,0 0,-4z M57,69l4,0 0,4 -4,0 0,-4z M61,69l4,0 0,4 -4,0 0,-4z M65,69l4,0 0,4 -4,0 0,-4z M93,69l4,0 0,4 -4,0 0,-4z M97,69l4,0 0,4 -4,0 0,-4z M101,69l4,0 0,4 -4,0 0,-4z M105,69l4,0 0,4 -4,0 0,-4z M113,69l4,0 0,4 -4,0 0,-4z M133,69l4,0 0,4 -4,0 0,-4z M145,69l4,0 0,4 -4,0 0,-4z M149,69l4,0 0,4 -4,0 0,-4z M153,69l4,0 0,4 -4,0 0,-4z M165,69l4,0 0,4 -4,0 0,-4z M181,69l4,0 0,4 -4,0 0,-4z M185,69l4,0 0,4 -4,0 0,-4z M193,69l4,0 0,4 -4,0 0,-4z M5,73l4,0 0,4 -4,0 0,-4z M13,73l4,0 0,4 -4,0 0,-4z M17,73l4,0 0,4 -4,0 0,-4z M21,73l4,0 0,4 -4,0 0,-4z M25,73l4,0 0,4 -4,0 0,-4z M29,73l4,0 0,4 -4,0 0,-4z M33,73l4,0 0,4 -4,0 0,-4z M49,73l4,0 0,4 -4,0 0,-4z M53,73l4,0 0,4 -4,0 0,-4z M65,73l4,0 0,4 -4,0 0,-4z M73,73l4,0 0,4 -4,0 0,-4z M77,73l4,0 0,4 -4,0 0,-4z M81,73l4,0 0,4 -4,0 0,-4z M85,73l4,0 0,4 -4,0 0,-4z M89,73l4,0 0,4 -4,0 0,-4z M93,73l4,0 0,4 -4,0 0,-4z M97,73l4,0 0,4 -4,0 0,-4z M101,73l4,0 0,4 -4,0 0,-4z M109,73l4,0 0,4 -4,0 0,-4z M117,73l4,0 0,4 -4,0 0,-4z M121,73l4,0 0,4 -4,0 0,-4z M125,73l4,0 0,4 -4,0 0,-4z M133,73l4,0 0,4 -4,0 0,-4z M137,73l4,0 0,4 -4,0 0,-4z M145,73l4,0 0,4 -4,0 0,-4z M153,73l4,0 0,4 -4,0 0,-4z M157,73l4,0 0,4 -4,0 0,-4z M161,73l4,0 0,4 -4,0 0,-4z M173,73l4,0 0,4 -4,0 0,-4z M177,73l4,0 0,4 -4,0 0,-4z M185,73l4,0 0,4 -4,0 0,-4z M189,73l4,0 0,4 -4,0 0,-4z M193,73l4,0 0,4 -4,0 0,-4z M5,77l4,0 0,4 -4,0 0,-4z M9,77l4,0 0,4 -4,0 0,-4z M13,77l4,0 0,4 -4,0 0,-4z M17,77l4,0 0,4 -4,0 0,-4z M29,77l4,0 0,4 -4,0 0,-4z M33,77l4,0 0,4 -4,0 0,-4z M41,77l4,0 0,4 -4,0 0,-4z M45,77l4,0 0,4 -4,0 0,-4z M49,77l4,0 0,4 -4,0 0,-4z M53,77l4,0 0,4 -4,0 0,-4z M57,77l4,0 0,4 -4,0 0,-4z M61,77l4,0 0,4 -4,0 0,-4z M65,77l4,0 0,4 -4,0 0,-4z M69,77l4,0 0,4 -4,0 0,-4z M81,77l4,0 0,4 -4,0 0,-4z M85,77l4,0 0,4 -4,0 0,-4z M93,77l4,0 0,4 -4,0 0,-4z M109,77l4,0 0,4 -4,0 0,-4z M113,77l4,0 0,4 -4,0 0,-4z M117,77l4,0 0,4 -4,0 0,-4z M133,77l4,0 0,4 -4,0 0,-4z M137,77l4,0 0,4 -4,0 0,-4z M145,77l4,0 0,4 -4,0 0,-4z M149,77l4,0 0,4 -4,0 0,-4z M153,77l4,0 0,4 -4,0 0,-4z M161,77l4,0 0,4 -4,0 0,-4z M165,77l4,0 0,4 -4,0 0,-4z M173,77l4,0 0,4 -4,0 0,-4z M177,77l4,0 0,4 -4,0 0,-4z M185,77l4,0 0,4 -4,0 0,-4z M193,77l4,0 0,4 -4,0 0,-4z M1,81l4,0 0,4 -4,0 0,-4z M9,81l4,0 0,4 -4,0 0,-4z M13,81l4,0 0,4 -4,0 0,-4z M25,81l4,0 0,4 -4,0 0,-4z M33,81l4,0 0,4 -4,0 0,-4z M37,81l4,0 0,4 -4,0 0,-4z M41,81l4,0 0,4 -4,0 0,-4z M49,81l4,0 0,4 -4,0 0,-4z M57,81l4,0 0,4 -4,0 0,-4z M65,81l4,0 0,4 -4,0 0,-4z M69,81l4,0 0,4 -4,0 0,-4z M73,81l4,0 0,4 -4,0 0,-4z M77,81l4,0 0,4 -4,0 0,-4z M89,81l4,0 0,4 -4,0 0,-4z M97,81l4,0 0,4 -4,0 0,-4z M113,81l4,0 0,4 -4,0 0,-4z M125,81l4,0 0,4 -4,0 0,-4z M133,81l4,0 0,4 -4,0 0,-4z M137,81l4,0 0,4 -4,0 0,-4z M145,81l4,0 0,4 -4,0 0,-4z M149,81l4,0 0,4 -4,0 0,-4z M153,81l4,0 0,4 -4,0 0,-4z M165,81l4,0 0,4 -4,0 0,-4z M169,81l4,0 0,4 -4,0 0,-4z M173,81l4,0 0,4 -4,0 0,-4z M181,81l4,0 0,4 -4,0 0,-4z M193,81l4,0 0,4 -4,0 0,-4z M9,85l4,0 0,4 -4,0 0,-4z M13,85l4,0 0,4 -4,0 0,-4z M17,85l4,0 0,4 -4,0 0,-4z M33,85l4,0 0,4 -4,0 0,-4z M37,85l4,0 0,4 -4,0 0,-4z M49,85l4,0 0,4 -4,0 0,-4z M61,85l4,0 0,4 -4,0 0,-4z M73,85l4,0 0,4 -4,0 0,-4z M81,85l4,0 0,4 -4,0 0,-4z M93,85l4,0 0,4 -4,0 0,-4z M97,85l4,0 0,4 -4,0 0,-4z M101,85l4,0 0,4 -4,0 0,-4z M113,85l4,0 0,4 -4,0 0,-4z M121,85l4,0 0,4 -4,0 0,-4z M129,85l4,0 0,4 -4,0 0,-4z M149,85l4,0 0,4 -4,0 0,-4z M173,85l4,0 0,4 -4,0 0,-4z M185,85l4,0 0,4 -4,0 0,-4z M189,85l4,0 0,4 -4,0 0,-4z M193,85l4,0 0,4 -4,0 0,-4z M1,89l4,0 0,4 -4,0 0,-4z M5,89l4,0 0,4 -4,0 0,-4z M9,89l4,0 0,4 -4,0 0,-4z M13,89l4,0 0,4 -4,0 0,-4z M17,89l4,0 0,4 -4,0 0,-4z M21,89l4,0 0,4 -4,0 0,-4z M25,89l4,0 0,4 -4,0 0,-4z M29,89l4,0 0,4 -4,0 0,-4z M33,89l4,0 0,4 -4,0 0,-4z M37,89l4,0 0,4 -4,0 0,-4z M41,89l4,0 0,4 -4,0 0,-4z M45,89l4,0 0,4 -4,0 0,-4z M53,89l4,0 0,4 -4,0 0,-4z M69,89l4,0 0,4 -4,0 0,-4z M73,89l4,0 0,4 -4,0 0,-4z M77,89l4,0 0,4 -4,0 0,-4z M81,89l4,0 0,4 -4,0 0,-4z M85,89l4,0 0,4 -4,0 0,-4z M89,89l4,0 0,4 -4,0 0,-4z M93,89l4,0 0,4 -4,0 0,-4z M97,89l4,0 0,4 -4,0 0,-4z M101,89l4,0 0,4 -4,0 0,-4z M105,89l4,0 0,4 -4,0 0,-4z M109,89l4,0 0,4 -4,0 0,-4z M121,89l4,0 0,4 -4,0 0,-4z M125,89l4,0 0,4 -4,0 0,-4z M129,89l4,0 0,4 -4,0 0,-4z M133,89l4,0 0,4 -4,0 0,-4z M137,89l4,0 0,4 -4,0 0,-4z M141,89l4,0 0,4 -4,0 0,-4z M145,89l4,0 0,4 -4,0 0,-4z M149,89l4,0 0,4 -4,0 0,-4z M161,89l4,0 0,4 -4,0 0,-4z M165,89l4,0 0,4 -4,0 0,-4z M169,89l4,0 0,4 -4,0 0,-4z M173,89l4,0 0,4 -4,0 0,-4z M177,89l4,0 0,4 -4,0 0,-4z M181,89l4,0 0,4 -4,0 0,-4z M185,89l4,0 0,4 -4,0 0,-4z M189,89l4,0 0,4 -4,0 0,-4z M193,89l4,0 0,4 -4,0 0,-4z M5,93l4,0 0,4 -4,0 0,-4z M9,93l4,0 0,4 -4,0 0,-4z M17,93l4,0 0,4 -4,0 0,-4z M33,93l4,0 0,4 -4,0 0,-4z M41,93l4,0 0,4 -4,0 0,-4z M45,93l4,0 0,4 -4,0 0,-4z M53,93l4,0 0,4 -4,0 0,-4z M57,93l4,0 0,4 -4,0 0,-4z M61,93l4,0 0,4 -4,0 0,-4z M65,93l4,0 0,4 -4,0 0,-4z M81,93l4,0 0,4 -4,0 0,-4z M89,93l4,0 0,4 -4,0 0,-4z M105,93l4,0 0,4 -4,0 0,-4z M109,93l4,0 0,4 -4,0 0,-4z M113,93l4,0 0,4 -4,0 0,-4z M117,93l4,0 0,4 -4,0 0,-4z M121,93l4,0 0,4 -4,0 0,-4z M125,93l4,0 0,4 -4,0 0,-4z M129,93l4,0 0,4 -4,0 0,-4z M133,93l4,0 0,4 -4,0 0,-4z M145,93l4,0 0,4 -4,0 0,-4z M149,93l4,0 0,4 -4,0 0,-4z M153,93l4,0 0,4 -4,0 0,-4z M157,93l4,0 0,4 -4,0 0,-4z M161,93l4,0 0,4 -4,0 0,-4z M177,93l4,0 0,4 -4,0 0,-4z M189,93l4,0 0,4 -4,0 0,-4z M1,97l4,0 0,4 -4,0 0,-4z M5,97l4,0 0,4 -4,0 0,-4z M17,97l4,0 0,4 -4,0 0,-4z M25,97l4,0 0,4 -4,0 0,-4z M33,97l4,0 0,4 -4,0 0,-4z M37,97l4,0 0,4 -4,0 0,-4z M45,97l4,0 0,4 -4,0 0,-4z M53,97l4,0 0,4 -4,0 0,-4z M57,97l4,0 0,4 -4,0 0,-4z M61,97l4,0 0,4 -4,0 0,-4z M77,97l4,0 0,4 -4,0 0,-4z M85,97l4,0 0,4 -4,0 0,-4z M89,97l4,0 0,4 -4,0 0,-4z M97,97l4,0 0,4 -4,0 0,-4z M105,97l4,0 0,4 -4,0 0,-4z M109,97l4,0 0,4 -4,0 0,-4z M117,97l4,0 0,4 -4,0 0,-4z M125,97l4,0 0,4 -4,0 0,-4z M133,97l4,0 0,4 -4,0 0,-4z M145,97l4,0 0,4 -4,0 0,-4z M149,97l4,0 0,4 -4,0 0,-4z M157,97l4,0 0,4 -4,0 0,-4z M161,97l4,0 0,4 -4,0 0,-4z M169,97l4,0 0,4 -4,0 0,-4z M177,97l4,0 0,4 -4,0 0,-4z M189,97l4,0 0,4 -4,0 0,-4z M5,101l4,0 0,4 -4,0 0,-4z M13,101l4,0 0,4 -4,0 0,-4z M17,101l4,0 0,4 -4,0 0,-4z M33,101l4,0 0,4 -4,0 0,-4z M37,101l4,0 0,4 -4,0 0,-4z M53,101l4,0 0,4 -4,0 0,-4z M57,101l4,0 0,4 -4,0 0,-4z M61,101l4,0 0,4 -4,0 0,-4z M77,101l4,0 0,4 -4,0 0,-4z M85,101l4,0 0,4 -4,0 0,-4z M89,101l4,0 0,4 -4,0 0,-4z M105,101l4,0 0,4 -4,0 0,-4z M113,101l4,0 0,4 -4,0 0,-4z M117,101l4,0 0,4 -4,0 0,-4z M129,101l4,0 0,4 -4,0 0,-4z M137,101l4,0 0,4 -4,0 0,-4z M149,101l4,0 0,4 -4,0 0,-4z M161,101l4,0 0,4 -4,0 0,-4z M177,101l4,0 0,4 -4,0 0,-4z M185,101l4,0 0,4 -4,0 0,-4z M189,101l4,0 0,4 -4,0 0,-4z M193,101l4,0 0,4 -4,0 0,-4z M5,105l4,0 0,4 -4,0 0,-4z M9,105l4,0 0,4 -4,0 0,-4z M17,105l4,0 0,4 -4,0 0,-4z M21,105l4,0 0,4 -4,0 0,-4z M25,105l4,0 0,4 -4,0 0,-4z M29,105l4,0 0,4 -4,0 0,-4z M33,105l4,0 0,4 -4,0 0,-4z M41,105l4,0 0,4 -4,0 0,-4z M45,105l4,0 0,4 -4,0 0,-4z M49,105l4,0 0,4 -4,0 0,-4z M53,105l4,0 0,4 -4,0 0,-4z M69,105l4,0 0,4 -4,0 0,-4z M77,105l4,0 0,4 -4,0 0,-4z M81,105l4,0 0,4 -4,0 0,-4z M85,105l4,0 0,4 -4,0 0,-4z M89,105l4,0 0,4 -4,0 0,-4z M93,105l4,0 0,4 -4,0 0,-4z M97,105l4,0 0,4 -4,0 0,-4z M101,105l4,0 0,4 -4,0 0,-4z M105,105l4,0 0,4 -4,0 0,-4z M109,105l4,0 0,4 -4,0 0,-4z M113,105l4,0 0,4 -4,0 0,-4z M117,105l4,0 0,4 -4,0 0,-4z M125,105l4,0 0,4 -4,0 0,-4z M129,105l4,0 0,4 -4,0 0,-4z M133,105l4,0 0,4 -4,0 0,-4z M153,105l4,0 0,4 -4,0 0,-4z M161,105l4,0 0,4 -4,0 0,-4z M165,105l4,0 0,4 -4,0 0,-4z M169,105l4,0 0,4 -4,0 0,-4z M173,105l4,0 0,4 -4,0 0,-4z M177,105l4,0 0,4 -4,0 0,-4z M181,105l4,0 0,4 -4,0 0,-4z M185,105l4,0 0,4 -4,0 0,-4z M193,105l4,0 0,4 -4,0 0,-4z M21,109l4,0 0,4 -4,0 0,-4z M29,109l4,0 0,4 -4,0 0,-4z M37,109l4,0 0,4 -4,0 0,-4z M49,109l4,0 0,4 -4,0 0,-4z M53,109l4,0 0,4 -4,0 0,-4z M73,109l4,0 0,4 -4,0 0,-4z M77,109l4,0 0,4 -4,0 0,-4z M97,109l4,0 0,4 -4,0 0,-4z M101,109l4,0 0,4 -4,0 0,-4z M105,109l4,0 0,4 -4,0 0,-4z M109,109l4,0 0,4 -4,0 0,-4z M113,109l4,0 0,4 -4,0 0,-4z M117,109l4,0 0,4 -4,0 0,-4z M129,109l4,0 0,4 -4,0 0,-4z M133,109l4,0 0,4 -4,0 0,-4z M141,109l4,0 0,4 -4,0 0,-4z M145,109l4,0 0,4 -4,0 0,-4z M153,109l4,0 0,4 -4,0 0,-4z M161,109l4,0 0,4 -4,0 0,-4z M169,109l4,0 0,4 -4,0 0,-4z M181,109l4,0 0,4 -4,0 0,-4z M193,109l4,0 0,4 -4,0 0,-4z M21,113l4,0 0,4 -4,0 0,-4z M25,113l4,0 0,4 -4,0 0,-4z M29,113l4,0 0,4 -4,0 0,-4z M41,113l4,0 0,4 -4,0 0,-4z M53,113l4,0 0,4 -4,0 0,-4z M57,113l4,0 0,4 -4,0 0,-4z M69,113l4,0 0,4 -4,0 0,-4z M77,113l4,0 0,4 -4,0 0,-4z M85,113l4,0 0,4 -4,0 0,-4z M93,113l4,0 0,4 -4,0 0,-4z M101,113l4,0 0,4 -4,0 0,-4z M113,113l4,0 0,4 -4,0 0,-4z M129,113l4,0 0,4 -4,0 0,-4z M133,113l4,0 0,4 -4,0 0,-4z M141,113l4,0 0,4 -4,0 0,-4z M145,113l4,0 0,4 -4,0 0,-4z M161,113l4,0 0,4 -4,0 0,-4z M165,113l4,0 0,4 -4,0 0,-4z M173,113l4,0 0,4 -4,0 0,-4z M185,113l4,0 0,4 -4,0 0,-4z M193,113l4,0 0,4 -4,0 0,-4z M1,117l4,0 0,4 -4,0 0,-4z M5,117l4,0 0,4 -4,0 0,-4z M9,117l4,0 0,4 -4,0 0,-4z M13,117l4,0 0,4 -4,0 0,-4z M21,117l4,0 0,4 -4,0 0,-4z M37,117l4,0 0,4 -4,0 0,-4z M45,117l4,0 0,4 -4,0 0,-4z M53,117l4,0 0,4 -4,0 0,-4z M81,117l4,0 0,4 -4,0 0,-4z M85,117l4,0 0,4 -4,0 0,-4z M105,117l4,0 0,4 -4,0 0,-4z M113,117l4,0 0,4 -4,0 0,-4z M121,117l4,0 0,4 -4,0 0,-4z M125,117l4,0 0,4 -4,0 0,-4z M153,117l4,0 0,4 -4,0 0,-4z M177,117l4,0 0,4 -4,0 0,-4z M185,117l4,0 0,4 -4,0 0,-4z M189,117l4,0 0,4 -4,0 0,-4z M193,117l4,0 0,4 -4,0 0,-4z M9,121l4,0 0,4 -4,0 0,-4z M13,121l4,0 0,4 -4,0 0,-4z M21,121l4,0 0,4 -4,0 0,-4z M25,121l4,0 0,4 -4,0 0,-4z M41,121l4,0 0,4 -4,0 0,-4z M45,121l4,0 0,4 -4,0 0,-4z M49,121l4,0 0,4 -4,0 0,-4z M53,121l4,0 0,4 -4,0 0,-4z M61,121l4,0 0,4 -4,0 0,-4z M65,121l4,0 0,4 -4,0 0,-4z M73,121l4,0 0,4 -4,0 0,-4z M97,121l4,0 0,4 -4,0 0,-4z M113,121l4,0 0,4 -4,0 0,-4z M117,121l4,0 0,4 -4,0 0,-4z M125,121l4,0 0,4 -4,0 0,-4z M145,121l4,0 0,4 -4,0 0,-4z M165,121l4,0 0,4 -4,0 0,-4z M169,121l4,0 0,4 -4,0 0,-4z M177,121l4,0 0,4 -4,0 0,-4z M181,121l4,0 0,4 -4,0 0,-4z M189,121l4,0 0,4 -4,0 0,-4z M193,121l4,0 0,4 -4,0 0,-4z M5,125l4,0 0,4 -4,0 0,-4z M13,125l4,0 0,4 -4,0 0,-4z M17,125l4,0 0,4 -4,0 0,-4z M21,125l4,0 0,4 -4,0 0,-4z M29,125l4,0 0,4 -4,0 0,-4z M33,125l4,0 0,4 -4,0 0,-4z M49,125l4,0 0,4 -4,0 0,-4z M53,125l4,0 0,4 -4,0 0,-4z M65,125l4,0 0,4 -4,0 0,-4z M69,125l4,0 0,4 -4,0 0,-4z M73,125l4,0 0,4 -4,0 0,-4z M77,125l4,0 0,4 -4,0 0,-4z M81,125l4,0 0,4 -4,0 0,-4z M89,125l4,0 0,4 -4,0 0,-4z M93,125l4,0 0,4 -4,0 0,-4z M101,125l4,0 0,4 -4,0 0,-4z M113,125l4,0 0,4 -4,0 0,-4z M125,125l4,0 0,4 -4,0 0,-4z M137,125l4,0 0,4 -4,0 0,-4z M149,125l4,0 0,4 -4,0 0,-4z M153,125l4,0 0,4 -4,0 0,-4z M165,125l4,0 0,4 -4,0 0,-4z M169,125l4,0 0,4 -4,0 0,-4z M173,125l4,0 0,4 -4,0 0,-4z M177,125l4,0 0,4 -4,0 0,-4z M185,125l4,0 0,4 -4,0 0,-4z M1,129l4,0 0,4 -4,0 0,-4z M9,129l4,0 0,4 -4,0 0,-4z M17,129l4,0 0,4 -4,0 0,-4z M21,129l4,0 0,4 -4,0 0,-4z M25,129l4,0 0,4 -4,0 0,-4z M33,129l4,0 0,4 -4,0 0,-4z M37,129l4,0 0,4 -4,0 0,-4z M41,129l4,0 0,4 -4,0 0,-4z M49,129l4,0 0,4 -4,0 0,-4z M53,129l4,0 0,4 -4,0 0,-4z M57,129l4,0 0,4 -4,0 0,-4z M69,129l4,0 0,4 -4,0 0,-4z M73,129l4,0 0,4 -4,0 0,-4z M81,129l4,0 0,4 -4,0 0,-4z M93,129l4,0 0,4 -4,0 0,-4z M97,129l4,0 0,4 -4,0 0,-4z M105,129l4,0 0,4 -4,0 0,-4z M113,129l4,0 0,4 -4,0 0,-4z M121,129l4,0 0,4 -4,0 0,-4z M133,129l4,0 0,4 -4,0 0,-4z M137,129l4,0 0,4 -4,0 0,-4z M141,129l4,0 0,4 -4,0 0,-4z M145,129l4,0 0,4 -4,0 0,-4z M149,129l4,0 0,4 -4,0 0,-4z M161,129l4,0 0,4 -4,0 0,-4z M165,129l4,0 0,4 -4,0 0,-4z M169,129l4,0 0,4 -4,0 0,-4z M173,129l4,0 0,4 -4,0 0,-4z M177,129l4,0 0,4 -4,0 0,-4z M193,129l4,0 0,4 -4,0 0,-4z M21,133l4,0 0,4 -4,0 0,-4z M37,133l4,0 0,4 -4,0 0,-4z M53,133l4,0 0,4 -4,0 0,-4z M77,133l4,0 0,4 -4,0 0,-4z M85,133l4,0 0,4 -4,0 0,-4z M89,133l4,0 0,4 -4,0 0,-4z M97,133l4,0 0,4 -4,0 0,-4z M101,133l4,0 0,4 -4,0 0,-4z M109,133l4,0 0,4 -4,0 0,-4z M117,133l4,0 0,4 -4,0 0,-4z M121,133l4,0 0,4 -4,0 0,-4z M149,133l4,0 0,4 -4,0 0,-4z M157,133l4,0 0,4 -4,0 0,-4z M165,133l4,0 0,4 -4,0 0,-4z M193,133l4,0 0,4 -4,0 0,-4z M13,137l4,0 0,4 -4,0 0,-4z M17,137l4,0 0,4 -4,0 0,-4z M25,137l4,0 0,4 -4,0 0,-4z M29,137l4,0 0,4 -4,0 0,-4z M33,137l4,0 0,4 -4,0 0,-4z M45,137l4,0 0,4 -4,0 0,-4z M49,137l4,0 0,4 -4,0 0,-4z M53,137l4,0 0,4 -4,0 0,-4z M57,137l4,0 0,4 -4,0 0,-4z M65,137l4,0 0,4 -4,0 0,-4z M69,137l4,0 0,4 -4,0 0,-4z M73,137l4,0 0,4 -4,0 0,-4z M77,137l4,0 0,4 -4,0 0,-4z M93,137l4,0 0,4 -4,0 0,-4z M101,137l4,0 0,4 -4,0 0,-4z M105,137l4,0 0,4 -4,0 0,-4z M117,137l4,0 0,4 -4,0 0,-4z M125,137l4,0 0,4 -4,0 0,-4z M129,137l4,0 0,4 -4,0 0,-4z M137,137l4,0 0,4 -4,0 0,-4z M145,137l4,0 0,4 -4,0 0,-4z M149,137l4,0 0,4 -4,0 0,-4z M165,137l4,0 0,4 -4,0 0,-4z M169,137l4,0 0,4 -4,0 0,-4z M177,137l4,0 0,4 -4,0 0,-4z M189,137l4,0 0,4 -4,0 0,-4z M193,137l4,0 0,4 -4,0 0,-4z M1,141l4,0 0,4 -4,0 0,-4z M9,141l4,0 0,4 -4,0 0,-4z M17,141l4,0 0,4 -4,0 0,-4z M21,141l4,0 0,4 -4,0 0,-4z M37,141l4,0 0,4 -4,0 0,-4z M45,141l4,0 0,4 -4,0 0,-4z M57,141l4,0 0,4 -4,0 0,-4z M61,141l4,0 0,4 -4,0 0,-4z M65,141l4,0 0,4 -4,0 0,-4z M69,141l4,0 0,4 -4,0 0,-4z M77,141l4,0 0,4 -4,0 0,-4z M93,141l4,0 0,4 -4,0 0,-4z M125,141l4,0 0,4 -4,0 0,-4z M145,141l4,0 0,4 -4,0 0,-4z M149,141l4,0 0,4 -4,0 0,-4z M153,141l4,0 0,4 -4,0 0,-4z M165,141l4,0 0,4 -4,0 0,-4z M169,141l4,0 0,4 -4,0 0,-4z M177,141l4,0 0,4 -4,0 0,-4z M1,145l4,0 0,4 -4,0 0,-4z M9,145l4,0 0,4 -4,0 0,-4z M21,145l4,0 0,4 -4,0 0,-4z M25,145l4,0 0,4 -4,0 0,-4z M45,145l4,0 0,4 -4,0 0,-4z M49,145l4,0 0,4 -4,0 0,-4z M61,145l4,0 0,4 -4,0 0,-4z M65,145l4,0 0,4 -4,0 0,-4z M69,145l4,0 0,4 -4,0 0,-4z M81,145l4,0 0,4 -4,0 0,-4z M85,145l4,0 0,4 -4,0 0,-4z M97,145l4,0 0,4 -4,0 0,-4z M105,145l4,0 0,4 -4,0 0,-4z M109,145l4,0 0,4 -4,0 0,-4z M113,145l4,0 0,4 -4,0 0,-4z M117,145l4,0 0,4 -4,0 0,-4z M129,145l4,0 0,4 -4,0 0,-4z M137,145l4,0 0,4 -4,0 0,-4z M141,145l4,0 0,4 -4,0 0,-4z M145,145l4,0 0,4 -4,0 0,-4z M153,145l4,0 0,4 -4,0 0,-4z M165,145l4,0 0,4 -4,0 0,-4z M189,145l4,0 0,4 -4,0 0,-4z M13,149l4,0 0,4 -4,0 0,-4z M17,149l4,0 0,4 -4,0 0,-4z M21,149l4,0 0,4 -4,0 0,-4z M37,149l4,0 0,4 -4,0 0,-4z M41,149l4,0 0,4 -4,0 0,-4z M45,149l4,0 0,4 -4,0 0,-4z M53,149l4,0 0,4 -4,0 0,-4z M57,149l4,0 0,4 -4,0 0,-4z M61,149l4,0 0,4 -4,0 0,-4z M65,149l4,0 0,4 -4,0 0,-4z M69,149l4,0 0,4 -4,0 0,-4z M77,149l4,0 0,4 -4,0 0,-4z M81,149l4,0 0,4 -4,0 0,-4z M85,149l4,0 0,4 -4,0 0,-4z M93,149l4,0 0,4 -4,0 0,-4z M97,149l4,0 0,4 -4,0 0,-4z M101,149l4,0 0,4 -4,0 0,-4z M105,149l4,0 0,4 -4,0 0,-4z M109,149l4,0 0,4 -4,0 0,-4z M113,149l4,0 0,4 -4,0 0,-4z M117,149l4,0 0,4 -4,0 0,-4z M121,149l4,0 0,4 -4,0 0,-4z M125,149l4,0 0,4 -4,0 0,-4z M129,149l4,0 0,4 -4,0 0,-4z M137,149l4,0 0,4 -4,0 0,-4z M149,149l4,0 0,4 -4,0 0,-4z M157,149l4,0 0,4 -4,0 0,-4z M173,149l4,0 0,4 -4,0 0,-4z M185,149l4,0 0,4 -4,0 0,-4z M193,149l4,0 0,4 -4,0 0,-4z M5,153l4,0 0,4 -4,0 0,-4z M21,153l4,0 0,4 -4,0 0,-4z M25,153l4,0 0,4 -4,0 0,-4z M29,153l4,0 0,4 -4,0 0,-4z M37,153l4,0 0,4 -4,0 0,-4z M49,153l4,0 0,4 -4,0 0,-4z M65,153l4,0 0,4 -4,0 0,-4z M73,153l4,0 0,4 -4,0 0,-4z M89,153l4,0 0,4 -4,0 0,-4z M93,153l4,0 0,4 -4,0 0,-4z M117,153l4,0 0,4 -4,0 0,-4z M133,153l4,0 0,4 -4,0 0,-4z M153,153l4,0 0,4 -4,0 0,-4z M169,153l4,0 0,4 -4,0 0,-4z M173,153l4,0 0,4 -4,0 0,-4z M181,153l4,0 0,4 -4,0 0,-4z M185,153l4,0 0,4 -4,0 0,-4z M193,153l4,0 0,4 -4,0 0,-4z M5,157l4,0 0,4 -4,0 0,-4z M9,157l4,0 0,4 -4,0 0,-4z M13,157l4,0 0,4 -4,0 0,-4z M29,157l4,0 0,4 -4,0 0,-4z M33,157l4,0 0,4 -4,0 0,-4z M41,157l4,0 0,4 -4,0 0,-4z M45,157l4,0 0,4 -4,0 0,-4z M61,157l4,0 0,4 -4,0 0,-4z M73,157l4,0 0,4 -4,0 0,-4z M85,157l4,0 0,4 -4,0 0,-4z M89,157l4,0 0,4 -4,0 0,-4z M93,157l4,0 0,4 -4,0 0,-4z M101,157l4,0 0,4 -4,0 0,-4z M109,157l4,0 0,4 -4,0 0,-4z M117,157l4,0 0,4 -4,0 0,-4z M121,157l4,0 0,4 -4,0 0,-4z M125,157l4,0 0,4 -4,0 0,-4z M129,157l4,0 0,4 -4,0 0,-4z M137,157l4,0 0,4 -4,0 0,-4z M145,157l4,0 0,4 -4,0 0,-4z M153,157l4,0 0,4 -4,0 0,-4z M165,157l4,0 0,4 -4,0 0,-4z M169,157l4,0 0,4 -4,0 0,-4z M173,157l4,0 0,4 -4,0 0,-4z M177,157l4,0 0,4 -4,0 0,-4z M193,157l4,0 0,4 -4,0 0,-4z M1,161l4,0 0,4 -4,0 0,-4z M5,161l4,0 0,4 -4,0 0,-4z M9,161l4,0 0,4 -4,0 0,-4z M25,161l4,0 0,4 -4,0 0,-4z M29,161l4,0 0,4 -4,0 0,-4z M33,161l4,0 0,4 -4,0 0,-4z M37,161l4,0 0,4 -4,0 0,-4z M41,161l4,0 0,4 -4,0 0,-4z M45,161l4,0 0,4 -4,0 0,-4z M49,161l4,0 0,4 -4,0 0,-4z M53,161l4,0 0,4 -4,0 0,-4z M61,161l4,0 0,4 -4,0 0,-4z M65,161l4,0 0,4 -4,0 0,-4z M69,161l4,0 0,4 -4,0 0,-4z M85,161l4,0 0,4 -4,0 0,-4z M89,161l4,0 0,4 -4,0 0,-4z M93,161l4,0 0,4 -4,0 0,-4z M97,161l4,0 0,4 -4,0 0,-4z M101,161l4,0 0,4 -4,0 0,-4z M105,161l4,0 0,4 -4,0 0,-4z M113,161l4,0 0,4 -4,0 0,-4z M129,161l4,0 0,4 -4,0 0,-4z M137,161l4,0 0,4 -4,0 0,-4z M141,161l4,0 0,4 -4,0 0,-4z M145,161l4,0 0,4 -4,0 0,-4z M149,161l4,0 0,4 -4,0 0,-4z M161,161l4,0 0,4 -4,0 0,-4z M165,161l4,0 0,4 -4,0 0,-4z M169,161l4,0 0,4 -4,0 0,-4z M173,161l4,0 0,4 -4,0 0,-4z M177,161l4,0 0,4 -4,0 0,-4z M185,161l4,0 0,4 -4,0 0,-4z M189,161l4,0 0,4 -4,0 0,-4z M33,165l4,0 0,4 -4,0 0,-4z M37,165l4,0 0,4 -4,0 0,-4z M45,165l4,0 0,4 -4,0 0,-4z M65,165l4,0 0,4 -4,0 0,-4z M69,165l4,0 0,4 -4,0 0,-4z M73,165l4,0 0,4 -4,0 0,-4z M81,165l4,0 0,4 -4,0 0,-4z M89,165l4,0 0,4 -4,0 0,-4z M105,165l4,0 0,4 -4,0 0,-4z M109,165l4,0 0,4 -4,0 0,-4z M121,165l4,0 0,4 -4,0 0,-4z M125,165l4,0 0,4 -4,0 0,-4z M129,165l4,0 0,4 -4,0 0,-4z M137,165l4,0 0,4 -4,0 0,-4z M145,165l4,0 0,4 -4,0 0,-4z M161,165l4,0 0,4 -4,0 0,-4z M177,165l4,0 0,4 -4,0 0,-4z M193,165l4,0 0,4 -4,0 0,-4z M1,169l4,0 0,4 -4,0 0,-4z M5,169l4,0 0,4 -4,0 0,-4z M9,169l4,0 0,4 -4,0 0,-4z M13,169l4,0 0,4 -4,0 0,-4z M17,169l4,0 0,4 -4,0 0,-4z M21,169l4,0 0,4 -4,0 0,-4z M25,169l4,0 0,4 -4,0 0,-4z M45,169l4,0 0,4 -4,0 0,-4z M49,169l4,0 0,4 -4,0 0,-4z M61,169l4,0 0,4 -4,0 0,-4z M77,169l4,0 0,4 -4,0 0,-4z M81,169l4,0 0,4 -4,0 0,-4z M85,169l4,0 0,4 -4,0 0,-4z M89,169l4,0 0,4 -4,0 0,-4z M97,169l4,0 0,4 -4,0 0,-4z M105,169l4,0 0,4 -4,0 0,-4z M109,169l4,0 0,4 -4,0 0,-4z M113,169l4,0 0,4 -4,0 0,-4z M121,169l4,0 0,4 -4,0 0,-4z M125,169l4,0 0,4 -4,0 0,-4z M129,169l4,0 0,4 -4,0 0,-4z M137,169l4,0 0,4 -4,0 0,-4z M141,169l4,0 0,4 -4,0 0,-4z M153,169l4,0 0,4 -4,0 0,-4z M157,169l4,0 0,4 -4,0 0,-4z M161,169l4,0 0,4 -4,0 0,-4z M169,169l4,0 0,4 -4,0 0,-4z M177,169l4,0 0,4 -4,0 0,-4z M185,169l4,0 0,4 -4,0 0,-4z M189,169l4,0 0,4 -4,0 0,-4z M193,169l4,0 0,4 -4,0 0,-4z M1,173l4,0 0,4 -4,0 0,-4z M25,173l4,0 0,4 -4,0 0,-4z M37,173l4,0 0,4 -4,0 0,-4z M41,173l4,0 0,4 -4,0 0,-4z M49,173l4,0 0,4 -4,0 0,-4z M57,173l4,0 0,4 -4,0 0,-4z M77,173l4,0 0,4 -4,0 0,-4z M89,173l4,0 0,4 -4,0 0,-4z M105,173l4,0 0,4 -4,0 0,-4z M113,173l4,0 0,4 -4,0 0,-4z M117,173l4,0 0,4 -4,0 0,-4z M129,173l4,0 0,4 -4,0 0,-4z M133,173l4,0 0,4 -4,0 0,-4z M141,173l4,0 0,4 -4,0 0,-4z M145,173l4,0 0,4 -4,0 0,-4z M149,173l4,0 0,4 -4,0 0,-4z M153,173l4,0 0,4 -4,0 0,-4z M157,173l4,0 0,4 -4,0 0,-4z M161,173l4,0 0,4 -4,0 0,-4z M177,173l4,0 0,4 -4,0 0,-4z M185,173l4,0 0,4 -4,0 0,-4z M189,173l4,0 0,4 -4,0 0,-4z M193,173l4,0 0,4 -4,0 0,-4z M1,177l4,0 0,4 -4,0 0,-4z M9,177l4,0 0,4 -4,0 0,-4z M13,177l4,0 0,4 -4,0 0,-4z M17,177l4,0 0,4 -4,0 0,-4z M25,177l4,0 0,4 -4,0 0,-4z M49,177l4,0 0,4 -4,0 0,-4z M69,177l4,0 0,4 -4,0 0,-4z M77,177l4,0 0,4 -4,0 0,-4z M81,177l4,0 0,4 -4,0 0,-4z M85,177l4,0 0,4 -4,0 0,-4z M89,177l4,0 0,4 -4,0 0,-4z M93,177l4,0 0,4 -4,0 0,-4z M97,177l4,0 0,4 -4,0 0,-4z M101,177l4,0 0,4 -4,0 0,-4z M105,177l4,0 0,4 -4,0 0,-4z M109,177l4,0 0,4 -4,0 0,-4z M117,177l4,0 0,4 -4,0 0,-4z M125,177l4,0 0,4 -4,0 0,-4z M133,177l4,0 0,4 -4,0 0,-4z M137,177l4,0 0,4 -4,0 0,-4z M145,177l4,0 0,4 -4,0 0,-4z M149,177l4,0 0,4 -4,0 0,-4z M153,177l4,0 0,4 -4,0 0,-4z M161,177l4,0 0,4 -4,0 0,-4z M165,177l4,0 0,4 -4,0 0,-4z M169,177l4,0 0,4 -4,0 0,-4z M173,177l4,0 0,4 -4,0 0,-4z M177,177l4,0 0,4 -4,0 0,-4z M181,177l4,0 0,4 -4,0 0,-4z M1,181l4,0 0,4 -4,0 0,-4z M9,181l4,0 0,4 -4,0 0,-4z M13,181l4,0 0,4 -4,0 0,-4z M17,181l4,0 0,4 -4,0 0,-4z M25,181l4,0 0,4 -4,0 0,-4z M33,181l4,0 0,4 -4,0 0,-4z M37,181l4,0 0,4 -4,0 0,-4z M53,181l4,0 0,4 -4,0 0,-4z M57,181l4,0 0,4 -4,0 0,-4z M73,181l4,0 0,4 -4,0 0,-4z M97,181l4,0 0,4 -4,0 0,-4z M105,181l4,0 0,4 -4,0 0,-4z M133,181l4,0 0,4 -4,0 0,-4z M141,181l4,0 0,4 -4,0 0,-4z M157,181l4,0 0,4 -4,0 0,-4z M161,181l4,0 0,4 -4,0 0,-4z M173,181l4,0 0,4 -4,0 0,-4z M177,181l4,0 0,4 -4,0 0,-4z M185,181l4,0 0,4 -4,0 0,-4z M189,181l4,0 0,4 -4,0 0,-4z M1,185l4,0 0,4 -4,0 0,-4z M9,185l4,0 0,4 -4,0 0,-4z M13,185l4,0 0,4 -4,0 0,-4z M17,185l4,0 0,4 -4,0 0,-4z M25,185l4,0 0,4 -4,0 0,-4z M37,185l4,0 0,4 -4,0 0,-4z M41,185l4,0 0,4 -4,0 0,-4z M49,185l4,0 0,4 -4,0 0,-4z M61,185l4,0 0,4 -4,0 0,-4z M65,185l4,0 0,4 -4,0 0,-4z M69,185l4,0 0,4 -4,0 0,-4z M77,185l4,0 0,4 -4,0 0,-4z M81,185l4,0 0,4 -4,0 0,-4z M85,185l4,0 0,4 -4,0 0,-4z M89,185l4,0 0,4 -4,0 0,-4z M101,185l4,0 0,4 -4,0 0,-4z M105,185l4,0 0,4 -4,0 0,-4z M109,185l4,0 0,4 -4,0 0,-4z M121,185l4,0 0,4 -4,0 0,-4z M125,185l4,0 0,4 -4,0 0,-4z M137,185l4,0 0,4 -4,0 0,-4z M141,185l4,0 0,4 -4,0 0,-4z M145,185l4,0 0,4 -4,0 0,-4z M157,185l4,0 0,4 -4,0 0,-4z M165,185l4,0 0,4 -4,0 0,-4z M169,185l4,0 0,4 -4,0 0,-4z M177,185l4,0 0,4 -4,0 0,-4z M181,185l4,0 0,4 -4,0 0,-4z M185,185l4,0 0,4 -4,0 0,-4z M189,185l4,0 0,4 -4,0 0,-4z M193,185l4,0 0,4 -4,0 0,-4z M1,189l4,0 0,4 -4,0 0,-4z M25,189l4,0 0,4 -4,0 0,-4z M37,189l4,0 0,4 -4,0 0,-4z M53,189l4,0 0,4 -4,0 0,-4z M57,189l4,0 0,4 -4,0 0,-4z M61,189l4,0 0,4 -4,0 0,-4z M69,189l4,0 0,4 -4,0 0,-4z M73,189l4,0 0,4 -4,0 0,-4z M85,189l4,0 0,4 -4,0 0,-4z M97,189l4,0 0,4 -4,0 0,-4z M125,189l4,0 0,4 -4,0 0,-4z M145,189l4,0 0,4 -4,0 0,-4z M165,189l4,0 0,4 -4,0 0,-4z M1,193l4,0 0,4 -4,0 0,-4z M5,193l4,0 0,4 -4,0 0,-4z M9,193l4,0 0,4 -4,0 0,-4z M13,193l4,0 0,4 -4,0 0,-4z M17,193l4,0 0,4 -4,0 0,-4z M21,193l4,0 0,4 -4,0 0,-4z M25,193l4,0 0,4 -4,0 0,-4z M37,193l4,0 0,4 -4,0 0,-4z M49,193l4,0 0,4 -4,0 0,-4z M57,193l4,0 0,4 -4,0 0,-4z M65,193l4,0 0,4 -4,0 0,-4z M77,193l4,0 0,4 -4,0 0,-4z M81,193l4,0 0,4 -4,0 0,-4z M89,193l4,0 0,4 -4,0 0,-4z M93,193l4,0 0,4 -4,0 0,-4z M101,193l4,0 0,4 -4,0 0,-4z M105,193l4,0 0,4 -4,0 0,-4z M113,193l4,0 0,4 -4,0 0,-4z M117,193l4,0 0,4 -4,0 0,-4z M125,193l4,0 0,4 -4,0 0,-4z M129,193l4,0 0,4 -4,0 0,-4z M137,193l4,0 0,4 -4,0 0,-4z M141,193l4,0 0,4 -4,0 0,-4z M145,193l4,0 0,4 -4,0 0,-4z M149,193l4,0 0,4 -4,0 0,-4z M157,193l4,0 0,4 -4,0 0,-4z M173,193l4,0 0,4 -4,0 0,-4z M189,193l4,0 0,4 -4,0 0,-4z M193,193l4,0 0,4 -4,0 0,-4z \" stroke=\"transparent\" fill=\"black\"/></svg>"
    },
    sliptrackerza: {
        name: 'Slip Tracker ZA v2.0.0',
        subtitle: 'AI Receipt Scanner, SARS Tax & Warranty Vault',
        packageId: 'com.reederdevelopments.sliptrackerza',
        playUrl: 'https://play.google.com/store/apps/details?id=com.reederdevelopments.sliptrackerza&utm_source=website&utm_medium=qr_modal&utm_campaign=sliptrackerza_web',
        accent: '#06b6d4',
        svg: "<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 198 198\"  preserveAspectRatio=\"xMinYMin meet\"><rect width=\"100%\" height=\"100%\" fill=\"white\" cx=\"0\" cy=\"0\"/><path d=\"M1,1l4,0 0,4 -4,0 0,-4z M5,1l4,0 0,4 -4,0 0,-4z M9,1l4,0 0,4 -4,0 0,-4z M13,1l4,0 0,4 -4,0 0,-4z M17,1l4,0 0,4 -4,0 0,-4z M21,1l4,0 0,4 -4,0 0,-4z M25,1l4,0 0,4 -4,0 0,-4z M33,1l4,0 0,4 -4,0 0,-4z M41,1l4,0 0,4 -4,0 0,-4z M49,1l4,0 0,4 -4,0 0,-4z M53,1l4,0 0,4 -4,0 0,-4z M57,1l4,0 0,4 -4,0 0,-4z M61,1l4,0 0,4 -4,0 0,-4z M65,1l4,0 0,4 -4,0 0,-4z M73,1l4,0 0,4 -4,0 0,-4z M77,1l4,0 0,4 -4,0 0,-4z M81,1l4,0 0,4 -4,0 0,-4z M85,1l4,0 0,4 -4,0 0,-4z M101,1l4,0 0,4 -4,0 0,-4z M105,1l4,0 0,4 -4,0 0,-4z M117,1l4,0 0,4 -4,0 0,-4z M121,1l4,0 0,4 -4,0 0,-4z M129,1l4,0 0,4 -4,0 0,-4z M133,1l4,0 0,4 -4,0 0,-4z M137,1l4,0 0,4 -4,0 0,-4z M141,1l4,0 0,4 -4,0 0,-4z M149,1l4,0 0,4 -4,0 0,-4z M161,1l4,0 0,4 -4,0 0,-4z M169,1l4,0 0,4 -4,0 0,-4z M173,1l4,0 0,4 -4,0 0,-4z M177,1l4,0 0,4 -4,0 0,-4z M181,1l4,0 0,4 -4,0 0,-4z M185,1l4,0 0,4 -4,0 0,-4z M189,1l4,0 0,4 -4,0 0,-4z M193,1l4,0 0,4 -4,0 0,-4z M1,5l4,0 0,4 -4,0 0,-4z M25,5l4,0 0,4 -4,0 0,-4z M33,5l4,0 0,4 -4,0 0,-4z M37,5l4,0 0,4 -4,0 0,-4z M45,5l4,0 0,4 -4,0 0,-4z M49,5l4,0 0,4 -4,0 0,-4z M65,5l4,0 0,4 -4,0 0,-4z M85,5l4,0 0,4 -4,0 0,-4z M89,5l4,0 0,4 -4,0 0,-4z M93,5l4,0 0,4 -4,0 0,-4z M97,5l4,0 0,4 -4,0 0,-4z M105,5l4,0 0,4 -4,0 0,-4z M109,5l4,0 0,4 -4,0 0,-4z M113,5l4,0 0,4 -4,0 0,-4z M145,5l4,0 0,4 -4,0 0,-4z M149,5l4,0 0,4 -4,0 0,-4z M153,5l4,0 0,4 -4,0 0,-4z M157,5l4,0 0,4 -4,0 0,-4z M161,5l4,0 0,4 -4,0 0,-4z M169,5l4,0 0,4 -4,0 0,-4z M193,5l4,0 0,4 -4,0 0,-4z M1,9l4,0 0,4 -4,0 0,-4z M9,9l4,0 0,4 -4,0 0,-4z M13,9l4,0 0,4 -4,0 0,-4z M17,9l4,0 0,4 -4,0 0,-4z M25,9l4,0 0,4 -4,0 0,-4z M37,9l4,0 0,4 -4,0 0,-4z M65,9l4,0 0,4 -4,0 0,-4z M69,9l4,0 0,4 -4,0 0,-4z M77,9l4,0 0,4 -4,0 0,-4z M81,9l4,0 0,4 -4,0 0,-4z M89,9l4,0 0,4 -4,0 0,-4z M97,9l4,0 0,4 -4,0 0,-4z M101,9l4,0 0,4 -4,0 0,-4z M105,9l4,0 0,4 -4,0 0,-4z M117,9l4,0 0,4 -4,0 0,-4z M125,9l4,0 0,4 -4,0 0,-4z M129,9l4,0 0,4 -4,0 0,-4z M133,9l4,0 0,4 -4,0 0,-4z M137,9l4,0 0,4 -4,0 0,-4z M141,9l4,0 0,4 -4,0 0,-4z M157,9l4,0 0,4 -4,0 0,-4z M161,9l4,0 0,4 -4,0 0,-4z M169,9l4,0 0,4 -4,0 0,-4z M177,9l4,0 0,4 -4,0 0,-4z M181,9l4,0 0,4 -4,0 0,-4z M185,9l4,0 0,4 -4,0 0,-4z M193,9l4,0 0,4 -4,0 0,-4z M1,13l4,0 0,4 -4,0 0,-4z M9,13l4,0 0,4 -4,0 0,-4z M13,13l4,0 0,4 -4,0 0,-4z M17,13l4,0 0,4 -4,0 0,-4z M25,13l4,0 0,4 -4,0 0,-4z M33,13l4,0 0,4 -4,0 0,-4z M41,13l4,0 0,4 -4,0 0,-4z M53,13l4,0 0,4 -4,0 0,-4z M61,13l4,0 0,4 -4,0 0,-4z M65,13l4,0 0,4 -4,0 0,-4z M77,13l4,0 0,4 -4,0 0,-4z M89,13l4,0 0,4 -4,0 0,-4z M97,13l4,0 0,4 -4,0 0,-4z M101,13l4,0 0,4 -4,0 0,-4z M105,13l4,0 0,4 -4,0 0,-4z M109,13l4,0 0,4 -4,0 0,-4z M121,13l4,0 0,4 -4,0 0,-4z M125,13l4,0 0,4 -4,0 0,-4z M133,13l4,0 0,4 -4,0 0,-4z M149,13l4,0 0,4 -4,0 0,-4z M157,13l4,0 0,4 -4,0 0,-4z M169,13l4,0 0,4 -4,0 0,-4z M177,13l4,0 0,4 -4,0 0,-4z M181,13l4,0 0,4 -4,0 0,-4z M185,13l4,0 0,4 -4,0 0,-4z M193,13l4,0 0,4 -4,0 0,-4z M1,17l4,0 0,4 -4,0 0,-4z M9,17l4,0 0,4 -4,0 0,-4z M13,17l4,0 0,4 -4,0 0,-4z M17,17l4,0 0,4 -4,0 0,-4z M25,17l4,0 0,4 -4,0 0,-4z M33,17l4,0 0,4 -4,0 0,-4z M41,17l4,0 0,4 -4,0 0,-4z M57,17l4,0 0,4 -4,0 0,-4z M61,17l4,0 0,4 -4,0 0,-4z M69,17l4,0 0,4 -4,0 0,-4z M73,17l4,0 0,4 -4,0 0,-4z M81,17l4,0 0,4 -4,0 0,-4z M89,17l4,0 0,4 -4,0 0,-4z M93,17l4,0 0,4 -4,0 0,-4z M97,17l4,0 0,4 -4,0 0,-4z M101,17l4,0 0,4 -4,0 0,-4z M105,17l4,0 0,4 -4,0 0,-4z M121,17l4,0 0,4 -4,0 0,-4z M133,17l4,0 0,4 -4,0 0,-4z M145,17l4,0 0,4 -4,0 0,-4z M169,17l4,0 0,4 -4,0 0,-4z M177,17l4,0 0,4 -4,0 0,-4z M181,17l4,0 0,4 -4,0 0,-4z M185,17l4,0 0,4 -4,0 0,-4z M193,17l4,0 0,4 -4,0 0,-4z M1,21l4,0 0,4 -4,0 0,-4z M25,21l4,0 0,4 -4,0 0,-4z M33,21l4,0 0,4 -4,0 0,-4z M45,21l4,0 0,4 -4,0 0,-4z M53,21l4,0 0,4 -4,0 0,-4z M61,21l4,0 0,4 -4,0 0,-4z M69,21l4,0 0,4 -4,0 0,-4z M77,21l4,0 0,4 -4,0 0,-4z M85,21l4,0 0,4 -4,0 0,-4z M89,21l4,0 0,4 -4,0 0,-4z M105,21l4,0 0,4 -4,0 0,-4z M109,21l4,0 0,4 -4,0 0,-4z M121,21l4,0 0,4 -4,0 0,-4z M125,21l4,0 0,4 -4,0 0,-4z M129,21l4,0 0,4 -4,0 0,-4z M133,21l4,0 0,4 -4,0 0,-4z M137,21l4,0 0,4 -4,0 0,-4z M141,21l4,0 0,4 -4,0 0,-4z M145,21l4,0 0,4 -4,0 0,-4z M149,21l4,0 0,4 -4,0 0,-4z M153,21l4,0 0,4 -4,0 0,-4z M169,21l4,0 0,4 -4,0 0,-4z M193,21l4,0 0,4 -4,0 0,-4z M1,25l4,0 0,4 -4,0 0,-4z M5,25l4,0 0,4 -4,0 0,-4z M9,25l4,0 0,4 -4,0 0,-4z M13,25l4,0 0,4 -4,0 0,-4z M17,25l4,0 0,4 -4,0 0,-4z M21,25l4,0 0,4 -4,0 0,-4z M25,25l4,0 0,4 -4,0 0,-4z M33,25l4,0 0,4 -4,0 0,-4z M41,25l4,0 0,4 -4,0 0,-4z M49,25l4,0 0,4 -4,0 0,-4z M57,25l4,0 0,4 -4,0 0,-4z M65,25l4,0 0,4 -4,0 0,-4z M73,25l4,0 0,4 -4,0 0,-4z M81,25l4,0 0,4 -4,0 0,-4z M89,25l4,0 0,4 -4,0 0,-4z M97,25l4,0 0,4 -4,0 0,-4z M105,25l4,0 0,4 -4,0 0,-4z M113,25l4,0 0,4 -4,0 0,-4z M121,25l4,0 0,4 -4,0 0,-4z M129,25l4,0 0,4 -4,0 0,-4z M137,25l4,0 0,4 -4,0 0,-4z M145,25l4,0 0,4 -4,0 0,-4z M153,25l4,0 0,4 -4,0 0,-4z M161,25l4,0 0,4 -4,0 0,-4z M169,25l4,0 0,4 -4,0 0,-4z M173,25l4,0 0,4 -4,0 0,-4z M177,25l4,0 0,4 -4,0 0,-4z M181,25l4,0 0,4 -4,0 0,-4z M185,25l4,0 0,4 -4,0 0,-4z M189,25l4,0 0,4 -4,0 0,-4z M193,25l4,0 0,4 -4,0 0,-4z M45,29l4,0 0,4 -4,0 0,-4z M49,29l4,0 0,4 -4,0 0,-4z M69,29l4,0 0,4 -4,0 0,-4z M73,29l4,0 0,4 -4,0 0,-4z M77,29l4,0 0,4 -4,0 0,-4z M81,29l4,0 0,4 -4,0 0,-4z M85,29l4,0 0,4 -4,0 0,-4z M89,29l4,0 0,4 -4,0 0,-4z M105,29l4,0 0,4 -4,0 0,-4z M117,29l4,0 0,4 -4,0 0,-4z M121,29l4,0 0,4 -4,0 0,-4z M125,29l4,0 0,4 -4,0 0,-4z M137,29l4,0 0,4 -4,0 0,-4z M145,29l4,0 0,4 -4,0 0,-4z M149,29l4,0 0,4 -4,0 0,-4z M153,29l4,0 0,4 -4,0 0,-4z M157,29l4,0 0,4 -4,0 0,-4z M161,29l4,0 0,4 -4,0 0,-4z M13,33l4,0 0,4 -4,0 0,-4z M25,33l4,0 0,4 -4,0 0,-4z M41,33l4,0 0,4 -4,0 0,-4z M45,33l4,0 0,4 -4,0 0,-4z M49,33l4,0 0,4 -4,0 0,-4z M53,33l4,0 0,4 -4,0 0,-4z M61,33l4,0 0,4 -4,0 0,-4z M65,33l4,0 0,4 -4,0 0,-4z M69,33l4,0 0,4 -4,0 0,-4z M81,33l4,0 0,4 -4,0 0,-4z M89,33l4,0 0,4 -4,0 0,-4z M93,33l4,0 0,4 -4,0 0,-4z M97,33l4,0 0,4 -4,0 0,-4z M101,33l4,0 0,4 -4,0 0,-4z M105,33l4,0 0,4 -4,0 0,-4z M121,33l4,0 0,4 -4,0 0,-4z M129,33l4,0 0,4 -4,0 0,-4z M133,33l4,0 0,4 -4,0 0,-4z M137,33l4,0 0,4 -4,0 0,-4z M145,33l4,0 0,4 -4,0 0,-4z M149,33l4,0 0,4 -4,0 0,-4z M153,33l4,0 0,4 -4,0 0,-4z M173,33l4,0 0,4 -4,0 0,-4z M177,33l4,0 0,4 -4,0 0,-4z M181,33l4,0 0,4 -4,0 0,-4z M189,33l4,0 0,4 -4,0 0,-4z M193,33l4,0 0,4 -4,0 0,-4z M5,37l4,0 0,4 -4,0 0,-4z M41,37l4,0 0,4 -4,0 0,-4z M49,37l4,0 0,4 -4,0 0,-4z M53,37l4,0 0,4 -4,0 0,-4z M57,37l4,0 0,4 -4,0 0,-4z M65,37l4,0 0,4 -4,0 0,-4z M69,37l4,0 0,4 -4,0 0,-4z M89,37l4,0 0,4 -4,0 0,-4z M93,37l4,0 0,4 -4,0 0,-4z M105,37l4,0 0,4 -4,0 0,-4z M109,37l4,0 0,4 -4,0 0,-4z M113,37l4,0 0,4 -4,0 0,-4z M141,37l4,0 0,4 -4,0 0,-4z M145,37l4,0 0,4 -4,0 0,-4z M165,37l4,0 0,4 -4,0 0,-4z M173,37l4,0 0,4 -4,0 0,-4z M181,37l4,0 0,4 -4,0 0,-4z M193,37l4,0 0,4 -4,0 0,-4z M1,41l4,0 0,4 -4,0 0,-4z M21,41l4,0 0,4 -4,0 0,-4z M25,41l4,0 0,4 -4,0 0,-4z M29,41l4,0 0,4 -4,0 0,-4z M33,41l4,0 0,4 -4,0 0,-4z M41,41l4,0 0,4 -4,0 0,-4z M45,41l4,0 0,4 -4,0 0,-4z M61,41l4,0 0,4 -4,0 0,-4z M65,41l4,0 0,4 -4,0 0,-4z M89,41l4,0 0,4 -4,0 0,-4z M97,41l4,0 0,4 -4,0 0,-4z M101,41l4,0 0,4 -4,0 0,-4z M105,41l4,0 0,4 -4,0 0,-4z M109,41l4,0 0,4 -4,0 0,-4z M121,41l4,0 0,4 -4,0 0,-4z M125,41l4,0 0,4 -4,0 0,-4z M129,41l4,0 0,4 -4,0 0,-4z M137,41l4,0 0,4 -4,0 0,-4z M145,41l4,0 0,4 -4,0 0,-4z M149,41l4,0 0,4 -4,0 0,-4z M161,41l4,0 0,4 -4,0 0,-4z M165,41l4,0 0,4 -4,0 0,-4z M177,41l4,0 0,4 -4,0 0,-4z M185,41l4,0 0,4 -4,0 0,-4z M193,41l4,0 0,4 -4,0 0,-4z M1,45l4,0 0,4 -4,0 0,-4z M5,45l4,0 0,4 -4,0 0,-4z M13,45l4,0 0,4 -4,0 0,-4z M29,45l4,0 0,4 -4,0 0,-4z M33,45l4,0 0,4 -4,0 0,-4z M41,45l4,0 0,4 -4,0 0,-4z M45,45l4,0 0,4 -4,0 0,-4z M49,45l4,0 0,4 -4,0 0,-4z M57,45l4,0 0,4 -4,0 0,-4z M61,45l4,0 0,4 -4,0 0,-4z M69,45l4,0 0,4 -4,0 0,-4z M73,45l4,0 0,4 -4,0 0,-4z M77,45l4,0 0,4 -4,0 0,-4z M81,45l4,0 0,4 -4,0 0,-4z M85,45l4,0 0,4 -4,0 0,-4z M97,45l4,0 0,4 -4,0 0,-4z M101,45l4,0 0,4 -4,0 0,-4z M117,45l4,0 0,4 -4,0 0,-4z M137,45l4,0 0,4 -4,0 0,-4z M145,45l4,0 0,4 -4,0 0,-4z M161,45l4,0 0,4 -4,0 0,-4z M165,45l4,0 0,4 -4,0 0,-4z M189,45l4,0 0,4 -4,0 0,-4z M193,45l4,0 0,4 -4,0 0,-4z M5,49l4,0 0,4 -4,0 0,-4z M9,49l4,0 0,4 -4,0 0,-4z M13,49l4,0 0,4 -4,0 0,-4z M25,49l4,0 0,4 -4,0 0,-4z M29,49l4,0 0,4 -4,0 0,-4z M33,49l4,0 0,4 -4,0 0,-4z M53,49l4,0 0,4 -4,0 0,-4z M57,49l4,0 0,4 -4,0 0,-4z M65,49l4,0 0,4 -4,0 0,-4z M73,49l4,0 0,4 -4,0 0,-4z M77,49l4,0 0,4 -4,0 0,-4z M93,49l4,0 0,4 -4,0 0,-4z M101,49l4,0 0,4 -4,0 0,-4z M105,49l4,0 0,4 -4,0 0,-4z M113,49l4,0 0,4 -4,0 0,-4z M125,49l4,0 0,4 -4,0 0,-4z M129,49l4,0 0,4 -4,0 0,-4z M141,49l4,0 0,4 -4,0 0,-4z M145,49l4,0 0,4 -4,0 0,-4z M149,49l4,0 0,4 -4,0 0,-4z M173,49l4,0 0,4 -4,0 0,-4z M177,49l4,0 0,4 -4,0 0,-4z M193,49l4,0 0,4 -4,0 0,-4z M5,53l4,0 0,4 -4,0 0,-4z M9,53l4,0 0,4 -4,0 0,-4z M17,53l4,0 0,4 -4,0 0,-4z M21,53l4,0 0,4 -4,0 0,-4z M41,53l4,0 0,4 -4,0 0,-4z M45,53l4,0 0,4 -4,0 0,-4z M49,53l4,0 0,4 -4,0 0,-4z M53,53l4,0 0,4 -4,0 0,-4z M61,53l4,0 0,4 -4,0 0,-4z M69,53l4,0 0,4 -4,0 0,-4z M73,53l4,0 0,4 -4,0 0,-4z M89,53l4,0 0,4 -4,0 0,-4z M97,53l4,0 0,4 -4,0 0,-4z M109,53l4,0 0,4 -4,0 0,-4z M121,53l4,0 0,4 -4,0 0,-4z M137,53l4,0 0,4 -4,0 0,-4z M149,53l4,0 0,4 -4,0 0,-4z M157,53l4,0 0,4 -4,0 0,-4z M161,53l4,0 0,4 -4,0 0,-4z M173,53l4,0 0,4 -4,0 0,-4z M189,53l4,0 0,4 -4,0 0,-4z M193,53l4,0 0,4 -4,0 0,-4z M5,57l4,0 0,4 -4,0 0,-4z M9,57l4,0 0,4 -4,0 0,-4z M21,57l4,0 0,4 -4,0 0,-4z M25,57l4,0 0,4 -4,0 0,-4z M41,57l4,0 0,4 -4,0 0,-4z M53,57l4,0 0,4 -4,0 0,-4z M57,57l4,0 0,4 -4,0 0,-4z M73,57l4,0 0,4 -4,0 0,-4z M89,57l4,0 0,4 -4,0 0,-4z M97,57l4,0 0,4 -4,0 0,-4z M117,57l4,0 0,4 -4,0 0,-4z M121,57l4,0 0,4 -4,0 0,-4z M129,57l4,0 0,4 -4,0 0,-4z M133,57l4,0 0,4 -4,0 0,-4z M145,57l4,0 0,4 -4,0 0,-4z M149,57l4,0 0,4 -4,0 0,-4z M153,57l4,0 0,4 -4,0 0,-4z M165,57l4,0 0,4 -4,0 0,-4z M185,57l4,0 0,4 -4,0 0,-4z M193,57l4,0 0,4 -4,0 0,-4z M5,61l4,0 0,4 -4,0 0,-4z M13,61l4,0 0,4 -4,0 0,-4z M33,61l4,0 0,4 -4,0 0,-4z M37,61l4,0 0,4 -4,0 0,-4z M41,61l4,0 0,4 -4,0 0,-4z M49,61l4,0 0,4 -4,0 0,-4z M61,61l4,0 0,4 -4,0 0,-4z M73,61l4,0 0,4 -4,0 0,-4z M85,61l4,0 0,4 -4,0 0,-4z M101,61l4,0 0,4 -4,0 0,-4z M105,61l4,0 0,4 -4,0 0,-4z M121,61l4,0 0,4 -4,0 0,-4z M125,61l4,0 0,4 -4,0 0,-4z M129,61l4,0 0,4 -4,0 0,-4z M133,61l4,0 0,4 -4,0 0,-4z M137,61l4,0 0,4 -4,0 0,-4z M141,61l4,0 0,4 -4,0 0,-4z M145,61l4,0 0,4 -4,0 0,-4z M149,61l4,0 0,4 -4,0 0,-4z M157,61l4,0 0,4 -4,0 0,-4z M161,61l4,0 0,4 -4,0 0,-4z M173,61l4,0 0,4 -4,0 0,-4z M177,61l4,0 0,4 -4,0 0,-4z M189,61l4,0 0,4 -4,0 0,-4z M193,61l4,0 0,4 -4,0 0,-4z M1,65l4,0 0,4 -4,0 0,-4z M5,65l4,0 0,4 -4,0 0,-4z M9,65l4,0 0,4 -4,0 0,-4z M25,65l4,0 0,4 -4,0 0,-4z M29,65l4,0 0,4 -4,0 0,-4z M41,65l4,0 0,4 -4,0 0,-4z M53,65l4,0 0,4 -4,0 0,-4z M57,65l4,0 0,4 -4,0 0,-4z M69,65l4,0 0,4 -4,0 0,-4z M85,65l4,0 0,4 -4,0 0,-4z M89,65l4,0 0,4 -4,0 0,-4z M105,65l4,0 0,4 -4,0 0,-4z M113,65l4,0 0,4 -4,0 0,-4z M121,65l4,0 0,4 -4,0 0,-4z M129,65l4,0 0,4 -4,0 0,-4z M137,65l4,0 0,4 -4,0 0,-4z M141,65l4,0 0,4 -4,0 0,-4z M145,65l4,0 0,4 -4,0 0,-4z M161,65l4,0 0,4 -4,0 0,-4z M169,65l4,0 0,4 -4,0 0,-4z M177,65l4,0 0,4 -4,0 0,-4z M185,65l4,0 0,4 -4,0 0,-4z M193,65l4,0 0,4 -4,0 0,-4z M1,69l4,0 0,4 -4,0 0,-4z M5,69l4,0 0,4 -4,0 0,-4z M21,69l4,0 0,4 -4,0 0,-4z M37,69l4,0 0,4 -4,0 0,-4z M45,69l4,0 0,4 -4,0 0,-4z M53,69l4,0 0,4 -4,0 0,-4z M61,69l4,0 0,4 -4,0 0,-4z M65,69l4,0 0,4 -4,0 0,-4z M93,69l4,0 0,4 -4,0 0,-4z M97,69l4,0 0,4 -4,0 0,-4z M101,69l4,0 0,4 -4,0 0,-4z M105,69l4,0 0,4 -4,0 0,-4z M113,69l4,0 0,4 -4,0 0,-4z M145,69l4,0 0,4 -4,0 0,-4z M153,69l4,0 0,4 -4,0 0,-4z M165,69l4,0 0,4 -4,0 0,-4z M181,69l4,0 0,4 -4,0 0,-4z M185,69l4,0 0,4 -4,0 0,-4z M193,69l4,0 0,4 -4,0 0,-4z M5,73l4,0 0,4 -4,0 0,-4z M13,73l4,0 0,4 -4,0 0,-4z M17,73l4,0 0,4 -4,0 0,-4z M25,73l4,0 0,4 -4,0 0,-4z M29,73l4,0 0,4 -4,0 0,-4z M33,73l4,0 0,4 -4,0 0,-4z M49,73l4,0 0,4 -4,0 0,-4z M53,73l4,0 0,4 -4,0 0,-4z M65,73l4,0 0,4 -4,0 0,-4z M73,73l4,0 0,4 -4,0 0,-4z M77,73l4,0 0,4 -4,0 0,-4z M81,73l4,0 0,4 -4,0 0,-4z M85,73l4,0 0,4 -4,0 0,-4z M89,73l4,0 0,4 -4,0 0,-4z M93,73l4,0 0,4 -4,0 0,-4z M97,73l4,0 0,4 -4,0 0,-4z M101,73l4,0 0,4 -4,0 0,-4z M109,73l4,0 0,4 -4,0 0,-4z M117,73l4,0 0,4 -4,0 0,-4z M121,73l4,0 0,4 -4,0 0,-4z M125,73l4,0 0,4 -4,0 0,-4z M145,73l4,0 0,4 -4,0 0,-4z M157,73l4,0 0,4 -4,0 0,-4z M161,73l4,0 0,4 -4,0 0,-4z M165,73l4,0 0,4 -4,0 0,-4z M173,73l4,0 0,4 -4,0 0,-4z M177,73l4,0 0,4 -4,0 0,-4z M185,73l4,0 0,4 -4,0 0,-4z M189,73l4,0 0,4 -4,0 0,-4z M193,73l4,0 0,4 -4,0 0,-4z M5,77l4,0 0,4 -4,0 0,-4z M9,77l4,0 0,4 -4,0 0,-4z M13,77l4,0 0,4 -4,0 0,-4z M17,77l4,0 0,4 -4,0 0,-4z M21,77l4,0 0,4 -4,0 0,-4z M29,77l4,0 0,4 -4,0 0,-4z M33,77l4,0 0,4 -4,0 0,-4z M41,77l4,0 0,4 -4,0 0,-4z M45,77l4,0 0,4 -4,0 0,-4z M49,77l4,0 0,4 -4,0 0,-4z M53,77l4,0 0,4 -4,0 0,-4z M57,77l4,0 0,4 -4,0 0,-4z M61,77l4,0 0,4 -4,0 0,-4z M65,77l4,0 0,4 -4,0 0,-4z M69,77l4,0 0,4 -4,0 0,-4z M81,77l4,0 0,4 -4,0 0,-4z M85,77l4,0 0,4 -4,0 0,-4z M109,77l4,0 0,4 -4,0 0,-4z M117,77l4,0 0,4 -4,0 0,-4z M125,77l4,0 0,4 -4,0 0,-4z M133,77l4,0 0,4 -4,0 0,-4z M137,77l4,0 0,4 -4,0 0,-4z M145,77l4,0 0,4 -4,0 0,-4z M149,77l4,0 0,4 -4,0 0,-4z M153,77l4,0 0,4 -4,0 0,-4z M157,77l4,0 0,4 -4,0 0,-4z M161,77l4,0 0,4 -4,0 0,-4z M165,77l4,0 0,4 -4,0 0,-4z M173,77l4,0 0,4 -4,0 0,-4z M177,77l4,0 0,4 -4,0 0,-4z M185,77l4,0 0,4 -4,0 0,-4z M193,77l4,0 0,4 -4,0 0,-4z M1,81l4,0 0,4 -4,0 0,-4z M9,81l4,0 0,4 -4,0 0,-4z M13,81l4,0 0,4 -4,0 0,-4z M25,81l4,0 0,4 -4,0 0,-4z M29,81l4,0 0,4 -4,0 0,-4z M37,81l4,0 0,4 -4,0 0,-4z M41,81l4,0 0,4 -4,0 0,-4z M49,81l4,0 0,4 -4,0 0,-4z M57,81l4,0 0,4 -4,0 0,-4z M65,81l4,0 0,4 -4,0 0,-4z M69,81l4,0 0,4 -4,0 0,-4z M73,81l4,0 0,4 -4,0 0,-4z M77,81l4,0 0,4 -4,0 0,-4z M89,81l4,0 0,4 -4,0 0,-4z M93,81l4,0 0,4 -4,0 0,-4z M97,81l4,0 0,4 -4,0 0,-4z M109,81l4,0 0,4 -4,0 0,-4z M113,81l4,0 0,4 -4,0 0,-4z M133,81l4,0 0,4 -4,0 0,-4z M137,81l4,0 0,4 -4,0 0,-4z M145,81l4,0 0,4 -4,0 0,-4z M149,81l4,0 0,4 -4,0 0,-4z M153,81l4,0 0,4 -4,0 0,-4z M165,81l4,0 0,4 -4,0 0,-4z M169,81l4,0 0,4 -4,0 0,-4z M173,81l4,0 0,4 -4,0 0,-4z M181,81l4,0 0,4 -4,0 0,-4z M193,81l4,0 0,4 -4,0 0,-4z M9,85l4,0 0,4 -4,0 0,-4z M13,85l4,0 0,4 -4,0 0,-4z M37,85l4,0 0,4 -4,0 0,-4z M49,85l4,0 0,4 -4,0 0,-4z M61,85l4,0 0,4 -4,0 0,-4z M73,85l4,0 0,4 -4,0 0,-4z M81,85l4,0 0,4 -4,0 0,-4z M97,85l4,0 0,4 -4,0 0,-4z M101,85l4,0 0,4 -4,0 0,-4z M109,85l4,0 0,4 -4,0 0,-4z M113,85l4,0 0,4 -4,0 0,-4z M121,85l4,0 0,4 -4,0 0,-4z M129,85l4,0 0,4 -4,0 0,-4z M149,85l4,0 0,4 -4,0 0,-4z M173,85l4,0 0,4 -4,0 0,-4z M185,85l4,0 0,4 -4,0 0,-4z M189,85l4,0 0,4 -4,0 0,-4z M193,85l4,0 0,4 -4,0 0,-4z M1,89l4,0 0,4 -4,0 0,-4z M5,89l4,0 0,4 -4,0 0,-4z M9,89l4,0 0,4 -4,0 0,-4z M13,89l4,0 0,4 -4,0 0,-4z M17,89l4,0 0,4 -4,0 0,-4z M21,89l4,0 0,4 -4,0 0,-4z M25,89l4,0 0,4 -4,0 0,-4z M29,89l4,0 0,4 -4,0 0,-4z M33,89l4,0 0,4 -4,0 0,-4z M37,89l4,0 0,4 -4,0 0,-4z M41,89l4,0 0,4 -4,0 0,-4z M45,89l4,0 0,4 -4,0 0,-4z M53,89l4,0 0,4 -4,0 0,-4z M69,89l4,0 0,4 -4,0 0,-4z M73,89l4,0 0,4 -4,0 0,-4z M77,89l4,0 0,4 -4,0 0,-4z M81,89l4,0 0,4 -4,0 0,-4z M85,89l4,0 0,4 -4,0 0,-4z M89,89l4,0 0,4 -4,0 0,-4z M93,89l4,0 0,4 -4,0 0,-4z M97,89l4,0 0,4 -4,0 0,-4z M101,89l4,0 0,4 -4,0 0,-4z M105,89l4,0 0,4 -4,0 0,-4z M113,89l4,0 0,4 -4,0 0,-4z M121,89l4,0 0,4 -4,0 0,-4z M125,89l4,0 0,4 -4,0 0,-4z M133,89l4,0 0,4 -4,0 0,-4z M137,89l4,0 0,4 -4,0 0,-4z M141,89l4,0 0,4 -4,0 0,-4z M145,89l4,0 0,4 -4,0 0,-4z M149,89l4,0 0,4 -4,0 0,-4z M161,89l4,0 0,4 -4,0 0,-4z M165,89l4,0 0,4 -4,0 0,-4z M169,89l4,0 0,4 -4,0 0,-4z M173,89l4,0 0,4 -4,0 0,-4z M177,89l4,0 0,4 -4,0 0,-4z M181,89l4,0 0,4 -4,0 0,-4z M185,89l4,0 0,4 -4,0 0,-4z M189,89l4,0 0,4 -4,0 0,-4z M193,89l4,0 0,4 -4,0 0,-4z M5,93l4,0 0,4 -4,0 0,-4z M9,93l4,0 0,4 -4,0 0,-4z M17,93l4,0 0,4 -4,0 0,-4z M33,93l4,0 0,4 -4,0 0,-4z M41,93l4,0 0,4 -4,0 0,-4z M45,93l4,0 0,4 -4,0 0,-4z M53,93l4,0 0,4 -4,0 0,-4z M57,93l4,0 0,4 -4,0 0,-4z M61,93l4,0 0,4 -4,0 0,-4z M65,93l4,0 0,4 -4,0 0,-4z M81,93l4,0 0,4 -4,0 0,-4z M89,93l4,0 0,4 -4,0 0,-4z M105,93l4,0 0,4 -4,0 0,-4z M113,93l4,0 0,4 -4,0 0,-4z M117,93l4,0 0,4 -4,0 0,-4z M129,93l4,0 0,4 -4,0 0,-4z M133,93l4,0 0,4 -4,0 0,-4z M145,93l4,0 0,4 -4,0 0,-4z M149,93l4,0 0,4 -4,0 0,-4z M153,93l4,0 0,4 -4,0 0,-4z M157,93l4,0 0,4 -4,0 0,-4z M161,93l4,0 0,4 -4,0 0,-4z M177,93l4,0 0,4 -4,0 0,-4z M193,93l4,0 0,4 -4,0 0,-4z M1,97l4,0 0,4 -4,0 0,-4z M5,97l4,0 0,4 -4,0 0,-4z M9,97l4,0 0,4 -4,0 0,-4z M13,97l4,0 0,4 -4,0 0,-4z M17,97l4,0 0,4 -4,0 0,-4z M25,97l4,0 0,4 -4,0 0,-4z M33,97l4,0 0,4 -4,0 0,-4z M37,97l4,0 0,4 -4,0 0,-4z M45,97l4,0 0,4 -4,0 0,-4z M53,97l4,0 0,4 -4,0 0,-4z M57,97l4,0 0,4 -4,0 0,-4z M61,97l4,0 0,4 -4,0 0,-4z M77,97l4,0 0,4 -4,0 0,-4z M85,97l4,0 0,4 -4,0 0,-4z M89,97l4,0 0,4 -4,0 0,-4z M97,97l4,0 0,4 -4,0 0,-4z M105,97l4,0 0,4 -4,0 0,-4z M117,97l4,0 0,4 -4,0 0,-4z M121,97l4,0 0,4 -4,0 0,-4z M129,97l4,0 0,4 -4,0 0,-4z M133,97l4,0 0,4 -4,0 0,-4z M145,97l4,0 0,4 -4,0 0,-4z M149,97l4,0 0,4 -4,0 0,-4z M157,97l4,0 0,4 -4,0 0,-4z M161,97l4,0 0,4 -4,0 0,-4z M169,97l4,0 0,4 -4,0 0,-4z M177,97l4,0 0,4 -4,0 0,-4z M193,97l4,0 0,4 -4,0 0,-4z M5,101l4,0 0,4 -4,0 0,-4z M9,101l4,0 0,4 -4,0 0,-4z M17,101l4,0 0,4 -4,0 0,-4z M33,101l4,0 0,4 -4,0 0,-4z M37,101l4,0 0,4 -4,0 0,-4z M53,101l4,0 0,4 -4,0 0,-4z M57,101l4,0 0,4 -4,0 0,-4z M61,101l4,0 0,4 -4,0 0,-4z M77,101l4,0 0,4 -4,0 0,-4z M85,101l4,0 0,4 -4,0 0,-4z M89,101l4,0 0,4 -4,0 0,-4z M105,101l4,0 0,4 -4,0 0,-4z M109,101l4,0 0,4 -4,0 0,-4z M113,101l4,0 0,4 -4,0 0,-4z M125,101l4,0 0,4 -4,0 0,-4z M137,101l4,0 0,4 -4,0 0,-4z M149,101l4,0 0,4 -4,0 0,-4z M161,101l4,0 0,4 -4,0 0,-4z M177,101l4,0 0,4 -4,0 0,-4z M185,101l4,0 0,4 -4,0 0,-4z M189,101l4,0 0,4 -4,0 0,-4z M193,101l4,0 0,4 -4,0 0,-4z M5,105l4,0 0,4 -4,0 0,-4z M17,105l4,0 0,4 -4,0 0,-4z M21,105l4,0 0,4 -4,0 0,-4z M25,105l4,0 0,4 -4,0 0,-4z M29,105l4,0 0,4 -4,0 0,-4z M33,105l4,0 0,4 -4,0 0,-4z M41,105l4,0 0,4 -4,0 0,-4z M45,105l4,0 0,4 -4,0 0,-4z M49,105l4,0 0,4 -4,0 0,-4z M53,105l4,0 0,4 -4,0 0,-4z M69,105l4,0 0,4 -4,0 0,-4z M77,105l4,0 0,4 -4,0 0,-4z M81,105l4,0 0,4 -4,0 0,-4z M85,105l4,0 0,4 -4,0 0,-4z M89,105l4,0 0,4 -4,0 0,-4z M93,105l4,0 0,4 -4,0 0,-4z M97,105l4,0 0,4 -4,0 0,-4z M101,105l4,0 0,4 -4,0 0,-4z M105,105l4,0 0,4 -4,0 0,-4z M109,105l4,0 0,4 -4,0 0,-4z M113,105l4,0 0,4 -4,0 0,-4z M133,105l4,0 0,4 -4,0 0,-4z M153,105l4,0 0,4 -4,0 0,-4z M161,105l4,0 0,4 -4,0 0,-4z M165,105l4,0 0,4 -4,0 0,-4z M169,105l4,0 0,4 -4,0 0,-4z M173,105l4,0 0,4 -4,0 0,-4z M177,105l4,0 0,4 -4,0 0,-4z M181,105l4,0 0,4 -4,0 0,-4z M185,105l4,0 0,4 -4,0 0,-4z M193,105l4,0 0,4 -4,0 0,-4z M17,109l4,0 0,4 -4,0 0,-4z M37,109l4,0 0,4 -4,0 0,-4z M49,109l4,0 0,4 -4,0 0,-4z M53,109l4,0 0,4 -4,0 0,-4z M73,109l4,0 0,4 -4,0 0,-4z M77,109l4,0 0,4 -4,0 0,-4z M97,109l4,0 0,4 -4,0 0,-4z M101,109l4,0 0,4 -4,0 0,-4z M105,109l4,0 0,4 -4,0 0,-4z M109,109l4,0 0,4 -4,0 0,-4z M113,109l4,0 0,4 -4,0 0,-4z M117,109l4,0 0,4 -4,0 0,-4z M121,109l4,0 0,4 -4,0 0,-4z M129,109l4,0 0,4 -4,0 0,-4z M133,109l4,0 0,4 -4,0 0,-4z M141,109l4,0 0,4 -4,0 0,-4z M145,109l4,0 0,4 -4,0 0,-4z M153,109l4,0 0,4 -4,0 0,-4z M161,109l4,0 0,4 -4,0 0,-4z M169,109l4,0 0,4 -4,0 0,-4z M181,109l4,0 0,4 -4,0 0,-4z M193,109l4,0 0,4 -4,0 0,-4z M13,113l4,0 0,4 -4,0 0,-4z M21,113l4,0 0,4 -4,0 0,-4z M25,113l4,0 0,4 -4,0 0,-4z M29,113l4,0 0,4 -4,0 0,-4z M41,113l4,0 0,4 -4,0 0,-4z M53,113l4,0 0,4 -4,0 0,-4z M57,113l4,0 0,4 -4,0 0,-4z M69,113l4,0 0,4 -4,0 0,-4z M77,113l4,0 0,4 -4,0 0,-4z M85,113l4,0 0,4 -4,0 0,-4z M101,113l4,0 0,4 -4,0 0,-4z M113,113l4,0 0,4 -4,0 0,-4z M117,113l4,0 0,4 -4,0 0,-4z M129,113l4,0 0,4 -4,0 0,-4z M133,113l4,0 0,4 -4,0 0,-4z M141,113l4,0 0,4 -4,0 0,-4z M145,113l4,0 0,4 -4,0 0,-4z M161,113l4,0 0,4 -4,0 0,-4z M165,113l4,0 0,4 -4,0 0,-4z M185,113l4,0 0,4 -4,0 0,-4z M193,113l4,0 0,4 -4,0 0,-4z M1,117l4,0 0,4 -4,0 0,-4z M5,117l4,0 0,4 -4,0 0,-4z M9,117l4,0 0,4 -4,0 0,-4z M21,117l4,0 0,4 -4,0 0,-4z M37,117l4,0 0,4 -4,0 0,-4z M45,117l4,0 0,4 -4,0 0,-4z M53,117l4,0 0,4 -4,0 0,-4z M81,117l4,0 0,4 -4,0 0,-4z M85,117l4,0 0,4 -4,0 0,-4z M105,117l4,0 0,4 -4,0 0,-4z M113,117l4,0 0,4 -4,0 0,-4z M117,117l4,0 0,4 -4,0 0,-4z M121,117l4,0 0,4 -4,0 0,-4z M125,117l4,0 0,4 -4,0 0,-4z M153,117l4,0 0,4 -4,0 0,-4z M177,117l4,0 0,4 -4,0 0,-4z M185,117l4,0 0,4 -4,0 0,-4z M189,117l4,0 0,4 -4,0 0,-4z M193,117l4,0 0,4 -4,0 0,-4z M21,121l4,0 0,4 -4,0 0,-4z M25,121l4,0 0,4 -4,0 0,-4z M33,121l4,0 0,4 -4,0 0,-4z M41,121l4,0 0,4 -4,0 0,-4z M45,121l4,0 0,4 -4,0 0,-4z M49,121l4,0 0,4 -4,0 0,-4z M53,121l4,0 0,4 -4,0 0,-4z M61,121l4,0 0,4 -4,0 0,-4z M65,121l4,0 0,4 -4,0 0,-4z M73,121l4,0 0,4 -4,0 0,-4z M113,121l4,0 0,4 -4,0 0,-4z M121,121l4,0 0,4 -4,0 0,-4z M125,121l4,0 0,4 -4,0 0,-4z M145,121l4,0 0,4 -4,0 0,-4z M165,121l4,0 0,4 -4,0 0,-4z M169,121l4,0 0,4 -4,0 0,-4z M177,121l4,0 0,4 -4,0 0,-4z M181,121l4,0 0,4 -4,0 0,-4z M189,121l4,0 0,4 -4,0 0,-4z M193,121l4,0 0,4 -4,0 0,-4z M5,125l4,0 0,4 -4,0 0,-4z M9,125l4,0 0,4 -4,0 0,-4z M17,125l4,0 0,4 -4,0 0,-4z M21,125l4,0 0,4 -4,0 0,-4z M33,125l4,0 0,4 -4,0 0,-4z M49,125l4,0 0,4 -4,0 0,-4z M53,125l4,0 0,4 -4,0 0,-4z M65,125l4,0 0,4 -4,0 0,-4z M69,125l4,0 0,4 -4,0 0,-4z M73,125l4,0 0,4 -4,0 0,-4z M77,125l4,0 0,4 -4,0 0,-4z M81,125l4,0 0,4 -4,0 0,-4z M85,125l4,0 0,4 -4,0 0,-4z M89,125l4,0 0,4 -4,0 0,-4z M93,125l4,0 0,4 -4,0 0,-4z M97,125l4,0 0,4 -4,0 0,-4z M101,125l4,0 0,4 -4,0 0,-4z M113,125l4,0 0,4 -4,0 0,-4z M137,125l4,0 0,4 -4,0 0,-4z M145,125l4,0 0,4 -4,0 0,-4z M149,125l4,0 0,4 -4,0 0,-4z M153,125l4,0 0,4 -4,0 0,-4z M165,125l4,0 0,4 -4,0 0,-4z M169,125l4,0 0,4 -4,0 0,-4z M185,125l4,0 0,4 -4,0 0,-4z M1,129l4,0 0,4 -4,0 0,-4z M9,129l4,0 0,4 -4,0 0,-4z M17,129l4,0 0,4 -4,0 0,-4z M21,129l4,0 0,4 -4,0 0,-4z M25,129l4,0 0,4 -4,0 0,-4z M33,129l4,0 0,4 -4,0 0,-4z M37,129l4,0 0,4 -4,0 0,-4z M41,129l4,0 0,4 -4,0 0,-4z M49,129l4,0 0,4 -4,0 0,-4z M53,129l4,0 0,4 -4,0 0,-4z M57,129l4,0 0,4 -4,0 0,-4z M61,129l4,0 0,4 -4,0 0,-4z M69,129l4,0 0,4 -4,0 0,-4z M73,129l4,0 0,4 -4,0 0,-4z M77,129l4,0 0,4 -4,0 0,-4z M81,129l4,0 0,4 -4,0 0,-4z M85,129l4,0 0,4 -4,0 0,-4z M93,129l4,0 0,4 -4,0 0,-4z M97,129l4,0 0,4 -4,0 0,-4z M113,129l4,0 0,4 -4,0 0,-4z M121,129l4,0 0,4 -4,0 0,-4z M125,129l4,0 0,4 -4,0 0,-4z M129,129l4,0 0,4 -4,0 0,-4z M133,129l4,0 0,4 -4,0 0,-4z M137,129l4,0 0,4 -4,0 0,-4z M145,129l4,0 0,4 -4,0 0,-4z M149,129l4,0 0,4 -4,0 0,-4z M161,129l4,0 0,4 -4,0 0,-4z M165,129l4,0 0,4 -4,0 0,-4z M169,129l4,0 0,4 -4,0 0,-4z M173,129l4,0 0,4 -4,0 0,-4z M177,129l4,0 0,4 -4,0 0,-4z M193,129l4,0 0,4 -4,0 0,-4z M21,133l4,0 0,4 -4,0 0,-4z M37,133l4,0 0,4 -4,0 0,-4z M45,133l4,0 0,4 -4,0 0,-4z M53,133l4,0 0,4 -4,0 0,-4z M65,133l4,0 0,4 -4,0 0,-4z M97,133l4,0 0,4 -4,0 0,-4z M105,133l4,0 0,4 -4,0 0,-4z M109,133l4,0 0,4 -4,0 0,-4z M117,133l4,0 0,4 -4,0 0,-4z M121,133l4,0 0,4 -4,0 0,-4z M125,133l4,0 0,4 -4,0 0,-4z M129,133l4,0 0,4 -4,0 0,-4z M149,133l4,0 0,4 -4,0 0,-4z M157,133l4,0 0,4 -4,0 0,-4z M165,133l4,0 0,4 -4,0 0,-4z M193,133l4,0 0,4 -4,0 0,-4z M1,137l4,0 0,4 -4,0 0,-4z M5,137l4,0 0,4 -4,0 0,-4z M13,137l4,0 0,4 -4,0 0,-4z M17,137l4,0 0,4 -4,0 0,-4z M25,137l4,0 0,4 -4,0 0,-4z M29,137l4,0 0,4 -4,0 0,-4z M33,137l4,0 0,4 -4,0 0,-4z M41,137l4,0 0,4 -4,0 0,-4z M61,137l4,0 0,4 -4,0 0,-4z M69,137l4,0 0,4 -4,0 0,-4z M81,137l4,0 0,4 -4,0 0,-4z M93,137l4,0 0,4 -4,0 0,-4z M101,137l4,0 0,4 -4,0 0,-4z M117,137l4,0 0,4 -4,0 0,-4z M137,137l4,0 0,4 -4,0 0,-4z M141,137l4,0 0,4 -4,0 0,-4z M145,137l4,0 0,4 -4,0 0,-4z M149,137l4,0 0,4 -4,0 0,-4z M165,137l4,0 0,4 -4,0 0,-4z M169,137l4,0 0,4 -4,0 0,-4z M177,137l4,0 0,4 -4,0 0,-4z M189,137l4,0 0,4 -4,0 0,-4z M193,137l4,0 0,4 -4,0 0,-4z M1,141l4,0 0,4 -4,0 0,-4z M5,141l4,0 0,4 -4,0 0,-4z M9,141l4,0 0,4 -4,0 0,-4z M17,141l4,0 0,4 -4,0 0,-4z M21,141l4,0 0,4 -4,0 0,-4z M37,141l4,0 0,4 -4,0 0,-4z M41,141l4,0 0,4 -4,0 0,-4z M69,141l4,0 0,4 -4,0 0,-4z M73,141l4,0 0,4 -4,0 0,-4z M85,141l4,0 0,4 -4,0 0,-4z M89,141l4,0 0,4 -4,0 0,-4z M93,141l4,0 0,4 -4,0 0,-4z M105,141l4,0 0,4 -4,0 0,-4z M125,141l4,0 0,4 -4,0 0,-4z M145,141l4,0 0,4 -4,0 0,-4z M149,141l4,0 0,4 -4,0 0,-4z M153,141l4,0 0,4 -4,0 0,-4z M165,141l4,0 0,4 -4,0 0,-4z M169,141l4,0 0,4 -4,0 0,-4z M177,141l4,0 0,4 -4,0 0,-4z M1,145l4,0 0,4 -4,0 0,-4z M5,145l4,0 0,4 -4,0 0,-4z M9,145l4,0 0,4 -4,0 0,-4z M21,145l4,0 0,4 -4,0 0,-4z M25,145l4,0 0,4 -4,0 0,-4z M41,145l4,0 0,4 -4,0 0,-4z M49,145l4,0 0,4 -4,0 0,-4z M57,145l4,0 0,4 -4,0 0,-4z M61,145l4,0 0,4 -4,0 0,-4z M65,145l4,0 0,4 -4,0 0,-4z M69,145l4,0 0,4 -4,0 0,-4z M73,145l4,0 0,4 -4,0 0,-4z M77,145l4,0 0,4 -4,0 0,-4z M85,145l4,0 0,4 -4,0 0,-4z M97,145l4,0 0,4 -4,0 0,-4z M105,145l4,0 0,4 -4,0 0,-4z M109,145l4,0 0,4 -4,0 0,-4z M113,145l4,0 0,4 -4,0 0,-4z M117,145l4,0 0,4 -4,0 0,-4z M129,145l4,0 0,4 -4,0 0,-4z M137,145l4,0 0,4 -4,0 0,-4z M141,145l4,0 0,4 -4,0 0,-4z M145,145l4,0 0,4 -4,0 0,-4z M153,145l4,0 0,4 -4,0 0,-4z M165,145l4,0 0,4 -4,0 0,-4z M189,145l4,0 0,4 -4,0 0,-4z M13,149l4,0 0,4 -4,0 0,-4z M17,149l4,0 0,4 -4,0 0,-4z M21,149l4,0 0,4 -4,0 0,-4z M41,149l4,0 0,4 -4,0 0,-4z M45,149l4,0 0,4 -4,0 0,-4z M61,149l4,0 0,4 -4,0 0,-4z M65,149l4,0 0,4 -4,0 0,-4z M69,149l4,0 0,4 -4,0 0,-4z M89,149l4,0 0,4 -4,0 0,-4z M93,149l4,0 0,4 -4,0 0,-4z M97,149l4,0 0,4 -4,0 0,-4z M101,149l4,0 0,4 -4,0 0,-4z M109,149l4,0 0,4 -4,0 0,-4z M113,149l4,0 0,4 -4,0 0,-4z M117,149l4,0 0,4 -4,0 0,-4z M121,149l4,0 0,4 -4,0 0,-4z M125,149l4,0 0,4 -4,0 0,-4z M129,149l4,0 0,4 -4,0 0,-4z M137,149l4,0 0,4 -4,0 0,-4z M149,149l4,0 0,4 -4,0 0,-4z M157,149l4,0 0,4 -4,0 0,-4z M173,149l4,0 0,4 -4,0 0,-4z M181,149l4,0 0,4 -4,0 0,-4z M193,149l4,0 0,4 -4,0 0,-4z M5,153l4,0 0,4 -4,0 0,-4z M21,153l4,0 0,4 -4,0 0,-4z M25,153l4,0 0,4 -4,0 0,-4z M29,153l4,0 0,4 -4,0 0,-4z M37,153l4,0 0,4 -4,0 0,-4z M49,153l4,0 0,4 -4,0 0,-4z M53,153l4,0 0,4 -4,0 0,-4z M57,153l4,0 0,4 -4,0 0,-4z M61,153l4,0 0,4 -4,0 0,-4z M69,153l4,0 0,4 -4,0 0,-4z M77,153l4,0 0,4 -4,0 0,-4z M81,153l4,0 0,4 -4,0 0,-4z M85,153l4,0 0,4 -4,0 0,-4z M89,153l4,0 0,4 -4,0 0,-4z M93,153l4,0 0,4 -4,0 0,-4z M101,153l4,0 0,4 -4,0 0,-4z M105,153l4,0 0,4 -4,0 0,-4z M117,153l4,0 0,4 -4,0 0,-4z M133,153l4,0 0,4 -4,0 0,-4z M153,153l4,0 0,4 -4,0 0,-4z M169,153l4,0 0,4 -4,0 0,-4z M173,153l4,0 0,4 -4,0 0,-4z M181,153l4,0 0,4 -4,0 0,-4z M185,153l4,0 0,4 -4,0 0,-4z M193,153l4,0 0,4 -4,0 0,-4z M5,157l4,0 0,4 -4,0 0,-4z M9,157l4,0 0,4 -4,0 0,-4z M13,157l4,0 0,4 -4,0 0,-4z M29,157l4,0 0,4 -4,0 0,-4z M33,157l4,0 0,4 -4,0 0,-4z M37,157l4,0 0,4 -4,0 0,-4z M41,157l4,0 0,4 -4,0 0,-4z M45,157l4,0 0,4 -4,0 0,-4z M53,157l4,0 0,4 -4,0 0,-4z M73,157l4,0 0,4 -4,0 0,-4z M85,157l4,0 0,4 -4,0 0,-4z M89,157l4,0 0,4 -4,0 0,-4z M93,157l4,0 0,4 -4,0 0,-4z M109,157l4,0 0,4 -4,0 0,-4z M117,157l4,0 0,4 -4,0 0,-4z M121,157l4,0 0,4 -4,0 0,-4z M125,157l4,0 0,4 -4,0 0,-4z M129,157l4,0 0,4 -4,0 0,-4z M133,157l4,0 0,4 -4,0 0,-4z M145,157l4,0 0,4 -4,0 0,-4z M149,157l4,0 0,4 -4,0 0,-4z M153,157l4,0 0,4 -4,0 0,-4z M165,157l4,0 0,4 -4,0 0,-4z M169,157l4,0 0,4 -4,0 0,-4z M173,157l4,0 0,4 -4,0 0,-4z M177,157l4,0 0,4 -4,0 0,-4z M193,157l4,0 0,4 -4,0 0,-4z M1,161l4,0 0,4 -4,0 0,-4z M5,161l4,0 0,4 -4,0 0,-4z M9,161l4,0 0,4 -4,0 0,-4z M25,161l4,0 0,4 -4,0 0,-4z M29,161l4,0 0,4 -4,0 0,-4z M33,161l4,0 0,4 -4,0 0,-4z M37,161l4,0 0,4 -4,0 0,-4z M45,161l4,0 0,4 -4,0 0,-4z M49,161l4,0 0,4 -4,0 0,-4z M61,161l4,0 0,4 -4,0 0,-4z M65,161l4,0 0,4 -4,0 0,-4z M69,161l4,0 0,4 -4,0 0,-4z M73,161l4,0 0,4 -4,0 0,-4z M85,161l4,0 0,4 -4,0 0,-4z M89,161l4,0 0,4 -4,0 0,-4z M93,161l4,0 0,4 -4,0 0,-4z M97,161l4,0 0,4 -4,0 0,-4z M101,161l4,0 0,4 -4,0 0,-4z M105,161l4,0 0,4 -4,0 0,-4z M113,161l4,0 0,4 -4,0 0,-4z M129,161l4,0 0,4 -4,0 0,-4z M133,161l4,0 0,4 -4,0 0,-4z M141,161l4,0 0,4 -4,0 0,-4z M145,161l4,0 0,4 -4,0 0,-4z M161,161l4,0 0,4 -4,0 0,-4z M165,161l4,0 0,4 -4,0 0,-4z M169,161l4,0 0,4 -4,0 0,-4z M173,161l4,0 0,4 -4,0 0,-4z M177,161l4,0 0,4 -4,0 0,-4z M181,161l4,0 0,4 -4,0 0,-4z M185,161l4,0 0,4 -4,0 0,-4z M189,161l4,0 0,4 -4,0 0,-4z M33,165l4,0 0,4 -4,0 0,-4z M37,165l4,0 0,4 -4,0 0,-4z M45,165l4,0 0,4 -4,0 0,-4z M53,165l4,0 0,4 -4,0 0,-4z M57,165l4,0 0,4 -4,0 0,-4z M65,165l4,0 0,4 -4,0 0,-4z M81,165l4,0 0,4 -4,0 0,-4z M89,165l4,0 0,4 -4,0 0,-4z M105,165l4,0 0,4 -4,0 0,-4z M109,165l4,0 0,4 -4,0 0,-4z M121,165l4,0 0,4 -4,0 0,-4z M125,165l4,0 0,4 -4,0 0,-4z M129,165l4,0 0,4 -4,0 0,-4z M133,165l4,0 0,4 -4,0 0,-4z M145,165l4,0 0,4 -4,0 0,-4z M153,165l4,0 0,4 -4,0 0,-4z M161,165l4,0 0,4 -4,0 0,-4z M177,165l4,0 0,4 -4,0 0,-4z M193,165l4,0 0,4 -4,0 0,-4z M1,169l4,0 0,4 -4,0 0,-4z M5,169l4,0 0,4 -4,0 0,-4z M9,169l4,0 0,4 -4,0 0,-4z M13,169l4,0 0,4 -4,0 0,-4z M17,169l4,0 0,4 -4,0 0,-4z M21,169l4,0 0,4 -4,0 0,-4z M25,169l4,0 0,4 -4,0 0,-4z M45,169l4,0 0,4 -4,0 0,-4z M49,169l4,0 0,4 -4,0 0,-4z M61,169l4,0 0,4 -4,0 0,-4z M77,169l4,0 0,4 -4,0 0,-4z M81,169l4,0 0,4 -4,0 0,-4z M85,169l4,0 0,4 -4,0 0,-4z M89,169l4,0 0,4 -4,0 0,-4z M97,169l4,0 0,4 -4,0 0,-4z M105,169l4,0 0,4 -4,0 0,-4z M109,169l4,0 0,4 -4,0 0,-4z M113,169l4,0 0,4 -4,0 0,-4z M121,169l4,0 0,4 -4,0 0,-4z M125,169l4,0 0,4 -4,0 0,-4z M129,169l4,0 0,4 -4,0 0,-4z M137,169l4,0 0,4 -4,0 0,-4z M141,169l4,0 0,4 -4,0 0,-4z M157,169l4,0 0,4 -4,0 0,-4z M161,169l4,0 0,4 -4,0 0,-4z M169,169l4,0 0,4 -4,0 0,-4z M177,169l4,0 0,4 -4,0 0,-4z M185,169l4,0 0,4 -4,0 0,-4z M189,169l4,0 0,4 -4,0 0,-4z M193,169l4,0 0,4 -4,0 0,-4z M1,173l4,0 0,4 -4,0 0,-4z M25,173l4,0 0,4 -4,0 0,-4z M37,173l4,0 0,4 -4,0 0,-4z M41,173l4,0 0,4 -4,0 0,-4z M49,173l4,0 0,4 -4,0 0,-4z M57,173l4,0 0,4 -4,0 0,-4z M77,173l4,0 0,4 -4,0 0,-4z M89,173l4,0 0,4 -4,0 0,-4z M105,173l4,0 0,4 -4,0 0,-4z M113,173l4,0 0,4 -4,0 0,-4z M117,173l4,0 0,4 -4,0 0,-4z M129,173l4,0 0,4 -4,0 0,-4z M133,173l4,0 0,4 -4,0 0,-4z M141,173l4,0 0,4 -4,0 0,-4z M145,173l4,0 0,4 -4,0 0,-4z M149,173l4,0 0,4 -4,0 0,-4z M153,173l4,0 0,4 -4,0 0,-4z M157,173l4,0 0,4 -4,0 0,-4z M161,173l4,0 0,4 -4,0 0,-4z M177,173l4,0 0,4 -4,0 0,-4z M185,173l4,0 0,4 -4,0 0,-4z M189,173l4,0 0,4 -4,0 0,-4z M193,173l4,0 0,4 -4,0 0,-4z M1,177l4,0 0,4 -4,0 0,-4z M9,177l4,0 0,4 -4,0 0,-4z M13,177l4,0 0,4 -4,0 0,-4z M17,177l4,0 0,4 -4,0 0,-4z M25,177l4,0 0,4 -4,0 0,-4z M49,177l4,0 0,4 -4,0 0,-4z M69,177l4,0 0,4 -4,0 0,-4z M77,177l4,0 0,4 -4,0 0,-4z M81,177l4,0 0,4 -4,0 0,-4z M85,177l4,0 0,4 -4,0 0,-4z M89,177l4,0 0,4 -4,0 0,-4z M93,177l4,0 0,4 -4,0 0,-4z M97,177l4,0 0,4 -4,0 0,-4z M101,177l4,0 0,4 -4,0 0,-4z M105,177l4,0 0,4 -4,0 0,-4z M109,177l4,0 0,4 -4,0 0,-4z M113,177l4,0 0,4 -4,0 0,-4z M117,177l4,0 0,4 -4,0 0,-4z M125,177l4,0 0,4 -4,0 0,-4z M133,177l4,0 0,4 -4,0 0,-4z M137,177l4,0 0,4 -4,0 0,-4z M145,177l4,0 0,4 -4,0 0,-4z M149,177l4,0 0,4 -4,0 0,-4z M153,177l4,0 0,4 -4,0 0,-4z M161,177l4,0 0,4 -4,0 0,-4z M165,177l4,0 0,4 -4,0 0,-4z M169,177l4,0 0,4 -4,0 0,-4z M173,177l4,0 0,4 -4,0 0,-4z M177,177l4,0 0,4 -4,0 0,-4z M181,177l4,0 0,4 -4,0 0,-4z M1,181l4,0 0,4 -4,0 0,-4z M9,181l4,0 0,4 -4,0 0,-4z M13,181l4,0 0,4 -4,0 0,-4z M17,181l4,0 0,4 -4,0 0,-4z M25,181l4,0 0,4 -4,0 0,-4z M33,181l4,0 0,4 -4,0 0,-4z M37,181l4,0 0,4 -4,0 0,-4z M53,181l4,0 0,4 -4,0 0,-4z M57,181l4,0 0,4 -4,0 0,-4z M73,181l4,0 0,4 -4,0 0,-4z M97,181l4,0 0,4 -4,0 0,-4z M105,181l4,0 0,4 -4,0 0,-4z M109,181l4,0 0,4 -4,0 0,-4z M133,181l4,0 0,4 -4,0 0,-4z M141,181l4,0 0,4 -4,0 0,-4z M157,181l4,0 0,4 -4,0 0,-4z M161,181l4,0 0,4 -4,0 0,-4z M173,181l4,0 0,4 -4,0 0,-4z M177,181l4,0 0,4 -4,0 0,-4z M185,181l4,0 0,4 -4,0 0,-4z M1,185l4,0 0,4 -4,0 0,-4z M9,185l4,0 0,4 -4,0 0,-4z M13,185l4,0 0,4 -4,0 0,-4z M17,185l4,0 0,4 -4,0 0,-4z M25,185l4,0 0,4 -4,0 0,-4z M37,185l4,0 0,4 -4,0 0,-4z M41,185l4,0 0,4 -4,0 0,-4z M49,185l4,0 0,4 -4,0 0,-4z M61,185l4,0 0,4 -4,0 0,-4z M65,185l4,0 0,4 -4,0 0,-4z M69,185l4,0 0,4 -4,0 0,-4z M77,185l4,0 0,4 -4,0 0,-4z M81,185l4,0 0,4 -4,0 0,-4z M85,185l4,0 0,4 -4,0 0,-4z M89,185l4,0 0,4 -4,0 0,-4z M101,185l4,0 0,4 -4,0 0,-4z M105,185l4,0 0,4 -4,0 0,-4z M109,185l4,0 0,4 -4,0 0,-4z M113,185l4,0 0,4 -4,0 0,-4z M121,185l4,0 0,4 -4,0 0,-4z M125,185l4,0 0,4 -4,0 0,-4z M137,185l4,0 0,4 -4,0 0,-4z M141,185l4,0 0,4 -4,0 0,-4z M145,185l4,0 0,4 -4,0 0,-4z M157,185l4,0 0,4 -4,0 0,-4z M165,185l4,0 0,4 -4,0 0,-4z M169,185l4,0 0,4 -4,0 0,-4z M177,185l4,0 0,4 -4,0 0,-4z M181,185l4,0 0,4 -4,0 0,-4z M185,185l4,0 0,4 -4,0 0,-4z M189,185l4,0 0,4 -4,0 0,-4z M193,185l4,0 0,4 -4,0 0,-4z M1,189l4,0 0,4 -4,0 0,-4z M25,189l4,0 0,4 -4,0 0,-4z M37,189l4,0 0,4 -4,0 0,-4z M53,189l4,0 0,4 -4,0 0,-4z M57,189l4,0 0,4 -4,0 0,-4z M61,189l4,0 0,4 -4,0 0,-4z M69,189l4,0 0,4 -4,0 0,-4z M73,189l4,0 0,4 -4,0 0,-4z M85,189l4,0 0,4 -4,0 0,-4z M97,189l4,0 0,4 -4,0 0,-4z M109,189l4,0 0,4 -4,0 0,-4z M113,189l4,0 0,4 -4,0 0,-4z M117,189l4,0 0,4 -4,0 0,-4z M121,189l4,0 0,4 -4,0 0,-4z M125,189l4,0 0,4 -4,0 0,-4z M145,189l4,0 0,4 -4,0 0,-4z M157,189l4,0 0,4 -4,0 0,-4z M161,189l4,0 0,4 -4,0 0,-4z M165,189l4,0 0,4 -4,0 0,-4z M1,193l4,0 0,4 -4,0 0,-4z M5,193l4,0 0,4 -4,0 0,-4z M9,193l4,0 0,4 -4,0 0,-4z M13,193l4,0 0,4 -4,0 0,-4z M17,193l4,0 0,4 -4,0 0,-4z M21,193l4,0 0,4 -4,0 0,-4z M25,193l4,0 0,4 -4,0 0,-4z M37,193l4,0 0,4 -4,0 0,-4z M49,193l4,0 0,4 -4,0 0,-4z M57,193l4,0 0,4 -4,0 0,-4z M65,193l4,0 0,4 -4,0 0,-4z M77,193l4,0 0,4 -4,0 0,-4z M81,193l4,0 0,4 -4,0 0,-4z M89,193l4,0 0,4 -4,0 0,-4z M93,193l4,0 0,4 -4,0 0,-4z M101,193l4,0 0,4 -4,0 0,-4z M105,193l4,0 0,4 -4,0 0,-4z M113,193l4,0 0,4 -4,0 0,-4z M117,193l4,0 0,4 -4,0 0,-4z M125,193l4,0 0,4 -4,0 0,-4z M129,193l4,0 0,4 -4,0 0,-4z M137,193l4,0 0,4 -4,0 0,-4z M141,193l4,0 0,4 -4,0 0,-4z M145,193l4,0 0,4 -4,0 0,-4z M149,193l4,0 0,4 -4,0 0,-4z M161,193l4,0 0,4 -4,0 0,-4z M173,193l4,0 0,4 -4,0 0,-4z M189,193l4,0 0,4 -4,0 0,-4z M193,193l4,0 0,4 -4,0 0,-4z \" stroke=\"transparent\" fill=\"black\"/></svg>"
    },
    mystallpos: {
        name: 'MyStall: POS & Inventory v2.0.1',
        subtitle: 'Offline Market Stall Point of Sale & Event Profit Tracker',
        packageId: 'com.reederdevelopments.mystallpos',
        playUrl: 'https://play.google.com/store/apps/details?id=com.reederdevelopments.mystallpos&utm_source=website&utm_medium=qr_modal&utm_campaign=mystallpos_web',
        accent: '#14b8a6',
        svg: ""
    }
};

function openAppQrModal(appKey) {
    const app = REEDER_APP_QRS[appKey];
    if (!app) return;

    trackGrowthEvent('qr_modal_open', {
        app_id: app.packageId,
        app_name: app.name,
        page_path: window.location.pathname
    });

    let modal = document.getElementById('reeder-qr-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'reeder-qr-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'reeder-qr-modal-title');
        modal.className = 'fixed inset-0 z-[9999] hidden items-center justify-center bg-slate-950/85 backdrop-blur-md p-4';
        modal.innerHTML = `
            <div class="relative w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700/80 p-6 sm:p-8 shadow-2xl text-center">
                <button type="button" id="reeder-qr-close" aria-label="Close QR Code Modal" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
                    <i class="fa-solid fa-mobile-screen-button"></i> Instant Phone Install
                </div>
                <h3 id="reeder-qr-modal-title" class="text-xl font-extrabold text-white"></h3>
                <p id="reeder-qr-modal-sub" class="text-xs text-slate-400 mt-1 mb-5"></p>
                <div id="reeder-qr-svg-wrap" class="mx-auto w-52 h-52 bg-white p-3.5 rounded-2xl shadow-xl border-4 border-emerald-500/40 flex items-center justify-center"></div>
                <p class="text-xs text-slate-300 mt-4 leading-relaxed">
                    Point your phone camera at the QR code above to open <strong class="text-white">Google Play Store</strong> directly on your Android device.
                </p>
                <div class="mt-5 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a id="reeder-qr-play-btn" href="#" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition">
                        <i class="fa-brands fa-google-play text-sm"></i> Open Google Play Here
                    </a>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('#reeder-qr-close')) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        });
    }

    document.getElementById('reeder-qr-modal-title').textContent = app.name;
    document.getElementById('reeder-qr-modal-sub').textContent = app.subtitle;
    const wrap = document.getElementById('reeder-qr-svg-wrap');
    wrap.style.borderColor = app.accent;
    wrap.innerHTML = app.svg;
    const svgEl = wrap.querySelector('svg');
    if (svgEl) {
        svgEl.style.width = '100%';
        svgEl.style.height = '100%';
    }
    const playBtn = document.getElementById('reeder-qr-play-btn');
    playBtn.href = app.playUrl;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function initDesktopQrModal() {
    window.openAppQrModal = openAppQrModal;
    document.querySelectorAll('[data-qr-app]').forEach(btn => {
        if (btn.dataset.qrBound === 'true') return;
        btn.dataset.qrBound = 'true';
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openAppQrModal(btn.getAttribute('data-qr-app'));
        });
    });
}

/* 11. Analytics & Attribution Engine — GA4 / dataLayer / PostHog (Pillar 7) */
function trackGrowthEvent(eventName, params = {}) {
    const payload = Object.assign({
        event: eventName,
        timestamp: new Date().toISOString(),
        page_path: window.location.pathname,
        page_title: document.title
    }, params);

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);

    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
    }
    if (window.posthog && typeof window.posthog.capture === 'function') {
        window.posthog.capture(eventName, params);
    }
}

function initAttributionAnalytics() {
    window.trackGrowthEvent = trackGrowthEvent;

    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href]');
        if (!link) return;
        const href = link.getAttribute('href') || '';

        // 1. Outbound Google Play Store Clicks
        if (href.includes('play.google.com/store/apps/details')) {
            let appId = 'unknown';
            try {
                const urlObj = new URL(href, window.location.origin);
                appId = urlObj.searchParams.get('id') || 'unknown';
            } catch (_) {}
            trackGrowthEvent('play_store_click', {
                app_id: appId,
                destination_url: href,
                cta_text: (link.textContent || '').trim().slice(0, 60)
            });
        }
        // 2. WhatsApp Lead Clicks
        else if (href.includes('wa.me/')) {
            trackGrowthEvent('whatsapp_lead_click', {
                destination_url: href,
                cta_text: (link.textContent || '').trim().slice(0, 60)
            });
        }
        // 3. Direct Email Lead Clicks
        else if (href.startsWith('mailto:')) {
            trackGrowthEvent('email_lead_click', {
                destination_url: href,
                cta_text: (link.textContent || '').trim().slice(0, 60)
            });
        }
    }, { passive: true });
}

/* 12. Central SEO & Authority Profile Sync (js/seo-config.js) */
function initCentralSeoAndSocialSync() {
    const cfg = window.REEDER_SEO_CONFIG;
    if (!cfg || typeof cfg.getActiveBadgeLinks !== 'function') return;

    const badges = cfg.getActiveBadgeLinks();
    document.querySelectorAll('[data-social-badges]').forEach(container => {
        container.innerHTML = badges
            .map(b => `<a href="${b.url}" target="_blank" rel="noopener noreferrer" aria-label="${b.label}" title="${b.label}" class="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 ${b.hoverClass} text-slate-400 flex items-center justify-center transition"><i class="${b.icon}"></i></a>`)
            .join('');
    });
}

