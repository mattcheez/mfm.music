/* MyFriendMatt — v12: About photograph. Carousel behavior remains in carousel.js. */
(function () {
  'use strict';
  var photo = document.querySelector('[data-photo-reveal]');
  if (!photo || !window.IntersectionObserver || !window.matchMedia) return;
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var img = photo.querySelector('img');
  if (!img || motion.matches) return;
  var finished = false;
  var observer = new IntersectionObserver(function (entries) {
    if (!entries.some(function (entry) { return entry.isIntersecting && entry.intersectionRatio >= 0.2; })) return;
    observer.disconnect();
    if (img.complete) reveal();
    else {
      img.addEventListener('load', reveal, { once: true });
      img.addEventListener('error', reveal, { once: true });
    }
  }, { threshold: 0.2 });
  function reveal() {
    if (finished) return;
    finished = true;
    observer.disconnect();
    photo.classList.remove('is-waiting');
    if (img.naturalWidth && !motion.matches) photo.classList.add('is-developing');
  }
  function reduceMotion(event) {
    if (!event.matches) return;
    finished = true;
    observer.disconnect();
    photo.classList.remove('is-waiting', 'is-developing');
  }
  if (motion.addEventListener) motion.addEventListener('change', reduceMotion);
  else if (motion.addListener) motion.addListener(reduceMotion);
  photo.classList.add('is-waiting');
  observer.observe(photo);
})();
