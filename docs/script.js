/* ==========================================================================
   MyFriendMatt - script
   Plain JavaScript, no dependencies. The page works without it.

   What it does, for the player cards in index.html:
     1. when there are two or more cards, adds previous/next arrows and one
        dot per card, and keeps them in step with the card in view
     2. loads the player of any later card only when that card is brought
        into view (the card's .frame carries data-embed-src)
   It never starts playback. Nothing plays until the visitor presses play.
   ========================================================================== */

(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var PLAYER_PERMISSIONS = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* Put the player into a card whose frame holds an address but no iframe. */
  function loadPlayer(card) {
    var frame = card.querySelector('.frame');
    if (!frame || frame.querySelector('iframe')) { return; }
    var src = frame.getAttribute('data-embed-src');
    if (!src) { return; }
    var player = document.createElement('iframe');
    player.title = frame.getAttribute('data-embed-title') || 'music player';
    player.setAttribute('allow', PLAYER_PERMISSIONS);
    /* an address copied with autoplay switched on is switched off */
    player.src = src.replace(/auto_?play=(true|1)/gi, function (match) {
      return match.split('=')[0] + '=false';
    });
    frame.appendChild(player);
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
    var list = root.querySelector('.cards');
    var controls = root.querySelector('.carousel-controls');
    if (!list || !controls || root.getAttribute('data-carousel') === 'ready') { return; }
    root.setAttribute('data-carousel', 'ready');

    var cards = Array.prototype.slice.call(list.children);
    if (cards.length < 2) { return; }   /* one card: nothing to navigate */

    var current = 0;
    var dots = [];

    function labelOf(card, index) {
      var label = card.querySelector('.card-label');
      var text = label ? label.textContent.replace(/\s+/g, ' ').trim() : '';
      return text || ('player ' + (index + 1));
    }

    function show(index) {
      if (index < 0 || index >= cards.length) { return; }
      loadPlayer(cards[index]);
      var left = cards[index].offsetLeft - cards[0].offsetLeft;
      if (typeof list.scrollTo === 'function') {
        list.scrollTo({ left: left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        list.scrollLeft = left;
      }
    }

    function makeButton(className, label, onClick) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = className;
      button.setAttribute('aria-label', label);
      button.addEventListener('click', onClick);
      controls.appendChild(button);
      return button;
    }

    var previous = makeButton('carousel-arrow', 'previous player', function () { show(current - 1); });
    previous.appendChild(chevron('previous'));
    cards.forEach(function (card, index) {
      dots.push(makeButton('carousel-dot', 'show ' + labelOf(card, index), function () { show(index); }));
    });
    var next = makeButton('carousel-arrow', 'next player', function () { show(current + 1); });
    next.appendChild(chevron('next'));

    function markCurrent(index) {
      current = index;
      dots.forEach(function (dot, n) {
        if (n === index) { dot.setAttribute('aria-current', 'true'); } else { dot.removeAttribute('aria-current'); }
      });
      previous.disabled = (index === 0);
      next.disabled = (index === cards.length - 1);
    }

    /* the scroller becomes a keyboard stop so the arrow keys can move it */
    list.setAttribute('tabindex', '0');
    list.setAttribute('role', 'group');
    list.setAttribute('aria-label', 'players, scroll sideways for more');
    root.setAttribute('role', 'group');
    root.setAttribute('aria-roledescription', 'carousel');
    root.setAttribute('aria-label', 'players');

    controls.hidden = false;
    markCurrent(0);

    if ('IntersectionObserver' in window) {
      var watcher = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) { loadPlayer(entry.target); }
          if (entry.intersectionRatio >= 0.6) { markCurrent(cards.indexOf(entry.target)); }
        });
      }, { root: list, threshold: [0.25, 0.6] });
      cards.forEach(function (card) { watcher.observe(card); });
    } else {
      cards.forEach(loadPlayer);
    }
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
