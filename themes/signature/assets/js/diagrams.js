// Draws Mermaid diagrams in the site colours, and redraws them when the theme changes.
(function () {
  if (!window.mermaid) return;
  var nodes = [].slice.call(document.querySelectorAll("pre.mermaid"));
  var source = nodes.map(function (n) { return n.innerHTML; }); // innerHTML keeps the <br> tags inside labels
  var root = document.documentElement;
  var drawn = null, queue = Promise.resolve();

  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function draw() {
    var d = isDark();
    if (d === drawn) return;
    drawn = d;
    var ink = d ? "#FFFFFF" : "#000000", well = d ? "#262421" : "#F2EDE2", tile = d ? "#181715" : "#FFFFFF";
    var line = d ? "#9A9184" : "#9A9184", pop = d ? "#EBA08F" : "#A23325";
    mermaid.initialize({
      startOnLoad: false, theme: "base",
      themeVariables: {
        darkMode: d, fontFamily: "'DM Sans', sans-serif", fontSize: "14px", background: tile,
        primaryColor: well, primaryBorderColor: line, primaryTextColor: ink, textColor: ink, titleColor: ink,
        secondaryColor: well, secondaryBorderColor: line, tertiaryColor: tile, tertiaryBorderColor: line,
        lineColor: pop, clusterBkg: tile, clusterBorder: line, edgeLabelBackground: tile, nodeBorder: line, mainBkg: well,
        actorBkg: well, actorBorder: line, actorTextColor: ink, signalColor: ink, signalTextColor: ink, sequenceNumberColor: tile,
        noteBkgColor: pop, noteTextColor: d ? "#000000" : "#FFFFFF", noteBorderColor: pop, labelBoxBkgColor: well, labelTextColor: ink, loopTextColor: ink
      }
    });
    nodes.forEach(function (n, i) { n.removeAttribute("data-processed"); n.innerHTML = source[i]; });
    return mermaid.run({ nodes: nodes });
  }
  function request() { queue = queue.then(draw).catch(function (e) { console.error(e); }); }
  (document.fonts ? document.fonts.load("14px 'DM Sans'").catch(function () {}) : Promise.resolve()).then(request);
  document.addEventListener("themechange", request);
})();
