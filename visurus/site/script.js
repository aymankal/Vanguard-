(function () {
  document.documentElement.classList.remove('no-js');

  // Mobile navigation
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Preselect the contact form audience from ?interest= (keeps old Vanguard Ventures deep links working)
  var params = new URLSearchParams(window.location.search);
  var interest = params.get('interest');
  var audience = document.getElementById('audience');
  if (interest && audience) {
    var wanted = interest.toLowerCase();
    for (var i = 0; i < audience.options.length; i++) {
      if (audience.options[i].value.toLowerCase() === wanted) { audience.selectedIndex = i; break; }
    }
  }

  // Forms: validate, submit via AJAX, show a success state. Without JS the plain POST still works.
  document.querySelectorAll('form[data-ajax]').forEach(function (form) {
    var note = form.querySelector('.form-note');
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) { return; }
      event.preventDefault();
      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = 'Sending…';
      var endpoint = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
      fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok || String(res.d.success) === 'false') { throw new Error('failed'); }
          form.innerHTML = '<h2>Thank you.</h2><p>We received your submission and will reply within five business days.</p>';
          form.setAttribute('tabindex', '-1');
          form.focus();
        })
        .catch(function () {
          button.disabled = false;
          button.textContent = 'Try again';
          if (note) { note.textContent = 'Something went wrong. Please retry, or email ayman@vanguardservicesvc.com.'; }
        });
    });
  });

  // Subtle reveal on scroll
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
})();
