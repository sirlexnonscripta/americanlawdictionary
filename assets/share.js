(function(){
  if (navigator.share) document.documentElement.classList.add('can-share');
  document.addEventListener('click', function(ev){
    var b = ev.target.closest('.sh-copy, .sh-native');
    if (!b) return;
    var box = b.closest('.share'); if (!box) return;
    var url = box.getAttribute('data-url'), title = box.getAttribute('data-title');
    if (b.classList.contains('sh-native')) {
      navigator.share({title: title, url: url}).catch(function(){});
      return;
    }
    var done = function(){ var t = b.textContent; b.textContent = 'Link copied'; setTimeout(function(){ b.textContent = t; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, function(){ window.prompt('Copy this link:', url); });
    } else { window.prompt('Copy this link:', url); }
  });
})();
