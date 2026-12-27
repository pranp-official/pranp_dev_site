// Marks the section being read in the "On this page" list.
(function () {
  var links = [].slice.call(document.querySelectorAll(".toc a"));
  if (!links.length) return;
  var heads = links.map(function (a) { return document.getElementById(decodeURIComponent(a.hash.slice(1))); });
  var queued = false;
  function mark() {
    queued = false;
    var here = 0;
    heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top < 140) here = i; });
    links.forEach(function (a, i) { a.classList.toggle("is-here", i === here); });
  }
  addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
})();
