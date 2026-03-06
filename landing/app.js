/* ======================================================
   MANNA LANDING PAGE — app.js
   Minimal vanilla JS: nav, FAQ, form, scroll reveal
   ====================================================== */

(function () {
  'use strict';

  // ---- Sticky header scroll effect ----
  const header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Mobile menu toggle ----
  const toggle = document.getElementById('mobileMenuToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('active');
      nav.classList.toggle('open');
    });
    // Close menu on nav link click
    nav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('active');
        nav.classList.remove('open');
      });
    });
  }

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = 80; // header height
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });

        // Check if link has interest type data
        var interest = this.getAttribute('data-interest');
        if (interest) {
          setTimeout(function () {
            selectInterest(interest);
          }, 600);
        }
      }
    });
  });

  // ---- FAQ accordion ----
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = this.closest('.faq-item');
      var isActive = item.classList.contains('active');
      // Close all
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('active');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      // Toggle current
      if (!isActive) {
        item.classList.add('active');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ---- Interest type tabs + form logic ----
  var interestType = document.getElementById('interestType');
  var submitText = document.getElementById('submitText');
  var orgField = document.getElementById('orgField');
  var msgField = document.getElementById('msgField');
  var tabs = document.querySelectorAll('.interest-tab');

  var labels = {
    waitlist: 'Join the Waitlist',
    early_access: 'Request Early Access',
    investor: 'Express Investor Interest',
    partner: 'Contact as Partner'
  };

  function selectInterest(type) {
    // Update hidden field
    if (interestType) interestType.value = type;
    // Update submit button text
    if (submitText) submitText.textContent = labels[type] || 'Submit';
    // Update active tab
    tabs.forEach(function (tab) {
      if (tab.getAttribute('data-type') === type) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
    // Show/hide extended fields
    var showExtended = (type === 'investor' || type === 'partner');
    if (orgField) {
      orgField.classList.toggle('visible', showExtended);
    }
    if (msgField) {
      msgField.classList.toggle('visible', showExtended);
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      selectInterest(this.getAttribute('data-type'));
    });
  });

  // Initialize
  selectInterest('waitlist');

  // ---- Scroll reveal (IntersectionObserver) ----
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: show all
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

})();
