(function () {
  'use strict';

  // ——— Service video cards: play/pause in place ———
  var cards = document.querySelectorAll('.sc-card');

  cards.forEach(function (card) {
    var video = card.querySelector('video');

    function toggle() {
      if (!video) return;

      if (video.paused) {
        // Pause any other playing card first
        cards.forEach(function (other) {
          var otherVideo = other.querySelector('video');
          if (otherVideo && !otherVideo.paused) {
            otherVideo.pause();
            other.classList.remove('playing');
          }
        });
        video.play();
        card.classList.add('playing');
      } else {
        video.pause();
        card.classList.remove('playing');
      }
    }

    card.addEventListener('click', toggle);

    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });

    if (video) {
      video.addEventListener('ended', function () {
        card.classList.remove('playing');
      });
    }
  });

  // ——— Smooth anchor scroll with header offset ———
  var headerHeight = document.querySelector('header')
    ? document.querySelector('header').offsetHeight
    : 60;

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

})();
