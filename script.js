// ============================================
// Mobile Hamburger Menu Toggle
// ============================================
(function () {
  var nav = document.getElementById('nav');
  var hamburger = nav.querySelector('.nav-hamburger');
  var links = nav.querySelector('.nav-links');

  hamburger.addEventListener('click', function () {
    nav.classList.toggle('nav-open');
  });

  // Close menu when a nav link is clicked
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('nav-open');
    }
  });
})();
