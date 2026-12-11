// ==========================================================================
// TANMAY DEY (TEDDY) // SINGLE-VIEWPORT SPLIT-SCREEN SPA SCRIPT
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    const projectsData = [
        {
            id: 'astrapath',
            category: 'systems fullstack',
            badge: 'LIVE APP',
            year: '2026',
            title: 'AstraPath Route Engine',
            tag: 'Python • A* & Dijkstra • OpenStreetMap',
            desc: 'GPS-based smart navigation & graph route optimization engine computing shortest paths over live OpenStreetMap road networks.',
            img: 'assets/images/project-astrapath.jpg',
            codeUrl: 'https://github.com/IamGeniusORG/AstraPath',
            liveUrl: 'https://astra-path-rho.vercel.app'
        },
        {
            id: 'clearcut',
            category: 'ai fullstack',
            badge: 'LIVE APP',
            year: '2026',
            title: 'ClearCut Batch AI',
            tag: 'Next.js • TypeScript • On-Device AI',
            desc: 'Privacy-first batch AI background remover running directly in your browser with on-device neural segmentation and zero-sleep Vercel hosting.',
            img: 'assets/images/project-clearcut.jpg',
            codeUrl: 'https://github.com/IamGeniusORG/ClearCut',
            liveUrl: 'https://clearcut-khaki.vercel.app'
        },
        {
            id: 'tripgenius',
            category: 'ai fullstack',
            badge: 'LIVE APP',
            year: '2026',
            title: 'TripGenius AI Planner',
            tag: 'Next.js 14 • PostgreSQL • Clerk',
            desc: 'Autonomous multi-destination travel itinerary engine with real-time weather adaptation, dynamic budget pacing, and secure Clerk authentication.',
            img: 'assets/images/project-tripgenius.jpg',
            codeUrl: 'https://github.com/IamGeniusORG/TripGenius',
            liveUrl: 'https://trip-genius-sigma.vercel.app/'
        },
        {
            id: 'vernacular',
            category: 'ai fullstack',
            badge: 'LIVE PWA',
            year: '2026',
            title: 'Vernacular AI Artisan Store',
            tag: 'Next.js 15 • FastAPI • Gemini 2.5',
            desc: 'Multimodal grassroots commerce platform turning regional voice notes into multilingual product listings via Whisper & Gemini 2.5 Flash.',
            img: 'assets/images/project-vernacular-ai.jpg',
            codeUrl: 'https://github.com/IamGeniusORG/Vernacular-AI',
            liveUrl: 'https://vernacular-storefront.onrender.com'
        },
        {
            id: 'agribridge',
            category: 'ai fullstack',
            badge: 'LIVE APP',
            year: '2026',
            title: 'AgriBridge AI Advisory',
            tag: 'FastAPI • React • Multimodal AI',
            desc: 'India-focused agricultural intelligence platform combining edge computer vision, multilingual speech recognition, and Multimodal AI for crop disease advisory.',
            img: 'assets/images/project-agribridge.jpg',
            codeUrl: 'https://github.com/IamGeniusORG/AgriBridge',
            liveUrl: 'https://agribridge-zqvh.onrender.com/'
        },
        {
            id: 'snaptube',
            category: 'systems',
            badge: 'CONCURRENCY',
            year: '2026',
            title: 'Snaptube-Clone Media Engine',
            tag: 'Go • FFmpeg • Worker Pools',
            desc: 'High-throughput parallel media downloader & transcoder built with Go goroutines and adaptive FFmpeg pipelines for 5x faster processing.',
            img: 'assets/images/project-snaptube.jpg',
            codeUrl: 'https://github.com/IamGeniusORG/Snaptube-Clone',
            liveUrl: ''
        },
        {
            id: 'restaurant',
            category: 'systems fullstack',
            badge: 'CODEALPHA LOR',
            year: '2026',
            title: 'Restaurant Management Suite',
            tag: 'Django • PostgreSQL • REST API',
            desc: 'Production-grade order, table, and inventory management backend with ACID transactions, RBAC, and zero double-booking guarantees.',
            img: 'assets/images/project-restaurant.jpg',
            codeUrl: 'https://github.com/IamGeniusORG/CodeAlpha_RestaurantManagement',
            liveUrl: ''
        },
        {
            id: 'eventmaster',
            category: 'fullstack',
            badge: 'HIGH SCALE',
            year: '2026',
            title: 'EventMaster Registration',
            tag: 'Flask • SQLAlchemy • JWT',
            desc: 'Concurrent event ticketing & QR check-in platform engineered for instant capacity locking and automated attendee verification.',
            img: 'assets/images/project-eventmaster.jpg',
            codeUrl: 'https://github.com/IamGeniusORG/CodeAlpha_EventRegistration',
            liveUrl: ''
        },
        {
            id: 'ziplink',
            category: 'systems',
            badge: 'LOW LATENCY',
            year: '2026',
            title: 'ZipLink URL Shortener',
            tag: 'Flask • Redis • Base62',
            desc: 'Sub-10ms Base62 URL shortener with real-time click telemetry, rate-limiting middleware, and custom alias collision handling.',
            img: 'assets/images/project-ziplink.jpg',
            codeUrl: 'https://github.com/IamGeniusORG/CodeAlpha_UrlShortener',
            liveUrl: ''
        }
    ];

    // --- 1. View Switching (Home / Work / About / Contact) ---
    const viewTriggers = document.querySelectorAll('[data-view]');
    const viewPanels = document.querySelectorAll('[data-view-panel]');
    const sidebarNavLinks = document.querySelectorAll('.sidebar-links a');
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    const closeMobileMenu = () => {
        if (!navLinks || !menuToggle) return;
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        const bars = menuToggle.querySelectorAll('.bar');
        if (bars.length >= 3) {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    };

    const viewOrder = ['home', 'work', 'about', 'contact'];
    let currentView = 'home';

    const switchView = (targetView) => {
        const view = viewOrder.includes(targetView) ? targetView : 'home';
        if (view === currentView) {
            closeMobileMenu();
            return;
        }

        const prevIdx = viewOrder.indexOf(currentView);
        const nextIdx = viewOrder.indexOf(view);
        const goingForward = nextIdx > prevIdx;

        viewPanels.forEach(panel => {
            const panelName = panel.getAttribute('data-view-panel');
            panel.classList.remove('is-leaving-up', 'is-leaving-down', 'is-entering-from-top');

            if (panelName === currentView) {
                panel.classList.remove('is-active');
                panel.classList.add(goingForward ? 'is-leaving-up' : 'is-leaving-down');
            } else if (panelName === view) {
                if (!goingForward) {
                    panel.classList.add('is-entering-from-top');
                    void panel.offsetHeight;
                }
                panel.classList.remove('is-entering-from-top');
                panel.classList.add('is-active');
            } else {
                panel.classList.remove('is-active');
            }
        });

        sidebarNavLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-view') === view);
        });
        currentView = view;
        if (window.location.hash !== `#${view}`) {
            history.replaceState(null, '', `#${view}`);
        }
        closeMobileMenu();
    };

    const initialHash = window.location.hash.replace('#', '').toLowerCase();
    if (['home', 'work', 'about', 'contact'].includes(initialHash)) {
        switchView(initialHash);
    }

    viewTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            const target = trigger.getAttribute('data-view');
            if (!target) return;
            e.preventDefault();
            switchView(target);
        });
    });

    // --- 2. Mobile Hamburger Menu ---
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            const bars = menuToggle.querySelectorAll('.bar');
            if (bars.length >= 3) {
                bars[0].style.transform = isOpen ? 'rotate(-45deg) translate(-5px, 6px)' : 'none';
                bars[1].style.opacity = isOpen ? '0' : '1';
                bars[2].style.transform = isOpen ? 'rotate(45deg) translate(-5px, -6px)' : 'none';
            }
        });
    }

    // --- 3. Work View Interactive Project List & Spotlight ---
    const workListEl = document.getElementById('work-list');
    const filterBtns = document.querySelectorAll('.work-filter-btn');
    const spotlightImg = document.getElementById('spotlight-img');
    const spotlightBadge = document.getElementById('spotlight-badge');
    const spotlightTag = document.getElementById('spotlight-tag');
    const spotlightYear = document.getElementById('spotlight-year');
    const spotlightTitle = document.getElementById('spotlight-title');
    const spotlightDesc = document.getElementById('spotlight-desc');
    const spotlightCode = document.getElementById('spotlight-code');
    const spotlightLive = document.getElementById('spotlight-live');

    let activeProjectId = projectsData[0].id;
    let activeFilter = 'all';

    const spotlightCard = document.getElementById('project-spotlight');
    const preloadedImages = new Map();
    let swapTimer = null;
    let activeImgRequest = 0;

    // Preload all project mockups in the background so project switches are instant
    projectsData.forEach(proj => {
        const img = new Image();
        img.src = proj.img;
        preloadedImages.set(proj.img, img);
    });

    const applySpotlightData = (project) => {
        const reqId = ++activeImgRequest;
        const cached = preloadedImages.get(project.img);
        const isReady = cached && cached.complete && cached.naturalWidth > 0;

        if (!isReady) {
            spotlightImg.classList.add('is-loading');
            spotlightImg.onload = () => {
                if (reqId === activeImgRequest) {
                    spotlightImg.classList.remove('is-loading');
                }
            };
        } else {
            spotlightImg.classList.remove('is-loading');
        }

        spotlightImg.src = project.img;
        spotlightImg.alt = `${project.title} preview`;
        spotlightBadge.textContent = project.badge;
        spotlightTag.textContent = project.tag;
        spotlightYear.textContent = project.year;
        spotlightTitle.textContent = project.title;
        spotlightDesc.textContent = project.desc;
        spotlightCode.href = project.codeUrl;
        if (project.liveUrl) {
            spotlightLive.style.display = 'inline-flex';
            spotlightLive.href = project.liveUrl;
        } else {
            spotlightLive.style.display = 'none';
        }
    };

    const renderSpotlight = (project, animate = false) => {
        if (!project || !spotlightTitle) return;
        if (!animate || !spotlightCard) {
            applySpotlightData(project);
            return;
        }
        if (swapTimer) clearTimeout(swapTimer);
        spotlightCard.classList.add('is-swapping');
        swapTimer = setTimeout(() => {
            applySpotlightData(project);
            spotlightCard.classList.remove('is-swapping');
        }, 140);
    };

    const renderWorkList = (animateSpotlight = false) => {
        if (!workListEl) return;
        const filtered = projectsData.filter(p => activeFilter === 'all' || p.category.includes(activeFilter));
        if (!filtered.some(p => p.id === activeProjectId) && filtered.length) {
            activeProjectId = filtered[0].id;
        }

        workListEl.innerHTML = '';
        filtered.forEach((proj, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `work-item${proj.id === activeProjectId ? ' active' : ''}`;
            btn.innerHTML = `
                <span class="work-item-left">
                    <span class="work-item-num">${String(idx + 1).padStart(2, '0')}</span>
                    <span class="work-item-title">${proj.title}</span>
                </span>
                <span class="work-item-tag">${proj.badge}</span>
            `;
            btn.addEventListener('click', () => {
                if (activeProjectId === proj.id) return;
                activeProjectId = proj.id;
                renderWorkList(true);
            });
            workListEl.appendChild(btn);
        });

        const current = filtered.find(p => p.id === activeProjectId) || filtered[0];
        renderSpotlight(current, animateSpotlight);
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.getAttribute('data-filter') || 'all';
            renderWorkList(true);
        });
    });

    renderWorkList();

    // --- 4. Copy Email Button ---
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyStatus = document.getElementById('copy-status');
    if (copyEmailBtn && copyStatus) {
        copyEmailBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText('tanmaydey005@gmail.com');
                copyEmailBtn.textContent = 'Copied!';
                copyStatus.textContent = 'Email copied to clipboard.';
                setTimeout(() => {
                    copyEmailBtn.textContent = 'Copy';
                    copyStatus.textContent = 'Kalyani, West Bengal, India • +91 6289180127';
                }, 2200);
            } catch {
                window.location.href = 'mailto:tanmaydey005@gmail.com';
            }
        });
    }

    // --- 5. TEDDY Brand Music Toggle & Equalizer Waves ---
    const bgMusic = document.getElementById('bg-music');
    if (bgMusic) bgMusic.volume = 0.5;
    const musicToggle = document.getElementById('music-toggle');
    const musicWaves = document.getElementById('music-waves');
    const waveBars = musicWaves ? musicWaves.querySelectorAll('span') : [];

    let isMusicPlaying = false;
    let audioContext = null;
    let analyser = null;
    let dataArray = null;
    let animationFrameId = null;
    let useWebAudio = false;

    const initAudioContext = () => {
        if (audioContext) return true;
        if (window.location.protocol === 'file:') {
            useWebAudio = false;
            return false;
        }
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx || !bgMusic) return false;
            audioContext = new AudioCtx();
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 64;
            analyser.smoothingTimeConstant = 0.85;
            dataArray = new Uint8Array(analyser.frequencyBinCount);
            const source = audioContext.createMediaElementSource(bgMusic);
            source.connect(analyser);
            analyser.connect(audioContext.destination);
            useWebAudio = true;
            return true;
        } catch {
            useWebAudio = false;
            return false;
        }
    };

    const animateWaves = () => {
        if (!isMusicPlaying) return;
        if (useWebAudio && analyser && dataArray && waveBars.length) {
            analyser.getByteFrequencyData(dataArray);
            waveBars.forEach((bar, idx) => {
                const val = dataArray[idx * 2] || 0;
                const h = Math.max(4, Math.min(14, 4 + (val / 255) * 10));
                bar.style.height = `${h}px`;
            });
        }
        animationFrameId = requestAnimationFrame(animateWaves);
    };

    if (musicToggle && bgMusic && musicWaves) {
        musicToggle.addEventListener('click', async () => {
            if (isMusicPlaying) {
                bgMusic.pause();
                musicWaves.classList.remove('playing');
                musicToggle.setAttribute('aria-pressed', 'false');
                if (animationFrameId) {
                    cancelAnimationFrame(animationFrameId);
                    animationFrameId = null;
                }
                waveBars.forEach(bar => { bar.style.height = '4px'; });
                if (audioContext && audioContext.state !== 'closed') {
                    audioContext.suspend();
                }
                isMusicPlaying = false;
            } else {
                if (!audioContext) initAudioContext();
                if (audioContext && audioContext.state === 'suspended') {
                    await audioContext.resume();
                }
                try {
                    await bgMusic.play();
                    musicWaves.classList.add('playing');
                    musicToggle.setAttribute('aria-pressed', 'true');
                    isMusicPlaying = true;
                    animateWaves();
                } catch (err) {
                    console.warn('Audio playback failed:', err);
                }
            }
        });

        bgMusic.addEventListener('ended', () => {
            isMusicPlaying = false;
            musicWaves.classList.remove('playing');
            musicToggle.setAttribute('aria-pressed', 'false');
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        });

        bgMusic.addEventListener('error', () => {
            useWebAudio = false;
        });
    }

    // --- 6. Keyboard Navigation (Esc / Arrow Keys) ---
    document.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

        if (e.key === 'Escape') {
            if (navLinks && navLinks.classList.contains('active')) {
                closeMobileMenu();
            } else if (currentView !== 'home') {
                switchView('home');
            }
            return;
        }

        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const idx = viewOrder.indexOf(currentView);
            const nextIdx = e.key === 'ArrowRight'
                ? (idx + 1) % viewOrder.length
                : (idx - 1 + viewOrder.length) % viewOrder.length;
            switchView(viewOrder[nextIdx]);
            return;
        }

        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && currentView === 'work') {
            const filtered = projectsData.filter(p => activeFilter === 'all' || p.category.includes(activeFilter));
            if (!filtered.length) return;
            e.preventDefault();
            const curIdx = filtered.findIndex(p => p.id === activeProjectId);
            const nextIdx = e.key === 'ArrowDown'
                ? (curIdx + 1) % filtered.length
                : (curIdx - 1 + filtered.length) % filtered.length;
            activeProjectId = filtered[nextIdx].id;
            renderWorkList(true);
        }
    });
});
