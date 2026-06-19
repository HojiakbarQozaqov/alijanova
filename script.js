(function () {
    'use strict';

    // ── AOS Init
    AOS.init({
        duration: 750,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60
    });

    // ── Sticky header shadow
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
        document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    // ── CountUp stats on scroll
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const nums = entry.target.querySelectorAll('.stat-box__num');
                nums.forEach(el => {
                    const raw = el.textContent.replace(/[^0-9.]/g, '');
                    const suffix = el.textContent.replace(/[0-9.,]/g, '').trim();
                    if (!raw) return;
                    const cu = new countUp.CountUp(el, parseFloat(raw), {
                        duration: 2.2,
                        separator: ',',
                        suffix: suffix,
                        useEasing: true
                    });
                    if (!cu.error) cu.start();
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const statsBar = document.querySelector('.stat-strip');
    if (statsBar) statsObserver.observe(statsBar);

    // ── Smooth active nav highlight on scroll
    const sections = document.querySelectorAll('section[id], div[id]');
    const navLinks = document.querySelectorAll('.main-nav__list .nav-link');
    const scrollSpy = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(l => l.classList.remove('active'));
                const active = document.querySelector(`.main-nav__list .nav-link[href="#${entry.target.id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach(s => scrollSpy.observe(s));

    // ── Form submission (demo)
    document.querySelectorAll('.btn-submit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const original = btn.textContent;
            btn.textContent = '✓ So\'rov yuborildi — Tez orada bog\'lanamiz!';
            btn.style.background = '#2d6a2d';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
            }, 4000);
        });
    });

    // ── Quick Guide Drawer
    const qgBtn     = document.getElementById('quickGuideBtn');
    const qgDrawer  = document.getElementById('qgDrawer');
    const qgOverlay = document.getElementById('qgOverlay');
    const qgClose   = document.getElementById('qgClose');

    function openDrawer() {
        qgDrawer.classList.add('active');
        qgOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeDrawer() {
        qgDrawer.classList.remove('active');
        qgOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (qgBtn) qgBtn.addEventListener('click', (e) => { e.preventDefault(); openDrawer(); });
    if (qgClose) qgClose.addEventListener('click', closeDrawer);
    if (qgOverlay) qgOverlay.addEventListener('click', closeDrawer);

    // ── Hover tilt on practice cards (subtle)
    document.querySelectorAll('.practice-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const r = card.getBoundingClientRect();
            const x = ((e.clientX - r.left) / r.width  - 0.5) * 5;
            const y = ((e.clientY - r.top)  / r.height - 0.5) * 5;
            card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ── Preloader
    window.addEventListener('load', function () {
        setTimeout(function () {
            const preloader = document.getElementById('preloader');
            preloader.classList.add('hide');
            setTimeout(function () {
                preloader.style.display = 'none';
            }, 500);
        }, 600);
    });

    // ── Tema almashtirish
    (function () {
        const btn  = document.getElementById('themeToggle');
        const icon = document.getElementById('themeIcon');
        if (!btn || !icon) return;
        const saved = localStorage.getItem('theme');
        if (saved === 'light') {
            document.body.classList.add('light-theme');
            icon.className = 'fas fa-moon';
        }
        btn.addEventListener('click', function () {
            document.body.classList.toggle('light-theme');
            const isLight = document.body.classList.contains('light-theme');
            icon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
    })();

    // ── Info sahifalar (Yangiliklar, Haqida, Huquq amaliyoti)
    (function () {
        function openPage(modalId) {
            const modal = document.getElementById(modalId);
            if (!modal) return;
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
        function closePage(modalOrId) {
            const modal = typeof modalOrId === 'string'
                ? document.getElementById(modalOrId)
                : modalOrId;
            if (!modal) return;
            modal.classList.remove('open');
            document.body.style.overflow = '';
        }

        // Har bir tugmaga to'g'ridan-to'g'ri listener
        const map = {
            navYangiliklar : 'yangilikModal',
            navHaqida      : 'haqidaModal',
            navHuquq       : 'huquqModal',
            navFaq         : 'faqModal',
            navManbalar    : 'manbalarModal',
            navOfislar     : 'ofislarModal'
        };
        Object.entries(map).forEach(([btnId, modalId]) => {
            const el = document.getElementById(btnId);
            if (el) el.addEventListener('click', function (e) {
                e.preventDefault();
                openPage(modalId);
            });
        });

        // Orqaga tugmalari
        document.querySelectorAll('.info-modal__back').forEach(btn => {
            btn.addEventListener('click', function () {
                closePage(this.closest('.info-modal'));
            });
        });

        // Huquq amaliyoti CTA
        const huquqCta = document.getElementById('huquqCtaBtn');
        if (huquqCta) huquqCta.addEventListener('click', function (e) {
            e.preventDefault();
            closePage('huquqModal');
            setTimeout(() => {
                const contact = document.getElementById('contact');
                if (contact) contact.scrollIntoView({ behavior: 'smooth' });
            }, 350);
        });

        // Escape klavishi
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                document.querySelectorAll('.info-modal.open').forEach(m => closePage(m));
            }
        });

        // Yangiliklar filter
        document.querySelectorAll('.yangilik-filter__btn').forEach(btn => {
            btn.addEventListener('click', function () {
                document.querySelectorAll('.yangilik-filter__btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const filter = this.dataset.filter;
                document.querySelectorAll('.yangilik-card').forEach(card => {
                    card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
                });
            });
        });

        // FAQ Accordion
        document.querySelectorAll('.faq-item__question').forEach(btn => {
            btn.addEventListener('click', function () {
                const item = this.closest('.faq-item');
                const answer = item.querySelector('.faq-item__answer');
                const icon = this.querySelector('i');
                
                item.classList.toggle('active');
                
                if (item.classList.contains('active')) {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                } else {
                    answer.style.maxHeight = '0';
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            });
        });

        // Ofislar Tabs
        document.querySelectorAll('.ofislar-tab').forEach(tab => {
            tab.addEventListener('click', function () {
                const officeId = this.dataset.office;
                
                document.querySelectorAll('.ofislar-tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                document.querySelectorAll('.ofislar-panel').forEach(panel => {
                    panel.classList.remove('active');
                });
                document.getElementById(officeId).classList.add('active');
            });
        });

        // Ofislar Thumbnails
        document.querySelectorAll('.ofislar-thumb').forEach(thumb => {
            thumb.addEventListener('click', function () {
                const src = this.querySelector('img').src;
                const mainImg = this.closest('.ofislar-visual').querySelector('.ofislar-visual__main img');
                
                this.closest('.ofislar-visual__thumbs').querySelectorAll('.ofislar-thumb').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                mainImg.style.opacity = '0';
                setTimeout(() => {
                    mainImg.src = src;
                    mainImg.style.opacity = '1';
                }, 200);
            });
        });
    })();

    // ── Firma modal
    (function () {
        const firmaBtn   = document.getElementById('firmaModalBtn');
        const modal      = document.getElementById('firmaModal');
        const overlay    = document.getElementById('firmaOverlay');
        const closeBtn   = document.getElementById('firmaModalClose');
        const ctaBtn     = document.getElementById('firmaCtaBtn');
        const founderPage    = document.getElementById('founderPage');
        const founderOverlay = document.getElementById('founderOverlay');
        const founderBack    = document.getElementById('founderPageBack');
        const founderClose   = document.getElementById('founderPageClose');

        function openModal() {
            overlay.classList.add('open');
            modal.style.display = 'block';
            requestAnimationFrame(function () {
                modal.classList.add('open');
            });
            document.body.style.overflow = 'hidden';
        }
        function closeModal() {
            modal.classList.remove('open');
            overlay.classList.remove('open');
            setTimeout(function () { modal.style.display = 'none'; }, 300);
            document.body.style.overflow = '';
        }
        function openFounderPage() {
            closeModal();
            founderOverlay.classList.add('open');
            founderPage.style.display = 'block';
            requestAnimationFrame(function () {
                founderPage.classList.add('open');
            });
            document.body.style.overflow = 'hidden';
        }
        function closeFounderPage() {
            founderPage.classList.remove('open');
            founderOverlay.classList.remove('open');
            setTimeout(function () { founderPage.style.display = 'none'; }, 300);
            document.body.style.overflow = '';
        }

        if (firmaBtn)      firmaBtn.addEventListener('click', function (e) { e.preventDefault(); openModal(); });
        if (closeBtn)      closeBtn.addEventListener('click', closeModal);
        if (overlay)       overlay.addEventListener('click', closeModal);
        if (ctaBtn)        ctaBtn.addEventListener('click', openFounderPage);
        if (founderBack)   founderBack.addEventListener('click', closeFounderPage);
        if (founderClose)  founderClose.addEventListener('click', closeFounderPage);
        if (founderOverlay) founderOverlay.addEventListener('click', closeFounderPage);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { closeModal(); closeFounderPage(); }
        });

        // Rasm almashtirish
        document.querySelectorAll('.founder-thumb').forEach(function (thumb) {
            thumb.addEventListener('click', function () {
                const src = this.dataset.src;
                const mainImg = document.getElementById('founderMainImg');
                mainImg.style.opacity = '0';
                setTimeout(function () {
                    mainImg.src = src;
                    mainImg.style.opacity = '1';
                }, 200);
                document.querySelectorAll('.founder-thumb').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
    })();

    // ── Mega menu
    (function () {
        const megaItem = document.querySelector('.mega-item');
        const megaMenu = megaItem ? megaItem.querySelector('.mega-menu') : null;
        let closeTimer = null;

        function openMenu() {
            clearTimeout(closeTimer);
            const hdr = document.getElementById('site-header');
            if (hdr) megaMenu.style.top = hdr.getBoundingClientRect().bottom + 'px';
            megaItem.classList.add('mega-open');
        }
        function scheduleClose() {
            closeTimer = setTimeout(function () {
                megaItem.classList.remove('mega-open');
            }, 120);
        }

        if (megaItem && megaMenu) {
            megaItem.querySelector('.mega-toggle').addEventListener('mouseenter', openMenu);
            megaMenu.addEventListener('mouseenter', openMenu);
            megaItem.querySelector('.mega-toggle').addEventListener('mouseleave', scheduleClose);
            megaMenu.addEventListener('mouseleave', scheduleClose);
        }

        document.querySelectorAll('.mega-cat').forEach(function (cat) {
            cat.addEventListener('mouseenter', function () {
                const key = this.dataset.cat;
                this.closest('.mega-menu__inner').querySelectorAll('.mega-cat').forEach(c => c.classList.remove('active'));
                this.classList.add('active');
                this.closest('.mega-menu__inner').querySelectorAll('.mega-panel').forEach(p => p.classList.remove('active'));
                const panel = this.closest('.mega-menu__inner').querySelector('[data-panel="' + key + '"]');
                if (panel) panel.classList.add('active');
            });
        });
    })();

    // ── Jamoa a'zosi profillari (karta bosilganda ochiladi)
    (function () {
        const map = {
            dariaCard    : 'lawyerDariaModal'
        };
        Object.keys(map).forEach(function (cardId) {
            const card  = document.getElementById(cardId);
            const modal = document.getElementById(map[cardId]);
            if (!card || !modal) return;

            function openProfile() {
                modal.classList.add('open');
                modal.querySelector('.info-modal__body').scrollTop = 0;
                document.body.style.overflow = 'hidden';
            }

            card.addEventListener('click', openProfile);
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProfile(); }
            });
            // Ijtimoiy tugmalar bosilganda modal ochilmasin
            card.querySelectorAll('.team-card__social a').forEach(function (a) {
                a.addEventListener('click', function (e) { e.stopPropagation(); });
            });
        });
        // Yopish (.info-modal__back) va Escape allaqachon umumiy logikada ulangan
    })();

    // ── Burger / mobil menyu (Bootstrap'ga bog'liq emas)
    (function () {
        const toggler = document.getElementById('mobileMenuToggle');
        const menu    = document.getElementById('mobileMenu');
        if (!toggler || !menu) return;

        function setOpen(open) {
            menu.classList.toggle('show', open);
            toggler.setAttribute('aria-expanded', open ? 'true' : 'false');
        }

        toggler.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            setOpen(!menu.classList.contains('show'));
        });

        // Menyu ichidagi havola bosilganda yopish
        menu.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () { setOpen(false); });
        });

        // Tashqariga bosilganda yopish
        document.addEventListener('click', function (e) {
            if (menu.classList.contains('show') &&
                !menu.contains(e.target) &&
                !toggler.contains(e.target)) {
                setOpen(false);
            }
        });

        // Escape klavishi
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setOpen(false);
        });
    })();

})();
