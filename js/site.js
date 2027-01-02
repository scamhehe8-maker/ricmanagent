(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  var y = $('#yearNow');
  if (y) y.textContent = String(new Date().getFullYear());

  var toast = $('#toast'), toastText = $('#toastText'), timer = null;
  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-3');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(timer);
    timer = setTimeout(function () {
      toast.classList.remove('opacity-100', 'translate-y-0');
      toast.classList.add('opacity-0', 'translate-y-3');
    }, 2600);
  }

  var header = $('#siteHeader');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 12) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var hidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!hidden));
    });
    $$('a', mobileMenu).forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var form = $('#contactForm'), formMsg = $('#formMsg');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (($('#cName') || {}).value || '').trim();
      var scope = ($('#cScope') || {}).value || '';
      if (!name) {
        if (formMsg) formMsg.textContent = 'Vui lòng nhập họ và tên.';
        return;
      }
      if (formMsg) {
        formMsg.textContent = 'Cảm ơn ' + name + '. Yêu cầu "' + scope + '" đã được ghi nhận — phản hồi trong 24 giờ làm việc.';
      }
      showToast('Đã gửi yêu cầu.');
      form.reset();
    });
  }

  /* Voice đọc nội dung — Web Speech API */
  var speaking = false;
  var currentUtterance = null;
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-speak]');
    if (!btn) return;
    var section = btn.getAttribute('data-speak');
    var el = document.getElementById(section);
    if (!el) return;
    if (speaking && currentUtterance) {
      window.speechSynthesis.cancel();
      speaking = false;
      btn.textContent = 'Nghe';
      return;
    }
    var text = el.innerText || el.textContent;
    if (!text) return;
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'vi-VN';
    u.rate = 0.95;
    var voices = window.speechSynthesis.getVoices();
    var vi = voices.find(function (v) { return v.lang.startsWith('vi'); });
    if (vi) u.voice = vi;
    u.onend = function () { speaking = false; btn.textContent = 'Nghe'; };
    u.onerror = function () { speaking = false; btn.textContent = 'Nghe'; };
    window.speechSynthesis.speak(u);
    speaking = true;
    currentUtterance = u;
    btn.textContent = 'Dừng';
  });

  /* Accordion */
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-accordion]');
    if (!trigger) return;
    var target = document.getElementById(trigger.getAttribute('data-accordion'));
    if (!target) return;
    var isOpen = target.classList.contains('open');
    $$('.accordion-content').forEach(function (el) { el.classList.remove('open'); el.style.maxHeight = null; });
    $$('.accordion-trigger').forEach(function (el) { el.classList.remove('active'); });
    if (!isOpen) {
      target.classList.add('open');
      target.style.maxHeight = target.scrollHeight + 'px';
      trigger.classList.add('active');
    }
  });

})();