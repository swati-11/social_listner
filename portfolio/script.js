// script.js — vanilla JS, only where something needed to move.

// Fade/slide-up sections as they enter the viewport.
(function reveal(){
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)){
    items.forEach(function(el){ el.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function(el){ io.observe(el); });
})();

// Tap a token swatch on the site-info page to copy its hex value.
(function copySwatches(){
  var swatches = document.querySelectorAll('.swatch[data-value]');
  swatches.forEach(function(btn){
    btn.addEventListener('click', function(){
      var value = btn.getAttribute('data-value');
      if (navigator.clipboard){
        navigator.clipboard.writeText(value).catch(function(){});
      }
      btn.classList.add('copied');
      setTimeout(function(){ btn.classList.remove('copied'); }, 1400);
    });
  });
})();
