/* Landing page analytics: PostHog, started only after the visitor says yes.
   Loaded with <script defer src="assets/analytics.js"></script>. Filled in by website-kit init
   from kit.config.json (posthog.key and posthog.host). Do not edit the two lines below by hand.

   It asks first, in a pop-up in the middle of the page over a greyed page, and records nothing until the visitor presses OK.
   It never records a visitor's screen (no session recordings). What it records (names only, never what a visitor types):
     $pageview and $pageleave (PostHog does these), scroll_depth (25, 50, 75, 100 percent),
     booking_clicked, payment_clicked (which button, from data-utm-button), outbound_click, faq_opened.
   Every event carries the visit's first-touch tags (utm_source ... utm_term) so a booking click can be
   tied to the campaign that brought the visitor. */
(function () {
  'use strict';

  var POSTHOG_KEY  = 'phc_D6sEsVbEV2QjBJkjEvkFRqXMJAHYkWuzjSUbLAZXqVdu';
  var POSTHOG_HOST = 'https://us.i.posthog.com';
  var CONSENT_KEY  = 'site_analytics_consent';
  var TOUCH_KEY    = 'site_first_touch';   // written by attribution.js

  function getConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }
  function firstTouch() { try { return JSON.parse(localStorage.getItem(TOUCH_KEY) || 'null') || {}; } catch (e) { return {}; } }

  function assetHost() { return POSTHOG_HOST.replace('://us.i.', '://us-assets.i.').replace('://eu.i.', '://eu-assets.i.'); }

  function buttonOf(href) {
    var m = String(href || '').match(/[?&]utm_button=([a-z0-9_]+)/i);
    return m ? m[1] : '';
  }

  function wire(ph) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? (e.target.closest('[data-cta]') || e.target.closest('a')) : null;   // a booking or pay button is anything marked data-cta: a link, or the wrapper round Google's scheduling button
      if (!a) return;
      var kind = a.getAttribute('data-cta');
      var href = a.getAttribute('href') || '';
      var props = firstTouch();
      props.button = a.getAttribute('data-utm-button') || buttonOf(href) || a.id || '';
      props.path = location.pathname;
      // Sent at once, not with the next batch: the booking page opens in a new tab, and a visitor may close this one.
      if (kind === 'book') ph.capture('booking_clicked', props, { send_instantly: true });
      else if (kind === 'pay') ph.capture('payment_clicked', props);
      else if (/^https?:/i.test(href) && href.indexOf(location.host) === -1) { props.href = href.split('?')[0]; ph.capture('outbound_click', props); }
    }, true);

    var seen = {};
    function onScroll() {
      var h = document.documentElement;
      var total = h.scrollHeight - h.clientHeight;
      if (total <= 0) return;
      var pct = Math.round(((h.scrollTop || document.body.scrollTop) / total) * 100);
      [25, 50, 75, 100].forEach(function (m) {
        if (pct >= m && !seen[m]) { seen[m] = true; var p = firstTouch(); p.percent = m; p.path = location.pathname; ph.capture('scroll_depth', p); }
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    document.addEventListener('toggle', function (e) {
      var d = e.target;
      if (d && d.tagName === 'DETAILS' && d.open) {
        var q = d.querySelector('summary');
        var p = firstTouch(); p.question = q ? q.textContent.trim().slice(0, 120) : ''; ph.capture('faq_opened', p);
      }
    }, true);
  }

  function load() {
    if (window.__sitePHLoaded) return;
    if (!/^phc_/.test(POSTHOG_KEY)) return;          // no key set: record nothing
    window.__sitePHLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = assetHost() + '/static/array.js';
    s.onload = function () {
      window.posthog.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        autocapture: false,                          // only the named events above, nothing typed into forms
        disable_session_recording: true,             // never record a visit as a video, even if the project has it switched on
        capture_pageview: true,
        capture_pageleave: true,
        persistence: 'localStorage+cookie',
        loaded: function (ph) { var t = firstTouch(); if (t.utm_source || t.utm_campaign) ph.register(t); wire(ph); }
      });
    };
    document.head.appendChild(s);
  }

  // Oren, 2026-12-03 (the live run on staging): the choice is a pop-up in the middle of the page, over a greyed page,
  // so a visitor sees it before anything else. "No thanks" and "OK" are the same size, side by side: saying no is as
  // easy as saying yes. The page behind does not scroll until the visitor chooses.
  function banner() {
    var shade = document.createElement('div');
    shade.setAttribute('data-consent', 'shade');
    shade.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(17,17,17,.6)';
    var b = document.createElement('div');
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-modal', 'true');
    b.setAttribute('aria-labelledby', 'consent-title');
    b.style.cssText = 'box-sizing:border-box;width:100%;max-width:440px;padding:24px;border-radius:12px;background:#fff;color:#111;box-shadow:0 12px 40px rgba(0,0,0,.35);font:16px/1.5 system-ui,sans-serif;text-align:center';
    b.innerHTML = '<p id="consent-title" style="margin:0 0 8px;font-size:20px;font-weight:700">May we count your visit?</p>' +
      '<p style="margin:0 0 20px">We count visits to this page to see what works. Nothing you type is recorded. <a href="privacy.html">Privacy notice</a></p>' +
      '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">' +
      '<button type="button" data-c="no" style="flex:1 1 140px;min-height:48px;padding:0 16px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;font:inherit;font-weight:600;cursor:pointer">No thanks</button>' +
      '<button type="button" data-c="yes" style="flex:1 1 140px;min-height:48px;padding:0 16px;border:1px solid #111;border-radius:8px;background:#111;color:#fff;font:inherit;font-weight:600;cursor:pointer">OK</button></div>';
    var overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    b.addEventListener('click', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!c) return;
      setConsent(c === 'yes' ? 'granted' : 'denied');
      shade.remove();
      document.documentElement.style.overflow = overflow;
      if (c === 'yes') load();
    });
    // Keep the keyboard inside the pop-up until the visitor chooses.
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = b.querySelectorAll('a, button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    shade.appendChild(b);
    document.body.appendChild(shade);
    var no = b.querySelector('[data-c="no"]');
    if (no) no.focus();
  }

  // "Visit counting choice" in the footer: forget the answer and ask again.
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-consent-reset]') : null;
    if (!t) return;
    try { localStorage.removeItem(CONSENT_KEY); } catch (x) {}
    location.reload();
  });

  function start() {
    var c = getConsent();
    if (c === 'granted') load();
    else if (c !== 'denied' && /^phc_/.test(POSTHOG_KEY)) banner();   // with no key set there is nothing to ask about
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
