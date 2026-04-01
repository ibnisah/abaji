(function () {
  'use strict';

  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          setTimeout(function () {
            entry.target.classList.add('visible');
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.style.boxShadow =
        window.scrollY > 20 ? '0 4px 24px rgba(10,61,31,0.15)' : 'var(--shadow-sm)';
    }, { passive: true });
  }

  var progressBars = document.querySelectorAll('.progress-fill');
  if (progressBars.length && 'IntersectionObserver' in window) {
    var progObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var w = el.style.width;
          el.style.width = '0%';
          setTimeout(function () {
            el.style.width = w;
          }, 100);
          progObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    progressBars.forEach(function (bar) {
      progObserver.observe(bar);
    });
  }

  var mobileMenu = document.getElementById('mobileMenu');
  var hamburger = document.querySelector('.hamburger');

  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
  }

  window.openMenu = openMenu;
  window.closeMenu = closeMenu;

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      if (mobileMenu && mobileMenu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  document.querySelectorAll('.close-menu').forEach(function (btn) {
    btn.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  document.querySelectorAll('.mobile-menu a').forEach(function (a) {
    a.addEventListener('click', function () {
      closeMenu();
    });
  });

  function initContactForm(form) {
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var subject = form.querySelector('[name="subject"]');
      var message = form.querySelector('[name="message"]');
      var btn = form.querySelector('.form-submit');
      var ok = true;

      [name, email, subject, message].forEach(function (field) {
        if (!field) return;
        var row = field.closest('.form-row');
        if (row) row.classList.remove('has-error');
        if (!field.value || !String(field.value).trim()) {
          if (row) row.classList.add('has-error');
          ok = false;
        }
      });

      if (email && email.value) {
        var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(email.value.trim())) {
          var erow = email.closest('.form-row');
          if (erow) erow.classList.add('has-error');
          ok = false;
        }
      }

      if (subject && subject.tagName === 'SELECT' && (!subject.value || subject.selectedIndex === 0)) {
        var srow = subject.closest('.form-row');
        if (srow) srow.classList.add('has-error');
        ok = false;
      }

      if (!ok) return;

      var mailto = 'mailto:abaji@myfctagov.ng?subject=' +
        encodeURIComponent((subject && subject.value) ? subject.options[subject.selectedIndex].text : 'Enquiry') +
        '&body=' + encodeURIComponent(
          'Name: ' + (name ? name.value : '') + '\n' +
          'Email: ' + (email ? email.value : '') + '\n\n' +
          (message ? message.value : '')
        );

      window.location.href = mailto;

      if (btn) {
        var original = btn.textContent;
        btn.textContent = '✅ Opening your email client…';
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = original;
          btn.disabled = false;
          form.reset();
        }, 4000);
      }
    });
  }

  initContactForm(document.getElementById('contactForm'));

  var page = document.body.getAttribute('data-page');
  if (page) {
    document.querySelectorAll('[data-nav="' + page + '"]').forEach(function (el) {
      el.classList.add('is-active');
    });
  }
})();
