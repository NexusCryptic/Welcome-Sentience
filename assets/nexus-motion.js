(function () {
'use strict';
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var coarse = window.matchMedia('(pointer: coarse)').matches;
var key = 'nx-visits:' + (location.pathname || '/');
var visits = 1;
try { visits = Number(localStorage.getItem(key) || 0) + 1; localStorage.setItem(key, String(visits)); } catch (e) {}
var seed = (Date.now() ^ Math.floor(Math.random() * 4294967295)) >>> 0;

var progress = document.createElement('div');
progress.id = 'nx-progress';
document.body.appendChild(progress);
var field = document.createElement('canvas');
field.id = 'nx-field';
document.body.insertBefore(field, document.body.firstChild);
var cursor = document.createElement('div');
cursor.id = 'nx-cursor';
document.body.appendChild(cursor);
['left', 'right'].forEach(function (side) {
  var edge = document.createElement('i');
  edge.className = 'nx-side-glow ' + side;
  document.body.appendChild(edge);
});

function updateProgress() {
  var max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

if (!coarse && !reduced) {
  document.body.classList.add('nx-pointer');
  var mx = -100, my = -100, cx = -100, cy = -100;
  window.addEventListener('pointermove', function (event) { mx = event.clientX; my = event.clientY; }, { passive: true });
  function follow() {
    cx += (mx - cx) * 0.22;
    cy += (my - cy) * 0.22;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
    window.requestAnimationFrame(follow);
  }
  follow();
}

var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
if (sections.length > 1 && window.IntersectionObserver) {
  var nav = document.createElement('nav');
  nav.className = 'nx-rail';
  nav.setAttribute('aria-label', 'Page sections');
  sections.forEach(function (section) {
    var link = document.createElement('a');
    link.href = '#' + section.id;
    link.title = section.id.replace(/-/g, ' ');
    link.setAttribute('aria-label', 'Go to ' + link.title);
    nav.appendChild(link);
  });
  document.body.appendChild(nav);
  var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      nav.querySelectorAll('a').forEach(function (link) { link.removeAttribute('aria-current'); });
      var active = nav.querySelector('a[href="#' + entry.target.id + '"]');
      if (active) active.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-35% 0px -50% 0px' });
  sections.forEach(function (section) { navObserver.observe(section); });
}

if (!reduced && window.IntersectionObserver) {
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('nx-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('section, .card, .event, .node').forEach(function (element) {
    element.classList.add('nx-reveal');
    revealObserver.observe(element);
  });
}

var sceneNames = ['ORBITAL BLOOM', 'MEMORY TIDE', 'CHROMATIC SINGULARITY', 'LATTICE AWAKENING', 'AETHER CURRENT'];
var sceneCopy = [
  'A rotating field of connected systems.',
  'Signals gather, resolve, and become a navigable record.',
  'A page-specific visual field, regenerated on each visit.',
  'Independent nodes converge into a shared topology.',
  'The margins become a living instrument panel.'
];
var hero = document.querySelector('main .hero');
if (hero) {
  var box = document.createElement('section');
  box.className = 'nx-scene';
  box.setAttribute('aria-label', 'Generated ambient motion scene');
  box.innerHTML = '<canvas aria-hidden="true"></canvas><div class="nx-scene-copy"><div><strong></strong><span></span></div><small></small></div>';
  var choice = seed % sceneNames.length;
  box.querySelector('strong').textContent = sceneNames[choice];
  box.querySelector('span').textContent = sceneCopy[choice];
  box.querySelector('small').textContent = 'LOCAL VISIT ' + visits + ' · NODE ' + (seed % 997);
  hero.parentNode.insertBefore(box, hero.nextSibling);

  var sceneCanvas = box.querySelector('canvas');
  var sceneContext = sceneCanvas.getContext('2d');
  var sw = 0, sh = 0, tick = 0, sceneFrame = 0, sceneActive = false;
  function sizeScene() {
    var rect = box.getBoundingClientRect();
    var ratio = Math.min(window.devicePixelRatio || 1, 1.7);
    sw = sceneCanvas.width = Math.max(1, rect.width * ratio);
    sh = sceneCanvas.height = Math.max(1, rect.height * ratio);
    sceneCanvas.style.width = rect.width + 'px';
    sceneCanvas.style.height = rect.height + 'px';
  }
  function drawScene() {
    if (!sceneActive || reduced) return;
    tick += 0.012;
    sceneContext.clearRect(0, 0, sw, sh);
    var cx = sw * 0.5, cy = sh * 0.52, radius = Math.min(sw, sh) * 0.39;
    for (var ring = 0; ring < 5; ring++) {
      sceneContext.beginPath();
      for (var i = 0; i <= 180; i++) {
        var angle = i * Math.PI / 90 + tick * (ring % 2 ? -0.6 : 0.8);
        var r = radius * (0.25 + ring * 0.18) * (1 + 0.08 * Math.sin(angle * 3 + tick + seed % 11));
        var x = cx + Math.cos(angle) * r;
        var y = cy + Math.sin(angle) * r * 0.54;
        if (i === 0) sceneContext.moveTo(x, y); else sceneContext.lineTo(x, y);
      }
      var colors = ['rgba(0,229,255,.45)', 'rgba(255,204,0,.3)', 'rgba(153,50,204,.35)'];
      sceneContext.strokeStyle = colors[ring % 3];
      sceneContext.lineWidth = Math.min(window.devicePixelRatio || 1, 1.7);
      sceneContext.stroke();
    }
    sceneFrame = window.requestAnimationFrame(drawScene);
  }
  if (window.IntersectionObserver) {
    var sceneObserver = new IntersectionObserver(function (entries) {
      sceneActive = entries[0].isIntersecting;
      if (sceneActive) drawScene(); else window.cancelAnimationFrame(sceneFrame);
    }, { threshold: 0.05 });
    sceneObserver.observe(box);
  } else { sceneActive = true; drawScene(); }
  window.addEventListener('resize', sizeScene);
  sizeScene();
}

var script = document.currentScript;
var manifest = script && script.getAttribute('data-manifest') ? script.getAttribute('data-manifest') : './data/node-state.json';
window.fetch(manifest, { cache: 'no-store' }).then(function (response) {
  return response.ok ? response.json() : null;
}).then(function (data) {
  if (!data) return;
  document.documentElement.setAttribute('data-node-rotation', String(data.rotation || 0));
  var hue = ((Number(data.rotation) || 0) * 47) % 360;
  field.style.filter = 'hue-rotate(' + hue + 'deg)';
  document.querySelectorAll('.nx-scene canvas').forEach(function (canvas) {
    canvas.style.filter = 'hue-rotate(' + hue + 'deg)';
  });
}).catch(function () {});

var footer = document.querySelector('footer');
if (footer) {
  var note = document.createElement('p');
  note.className = 'nx-visit';
  note.textContent = 'LOCAL VISIT ' + visits + ' · VISUAL SEED ' + seed.toString(16).toUpperCase();
  footer.appendChild(note);
}

if (!reduced) {
  var ambientContext = field.getContext('2d');
  var time = 0, ambientFrame = 0, fw = 0, fh = 0;
  function sizeField() {
    var ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    fw = field.width = window.innerWidth * ratio;
    fh = field.height = window.innerHeight * ratio;
  }
  function drawField() {
    time += 0.004;
    ambientContext.clearRect(0, 0, fw, fh);
    var cx = fw * 0.5, cy = fh * 0.45, radius = Math.min(fw, fh) * 0.34;
    for (var ring = 0; ring < 9; ring++) {
      ambientContext.beginPath();
      for (var j = 0; j <= 160; j++) {
        var angle = j * Math.PI / 80 + time * (ring % 2 ? -0.7 : 0.7);
        var r = radius * (ring + 1) / 9 * (0.9 + 0.1 * Math.sin(angle * (2 + ring % 4) + time));
        var x = cx + Math.cos(angle) * r;
        var y = cy + Math.sin(angle) * r * 0.6;
        if (j === 0) ambientContext.moveTo(x, y); else ambientContext.lineTo(x, y);
      }
      ambientContext.strokeStyle = ring % 3 === 0 ? 'rgba(255,204,0,.16)' : (ring % 3 === 1 ? 'rgba(0,229,255,.13)' : 'rgba(153,50,204,.14)');
      ambientContext.lineWidth = window.devicePixelRatio || 1;
      ambientContext.stroke();
    }
    ambientFrame = window.requestAnimationFrame(drawField);
  }
  sizeField();
  drawField();
  window.addEventListener('resize', sizeField);
  window.addEventListener('pagehide', function () { window.cancelAnimationFrame(ambientFrame); });
}
})();