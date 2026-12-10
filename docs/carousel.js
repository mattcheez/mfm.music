/* MyFriendMatt — v9 */

/* ==========================================================================
   MyFriendMatt - script
   Plain JavaScript, no dependencies. The page works without it: the cards
   still scroll sideways and every player still plays.

   What it does, for the listening carousel in index.html:
     1. adds one dot per card, a count and previous/next arrows, and keeps
        them in step with the card in view
     2. keeps the heading above the carousel in step too: its small line
        and its title name the card in view
     3. keeps one player going at a time: when the visitor clicks into a
        second player, the first is reset
   It never moves the carousel by itself and never starts playback.
   ========================================================================== */

(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var HUE_PROPERTIES = ['--hue', '--on-hue', '--visible-hue'];

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function chevron(direction) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 18 18');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', direction === 'previous' ? 'M11.5 3.5 6 9l5.5 5.5' : 'M6.5 3.5 12 9l-5.5 5.5');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.75');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }

  function setUpCarousel(root) {
    var list = root.querySelector('.slides');
    var controls = root.querySelector('.carousel-controls');
    if (!list || !controls || root.getAttribute('data-carousel') === 'ready') { return; }

    var slides = Array.prototype.slice.call(list.children);
    if (!slides.length) { return; }
    root.setAttribute('data-carousel', 'ready');

    function nameOf(slide) {
      return slide.getAttribute('data-name') || 'this platform';
    }

    function titleOf(slide) {
      return slide.getAttribute('data-title') || '';
    }


    /* ---- the heading above the carousel names the card in view ---- */

    var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
                  'August', 'September', 'October', 'November', 'December'];
    var home = (root.closest && root.closest('section')) || document;
    var nowLabel = home.querySelector('[data-now="label"]');
    var nowTitle = home.querySelector('[data-now="title"]');
    var shownTitle = null;

    /* 2026-09-18 becomes September 18, 2026 */
    function dateText(iso) {
      var parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
      return parts && MONTHS[parts[2] - 1] ? MONTHS[parts[2] - 1] + ' ' + Number(parts[3]) + ', ' + parts[1] : '';
    }

    /* Every card's title is laid in the same spot, unseen, under the one on
       show. The heading is then as tall as the tallest title at any width,
       and nothing below it moves when the title changes. */
    if (nowTitle) {
      shownTitle = document.createElement('span');
      shownTitle.textContent = nowTitle.textContent;
      nowTitle.textContent = '';
      nowTitle.appendChild(shownTitle);
      slides.forEach(function (slide) {
        var space = document.createElement('span');
        space.className = 'title-space';
        space.setAttribute('aria-hidden', 'true');
        space.textContent = titleOf(slide);
        nowTitle.appendChild(space);
      });
      nowTitle.classList.add('follows');
    }

    function announce(slide) {
      if (nowLabel && slide.getAttribute('data-label')) { nowLabel.textContent = slide.getAttribute('data-label'); }
      if (shownTitle && titleOf(slide)) { shownTitle.textContent = titleOf(slide); }
      /* the date line is optional, and stays empty on a card with no date */
      var line = home.querySelector('[data-now="date"]');
      if (line) {
        var iso = slide.getAttribute('data-date') || '';
        var time = line.querySelector('time') || line.appendChild(document.createElement('time'));
        time.textContent = dateText(iso);
        if (iso) { time.setAttribute('datetime', iso); } else { time.removeAttribute('datetime'); }
      }
    }


    /* ---- one player at a time ----
       A page cannot see inside a platform's player, so it cannot tell when
       play is pressed. It can tell which player the visitor last clicked
       into. When that changes, the player clicked into before is swapped
       for a fresh copy of itself, which stops it. Moving the carousel
       changes nothing: a player keeps going until another one is clicked
       into. */

    var engaged = null;

    setInterval(function () {
      var frame = document.activeElement;
      if (!frame || frame.tagName !== 'IFRAME' || frame === engaged || !list.contains(frame)) { return; }
      if (engaged && engaged.parentNode) { engaged.parentNode.replaceChild(engaged.cloneNode(false), engaged); }
      engaged = frame;
    }, 400);


    /* ---- carousel: manual only, no timers that move it ---- */

    var current = 0;
    var dots = [];
    var previous = null;
    var next = null;
    var count = null;
    var settling = -1;      /* the slide a press is still scrolling towards */
    var settleTimer = 0;
    var frameRequest = 0;

    function show(index) {
      current = index;
      slides.forEach(function (slide, n) {
        if (n === index) { slide.classList.add('is-on'); } else { slide.classList.remove('is-on'); }
      });
      dots.forEach(function (dot, n) {
        if (n === index) { dot.setAttribute('aria-current', 'true'); } else { dot.removeAttribute('aria-current'); }
      });
      if (previous) { previous.disabled = (index === 0); }
      if (next) { next.disabled = (index === slides.length - 1); }
      if (count) { count.textContent = (index + 1) + ' / ' + slides.length; }
      announce(slides[index]);
    }

    show(0);
    if (slides.length < 2) { return; }   /* one slide: nothing to navigate */

    function go(index, jump) {
      index = Math.max(0, Math.min(slides.length - 1, index));
      settling = index;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(function () { settling = -1; }, 800);
      var left = slides[index].offsetLeft - slides[0].offsetLeft;
      var behavior = (jump || prefersReducedMotion()) ? 'auto' : 'smooth';
      if (typeof list.scrollTo === 'function') {
        list.scrollTo({ left: left, behavior: behavior });
      } else {
        list.scrollLeft = left;
      }
      show(index);
    }

    /* which slide the scroller is resting on, or passing */
    function nearest() {
      var furthest = list.scrollWidth - list.clientWidth;
      if (furthest > 0 && list.scrollLeft >= furthest - 2) { return slides.length - 1; }
      var best = 0;
      var gap = Infinity;
      slides.forEach(function (slide, n) {
        var distance = Math.abs((slide.offsetLeft - slides[0].offsetLeft) - list.scrollLeft);
        if (distance < gap) { gap = distance; best = n; }
      });
      return best;
    }

    function makeButton(parent, className, label, onClick) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = className;
      button.setAttribute('aria-label', label);
      button.addEventListener('click', onClick);
      parent.appendChild(button);
      return button;
    }

    var dotList = document.createElement('ol');
    dotList.className = 'carousel-dots';
    slides.forEach(function (slide, index) {
      var item = document.createElement('li');
      var name = nameOf(slide);
      var dot = makeButton(item, 'carousel-dot', 'go to card ' + (index + 1) + ', ' + name, function () { go(index); });
      HUE_PROPERTIES.forEach(function (property) {
        var value = slide.style.getPropertyValue(property);
        if (value) { dot.style.setProperty(property, value); }
      });
      var text = document.createElement('span');
      text.textContent = name;
      dot.appendChild(text);
      dotList.appendChild(item);
      dots.push(dot);
    });
    controls.appendChild(dotList);

    count = document.createElement('span');
    count.className = 'carousel-count';
    count.setAttribute('aria-live', 'polite');
    controls.appendChild(count);

    previous = makeButton(controls, 'carousel-arrow', 'previous card', function () { go(current - 1); });
    previous.appendChild(chevron('previous'));
    next = makeButton(controls, 'carousel-arrow', 'next card', function () { go(current + 1); });
    next.appendChild(chevron('next'));

    list.addEventListener('scroll', function () {
      if (frameRequest) { return; }
      frameRequest = requestAnimationFrame(function () {
        frameRequest = 0;
        var best = nearest();
        if (settling > -1) {
          if (best === settling) { settling = -1; }
          return;
        }
        if (best !== current) { show(best); }
      });
    }, { passive: true });

    /* left and right arrow keys, while the keyboard is inside the carousel */
    root.addEventListener('keydown', function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) { return; }
      if (event.key === 'ArrowLeft') { event.preventDefault(); go(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); go(current + 1); }
      /* Home and End, only from the scroller itself, so they still move the
         page from anywhere else */
      if (event.target !== list) { return; }
      if (event.key === 'Home') { event.preventDefault(); go(0); }
      if (event.key === 'End') { event.preventDefault(); go(slides.length - 1); }
    });

    /* keep the slide in view lined up when the width changes; phones also
       fire resize as their toolbars slide away, which changes nothing here */
    var lastWidth = list.clientWidth;
    window.addEventListener('resize', function () {
      if (list.clientWidth === lastWidth) { return; }
      lastWidth = list.clientWidth;
      go(current, true);
    });

    /* the scroller is a keyboard stop, so the arrow keys work from it */
    list.setAttribute('tabindex', '0');
    list.setAttribute('aria-label', 'players, ' + slides.length + ' cards');
    root.setAttribute('role', 'group');
    root.setAttribute('aria-roledescription', 'carousel');
    root.setAttribute('aria-label', 'listening carousel');

    controls.hidden = false;
    show(0);
  }

  function start() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-carousel]'), setUpCarousel);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
  