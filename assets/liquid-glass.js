/* Displacement glass, adapted from nikdelvin/liquid-glass (MIT).
   https://github.com/nikdelvin/liquid-glass
   Browsers without backdrop-filter: url() keep the CSS blur fallback. */
(function () {
  "use strict";

  function mapUrl(height, width, radius, depth) {
    var y1 = Math.ceil((radius / height) * 15);
    var y2 = Math.floor(100 - (radius / height) * 15);
    var x1 = Math.ceil((radius / width) * 15);
    var x2 = Math.floor(100 - (radius / width) * 15);
    var innerW = Math.max(0, width - 2 * depth);
    var innerH = Math.max(0, height - 2 * depth);
    var svg = '<svg height="' + height + '" width="' + width + '" viewBox="0 0 ' + width + ' ' + height + '" xmlns="http://www.w3.org/2000/svg">' +
      "<style>.mix{mix-blend-mode:screen}</style><defs>" +
      '<linearGradient id="Y" x1="0" x2="0" y1="' + y1 + '%" y2="' + y2 + '%">' +
      '<stop offset="0%" stop-color="#0F0"/><stop offset="100%" stop-color="#000"/></linearGradient>' +
      '<linearGradient id="X" x1="' + x1 + '%" x2="' + x2 + '%" y1="0" y2="0">' +
      '<stop offset="0%" stop-color="#F00"/><stop offset="100%" stop-color="#000"/></linearGradient></defs>' +
      '<rect x="0" y="0" height="' + height + '" width="' + width + '" fill="#808080"/>' +
      '<g filter="blur(2px)">' +
      '<rect x="0" y="0" height="' + height + '" width="' + width + '" fill="#000080"/>' +
      '<rect x="0" y="0" height="' + height + '" width="' + width + '" fill="url(#Y)" class="mix"/>' +
      '<rect x="0" y="0" height="' + height + '" width="' + width + '" fill="url(#X)" class="mix"/>' +
      '<rect x="' + depth + '" y="' + depth + '" height="' + innerH + '" width="' + innerW + '" fill="#808080" rx="' + radius + '" ry="' + radius + '" filter="blur(' + depth + 'px)"/>' +
      "</g></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function filterUrl(o) {
    var href = mapUrl(o.height, o.width, o.radius, o.depth);
    var svg = '<svg height="' + o.height + '" width="' + o.width + '" viewBox="0 0 ' + o.width + ' ' + o.height + '" xmlns="http://www.w3.org/2000/svg"><defs>' +
      '<filter id="displace" color-interpolation-filters="sRGB">' +
      '<feImage x="0" y="0" height="' + o.height + '" width="' + o.width + '" href="' + href + '" result="displacementMap"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="displacementMap" scale="' + (o.strength + o.chromaticAberration * 2) + '" xChannelSelector="R" yChannelSelector="G"/>' +
      '<feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="displacedR"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="displacementMap" scale="' + (o.strength + o.chromaticAberration) + '" xChannelSelector="R" yChannelSelector="G"/>' +
      '<feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="displacedG"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="displacementMap" scale="' + o.strength + '" xChannelSelector="R" yChannelSelector="G"/>' +
      '<feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="displacedB"/>' +
      '<feBlend in="displacedR" in2="displacedG" mode="screen"/>' +
      '<feBlend in2="displacedB" mode="screen"/>' +
      "</filter></defs></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg) + "#displace";
  }

  var supportsUrl = (function () {
    var el = document.createElement("div");
    el.style.cssText = "backdrop-filter:url(#test)";
    var v = el.style.backdropFilter || "";
    return v === "url(#test)" || v === 'url("#test")';
  })();

  function pref(el, name, fallback) {
    if (el.hasAttribute(name)) {
      var n = parseFloat(el.getAttribute(name));
      if (!isNaN(n)) return n;
    }
    return fallback;
  }

  function paint(el, preset) {
    var rect = el.getBoundingClientRect();
    var width = Math.round(rect.width);
    var height = Math.round(rect.height);
    if (width < 8 || height < 8) return;
    var blur = pref(el, "data-lg-blur", preset.blur);
    var cab = pref(el, "data-lg-cab", preset.cab);
    var depth = pref(el, "data-lg-depth", preset.depth);
    var strength = pref(el, "data-lg-strength", preset.strength);
    var saturate = pref(el, "data-lg-saturate", preset.saturate);
    var bright = pref(el, "data-lg-bright", preset.bright);
    var fw = width;
    var fh = height;
    var maxEdge = 720;
    if (fw > maxEdge || fh > maxEdge) {
      var s = maxEdge / Math.max(fw, fh);
      fw = Math.max(8, Math.round(fw * s));
      fh = Math.max(8, Math.round(fh * s));
    }
    var radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, Math.min(width, height) / 2);
    radius = Math.round(radius * (fw / width));
    depth = Math.min(depth, Math.max(1, Math.floor(Math.min(fw, fh) / 5)));
    var key = fw + "x" + fh + ":" + radius + ":" + depth + ":" + strength + ":" + cab + ":" + blur + ":" + (supportsUrl ? 1 : 0);
    if (el.getAttribute("data-lg-key") === key) return;
    el.setAttribute("data-lg-key", key);
    var filter = supportsUrl
      ? "blur(" + (blur / 2) + "px) url('" + filterUrl({
        height: fh, width: fw, radius: radius, depth: depth,
        strength: strength, chromaticAberration: cab
      }) + "') blur(" + blur + "px) brightness(" + bright + ") saturate(" + saturate + ")"
      : "blur(" + Math.max(18, blur * 4) + "px) saturate(" + Math.round(saturate * 100) + "%) brightness(" + bright + ")";
    el.style.webkitBackdropFilter = filter;
    el.style.backdropFilter = filter;
  }

  var PRESETS = [
    ["#side, header.bar, #tabbar, .search-panel", { strength: 78, depth: 12, cab: 5, blur: 3, saturate: 1.6, bright: 1.08 }],
    [".book-hero, .plan-hero", { strength: 86, depth: 14, cab: 6, blur: 2, saturate: 1.45, bright: 1.1 }],
    [".phase-card, .toc, .pg, .lab-card", { strength: 46, depth: 8, cab: 3, blur: 4, saturate: 1.35, bright: 1.04 }]
  ];

  function bind(el, preset) {
    el.classList.add("liquid-glass");
    paint(el, preset);
    if (el.__lgWatch) return;
    el.__lgWatch = true;
    el.__lgPreset = preset;
    if (window.ResizeObserver) {
      new ResizeObserver(function () { paint(el, preset); }).observe(el);
    }
  }

  function refresh(root) {
    var scope = root && root.querySelectorAll ? root : document;
    PRESETS.forEach(function (row) {
      var nodes = scope.querySelectorAll(row[0]);
      for (var i = 0; i < nodes.length; i++) bind(nodes[i], row[1]);
    });
  }

  window.refreshLiquidGlass = refresh;

  function boot() {
    refresh(document);
    ["stage", "pager"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || !window.MutationObserver) return;
      new MutationObserver(function () { refresh(el); }).observe(el, { childList: true, subtree: true });
    });
    var side = document.getElementById("side");
    if (side && window.MutationObserver) {
      new MutationObserver(function () {
        requestAnimationFrame(function () { paint(side, side.__lgPreset || PRESETS[0][1]); });
      }).observe(side, { attributes: true, attributeFilter: ["class"] });
    }
    window.addEventListener("resize", function () { refresh(document); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
