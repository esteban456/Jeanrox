/* ==========================================================
   METAMORPHOSIS — INTERACCIONES DEL SITIO
   Navegación tipo app, reveals, scrollspy y FAQ.
   ========================================================== */

(function () {
    'use strict';

    // Solo ocultamos los bloques animados si el JS está disponible.
    document.documentElement.classList.add('js');

    var S = window.SITE || {};
    var $ = function (selector, root) { return (root || document).querySelector(selector); };
    var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
    var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
    var finePointer = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : false;

    /* ------------------------------------------------------
       MARCA Y WHATSAPP
    ------------------------------------------------------ */
    function initBrand() {
        if (!S.brand) return;

        $$('[data-brand]').forEach(function (el) {
            el.textContent = S.brand.join('');
        });

        $$('[data-brand-mark]').forEach(function (el) {
            el.textContent = S.brand[0].charAt(0);
        });

        var titleBrand = S.brand.join('');
        titleBrand = titleBrand.charAt(0).toUpperCase() + titleBrand.slice(1).toLowerCase();
        if (document.title.indexOf('Metamorphosis') !== -1) {
            document.title = document.title.replace('Metamorphosis', titleBrand);
        }

        $$('[data-wa]').forEach(function (link) {
            var msg = link.getAttribute('data-wa-text') || 'Hola, quiero información sobre los programas de Metamorphosis.';
            link.href = 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(msg);
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        });
    }

    /* ------------------------------------------------------
       HEADER
    ------------------------------------------------------ */
    function initHeader() {
        var header = $('.app-header');
        if (!header) return;

        var update = function () {
            header.classList.toggle('is-scrolled', window.scrollY > 12);
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
    }

    /* ------------------------------------------------------
       REVEAL / ANIMACIONES AL ENTRAR EN PANTALLA
    ------------------------------------------------------ */
    function initReveal() {
        var targets = $$('[data-reveal]');

        if (!targets.length) return;

        if (!('IntersectionObserver' in window)) {
            targets.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -8% 0px'
        });

        targets.forEach(function (el) { observer.observe(el); });
    }

    /* ------------------------------------------------------
       PROGRESO DE LECTURA
    ------------------------------------------------------ */
    function initScrollProgress() {
        if ($('.m-scroll-progress')) return;

        var bar = document.createElement('div');
        bar.className = 'm-scroll-progress';
        bar.setAttribute('aria-hidden', 'true');
        bar.innerHTML = '<span></span>';
        document.body.appendChild(bar);

        var fill = bar.firstChild;
        var ticking = false;

        var update = function () {
            ticking = false;
            var max = document.documentElement.scrollHeight - window.innerHeight;
            var progress = max > 0 ? (window.pageYOffset || window.scrollY || 0) / max : 0;
            progress = Math.max(0, Math.min(1, progress));
            fill.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
        };

        var request = function () {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(update);
        };

        window.addEventListener('scroll', request, { passive: true });
        window.addEventListener('resize', request, { passive: true });
        window.addEventListener('load', request);
        update();
    }

    /* ------------------------------------------------------
       PARALLAX DEL RETRATO
    ------------------------------------------------------ */
    function initParallax() {
        if (reduceMotion || window.innerWidth < 768) return;

        var portrait = $('.m-portrait');
        if (!portrait) return;

        var ticking = false;

        var update = function () {
            ticking = false;
            var rect = portrait.getBoundingClientRect();
            var viewport = window.innerHeight || 1;

            if (rect.bottom < -240 || rect.top > viewport + 240) return;

            var progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
            var shift = Math.max(-20, Math.min(20, progress * 30));
            portrait.style.setProperty('--portrait-shift', shift.toFixed(2) + 'px');
        };

        var request = function () {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(update);
        };

        window.addEventListener('scroll', request, { passive: true });
        window.addEventListener('resize', function () {
            if (window.innerWidth < 768) {
                portrait.style.removeProperty('--portrait-shift');
            } else {
                request();
            }
        }, { passive: true });

        update();
    }

    /* ------------------------------------------------------
       TILT 3D EN TARJETAS
    ------------------------------------------------------ */
    function initTilt() {
        if (reduceMotion || !finePointer) return;

        var cards = $$('.m-method-card, .m-plan, .m-case');

        cards.forEach(function (card) {
            var frame = null;
            var lastEvent = null;

            var reset = function () {
                card.style.setProperty('--tilt-x', '0deg');
                card.style.setProperty('--tilt-y', '0deg');
                card.style.setProperty('--glow-x', '50%');
                card.style.setProperty('--glow-y', '50%');
            };

            card.addEventListener('pointermove', function (event) {
                lastEvent = event;
                if (frame) return;

                frame = window.requestAnimationFrame(function () {
                    frame = null;
                    if (!lastEvent) return;

                    var rect = card.getBoundingClientRect();
                    if (!rect.width || !rect.height) return;

                    var x = (lastEvent.clientX - rect.left) / rect.width;
                    var y = (lastEvent.clientY - rect.top) / rect.height;

                    card.style.setProperty('--tilt-x', ((0.5 - y) * 3.5).toFixed(2) + 'deg');
                    card.style.setProperty('--tilt-y', ((x - 0.5) * 4.5).toFixed(2) + 'deg');
                    card.style.setProperty('--glow-x', (x * 100).toFixed(1) + '%');
                    card.style.setProperty('--glow-y', (y * 100).toFixed(1) + '%');
                });
            });

            card.addEventListener('pointerleave', reset);
            card.addEventListener('pointercancel', reset);
        });
    }

    /* ------------------------------------------------------
       LUZ QUE SIGUE EL CURSOR
    ------------------------------------------------------ */
    function initPointerGlow() {
        if (reduceMotion || !finePointer || $('.m-pointer-glow')) return;

        var glow = document.createElement('div');
        glow.className = 'm-pointer-glow';
        glow.setAttribute('aria-hidden', 'true');
        document.body.appendChild(glow);

        var frame = null;
        var x = -1000;
        var y = -1000;

        var paint = function () {
            frame = null;
            glow.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
        };

        window.addEventListener('pointermove', function (event) {
            x = event.clientX;
            y = event.clientY;
            glow.classList.add('is-on');
            if (!frame) frame = window.requestAnimationFrame(paint);
        }, { passive: true });

        document.addEventListener('pointerleave', function () {
            glow.classList.remove('is-on');
        });
    }

    /* ------------------------------------------------------
       CONTADOR DE PUNTUACIONES DEL ANÁLISIS
    ------------------------------------------------------ */
    function initScoreCount() {
        var analysis = $('.m-analysis');
        if (!analysis || reduceMotion || !('IntersectionObserver' in window)) return;

        var values = $$('.m-score-head b', analysis);
        if (!values.length) return;

        var played = false;

        var animate = function () {
            if (played) return;
            played = true;

            values.forEach(function (el) {
                var original = el.textContent.trim();
                var match = original.match(/(\d+(?:[.,]\d+)?)/);
                if (!match) return;

                var raw = match[1].replace(',', '.');
                var target = parseFloat(raw);
                var decimals = raw.indexOf('.') === -1 ? 0 : raw.split('.')[1].length;
                var suffix = original.slice(match.index + match[1].length);
                var start = 0;
                var duration = 900;

                var tick = function (now) {
                    if (!start) start = now;
                    var progress = Math.min((now - start) / duration, 1);
                    var eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = (target * eased).toFixed(decimals) + suffix;
                    if (progress < 1) window.requestAnimationFrame(tick);
                };

                window.requestAnimationFrame(tick);
            });
        };

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                animate();
                observer.disconnect();
            });
        }, { threshold: 0.35 });

        observer.observe(analysis);
    }

    /* ------------------------------------------------------
       SCROLLSPY — barra inferior y navegación superior
    ------------------------------------------------------ */
    function initScrollSpy() {
        var links = $$('[data-spy]');
        if (!links.length || !('IntersectionObserver' in window)) return;

        var sections = [];
        links.forEach(function (link) {
            var id = (link.getAttribute('href') || '').replace('#', '');
            var section = id ? document.getElementById(id) : null;
            if (section && sections.indexOf(section) === -1) sections.push(section);
        });

        var setActive = function (id) {
            links.forEach(function (link) {
                var active = link.getAttribute('href') === '#' + id;
                link.classList.toggle('is-active', active);
                if (active) link.setAttribute('aria-current', 'page');
                else link.removeAttribute('aria-current');
            });
        };

        var observer = new IntersectionObserver(function (entries) {
            var visible = entries
                .filter(function (entry) { return entry.isIntersecting; })
                .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });

            if (visible.length) setActive(visible[0].target.id);
        }, {
            rootMargin: '-42% 0px -48% 0px',
            threshold: [0, 0.15, 0.4, 0.75]
        });

        sections.forEach(function (section) { observer.observe(section); });
    }

    /* ------------------------------------------------------
       AÑO DEL FOOTER
    ------------------------------------------------------ */
    function initYear() {
        $$('[data-year]').forEach(function (el) {
            el.textContent = String(new Date().getFullYear());
        });
    }

    /* ------------------------------------------------------
       INICIO
    ------------------------------------------------------ */
    function boot() {
        initBrand();
        initHeader();
        initReveal();
        initScrollProgress();
        initParallax();
        initTilt();
        initPointerGlow();
        initScoreCount();
        initScrollSpy();
        initYear();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
