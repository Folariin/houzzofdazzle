/* Review navigation shared by all concept pages.
   Prototype chrome only: lets reviewers step between concepts.
   Not part of any concept's design. */
(function () {
  var concepts = [
    ['01-champagne-hour', 'Champagne Hour'],
    ['02-colour-story', 'Colour Story'],
    ['03-occasions-issue', 'The Occasions Issue'],
    ['04-soft-bloom', 'Soft Bloom'],
    ['05-studio-form', 'Studio Form'],
    ['06-the-invitation', 'The Invitation'],
    ['07-garden-room', 'Garden Room'],
    ['08-pop-and-poise', 'Pop & Poise'],
    ['09-curtain-call', 'Curtain Call'],
    ['10-the-detail', 'The Detail']
  ];
  var file = location.pathname.split('/').pop().replace('.html', '');
  var i = concepts.findIndex(function (c) { return c[0] === file; });
  if (i < 0) return;
  var prev = concepts[(i + concepts.length - 1) % concepts.length];
  var next = concepts[(i + 1) % concepts.length];

  var css =
    '.rb{position:fixed;left:12px;bottom:12px;z-index:2147483000;display:flex;align-items:center;gap:2px;' +
    'font:500 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.01em;' +
    'background:rgba(18,18,20,.88);color:#f4f2ee;border-radius:999px;padding:4px;' +
    'box-shadow:0 6px 24px rgba(0,0,0,.25);-webkit-font-smoothing:antialiased}' +
    '.rb a,.rb button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 10px;border-radius:999px;color:inherit}' +
    '.rb a:hover,.rb button:hover{background:rgba(255,255,255,.12)}' +
    '.rb a:focus-visible,.rb button:focus-visible{outline:2px solid #fff;outline-offset:1px}' +
    '.rb .rb-n{opacity:.7;padding:0 4px;font-variant-numeric:tabular-nums}' +
    '.rb svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.rb-x{display:contents}.rb.is-min .rb-x{display:none}.rb:not(.is-min) .rb-open{display:none}' +
    '@media (max-width:520px){.rb .rb-label{display:none}}' +
    '@media print{.rb{display:none}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var chev = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var bar = document.createElement('nav');
  bar.className = 'rb';
  bar.setAttribute('aria-label', 'Concept review navigation');
  bar.innerHTML =
    '<span class="rb-x">' +
    '<a href="' + prev[0] + '.html" title="Previous: ' + prev[1] + '" aria-label="Previous concept: ' + prev[1] + '">' + chev('M15 18l-6-6 6-6') + '</a>' +
    '<span class="rb-n">' + String(i + 1).padStart(2, '0') + ' / ' + concepts.length + '</span>' +
    '<a href="' + next[0] + '.html" title="Next: ' + next[1] + '" aria-label="Next concept: ' + next[1] + '">' + chev('M9 18l6-6-6-6') + '</a>' +
    '<a href="../index.html">' + chev('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z') + '<span class="rb-label">All concepts</span></a>' +
    '<button type="button" class="rb-hide" aria-label="Minimise review bar">' + chev('M18 6L6 18M6 6l12 12') + '</button>' +
    '</span>' +
    '<button type="button" class="rb-open" aria-label="Show review bar">' + chev('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z') + '</button>';

  function setMin(min) {
    bar.classList.toggle('is-min', min);
    try { localStorage.setItem('hod-rb-min', min ? '1' : '0'); } catch (e) {}
  }
  var startMin = false;
  try { startMin = localStorage.getItem('hod-rb-min') === '1'; } catch (e) {}
  if (startMin) bar.classList.add('is-min');
  bar.querySelector('.rb-hide').addEventListener('click', function () { setMin(true); });
  bar.querySelector('.rb-open').addEventListener('click', function () { setMin(false); });
  document.body.appendChild(bar);
})();
