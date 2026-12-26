// Lesson questions: pick an answer, see if it was right and why.
document.querySelectorAll('.lq').forEach(function (q) { q.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var ok = b.dataset.k === q.dataset.r, w = q.querySelector('.why');
  q.querySelectorAll('button').forEach(function (x) { x.classList.toggle('right', x.dataset.k === q.dataset.r); x.classList.toggle('wrong', x === b && !ok); x.setAttribute('aria-pressed', x === b); });
  w.hidden = false; w.className = 'why ' + (ok ? 'y' : 'n'); w.firstChild.textContent = ok ? 'Right.' : 'Not quite.'; }); });
