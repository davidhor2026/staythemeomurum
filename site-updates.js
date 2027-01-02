window.SITE_UPDATES = {
  displayDays: 7,

  /*
   * 업데이트된 실제 페이지의 날짜만 바꾸면 됩니다. NEW는 displayDays 기준으로 자동 표시됩니다.
   * 하위 페이지가 갱신되면 groups의 상위 메뉴에도 NEW가 자동 전파됩니다.
   */
  pages: {
    'index.html': { key: 'home', updated: '2026-08-01', expires: '2026-08-08' },
    'rooms.html': { key: 'rooms', updated: '' },
    'facilities.html': { key: 'facilities', updated: '' },
    'reviews.html': { key: 'reviews', updated: '' },
    'review-check.html': { key: 'reviewCheck', updated: '' },
    'faq.html': { key: 'faq', updated: '2026-07-18', expires: '2026-07-26' },
    'quiz.html': { key: 'quizHub', updated: '2027-01-02' },
    'teacher-second-practice.html': { key: 'teacherSecondPractice', updated: '2027-01-02' },
    'geography-teacher-quiz.html': { key: 'geographyTeacherQuiz', updated: '2026-08-23', expires: '2026-08-30' },
    'psat-ncs-quiz.html': { key: 'psatNcsQuiz', updated: '2026-07-15' },
    'korean-history-advanced-quiz.html': { key: 'historyQuiz', updated: '2026-07-15' },
    'foreign-service-interview-quiz.html': { key: 'foreignInterviewQuiz', updated: '2026-07-15' },
    'exam-insight.html': { key: 'examInsight', updated: '2027-01-02' },
    'exam-schedule.html': { key: 'examSchedule', updated: '2027-01-02' },
    'games.html': { key: 'games', updated: '' },
    'fortune.html': { key: 'fortune', updated: '' },
    'knowledge.html': { key: 'knowledge', updated: '' },
    'current-issues.html': { key: 'currentIssues', updated: '2026-12-29' },
    'word-roots.html': { key: 'wordRoots', updated: '' },
    'career-benefits.html': { key: 'careerBenefits', updated: '2026-12-30' },
    'rent-support.html': { key: 'rentSupport', updated: '2026-12-29' },
    'admin-investment.html': { key: 'adminInvestment', updated: '2026-10-08', expires: '2026-10-15' },
    'resident-event.html': { key: 'residentEvent', updated: '' },
    'checkin-guide.html': { key: 'checkinGuide', updated: '' },
    'checkout-guide.html': { key: 'checkoutGuide', updated: '' }
  },

  /*
   * NEW 운영 원칙:
   * 새 소식을 반영해 페이지를 업로드할 때 해당 pages/sections의 updated를 배포일로 갱신합니다.
   * expires를 생략하면 displayDays 기준으로 자동 노출됩니다.
   */
  groups: {
    'quiz.html': [
      'quiz.html',
      'psat-ncs-quiz.html',
      'korean-history-advanced-quiz.html',
      'foreign-service-interview-quiz.html',
      'geography-teacher-quiz.html',
      'teacher-second-practice.html'
    ],
    'exam-insight.html': ['exam-insight.html'],
    'exam-schedule.html': ['exam-schedule.html']
  },

  /*
   * 페이지 내부 바로가기의 NEW는 페이지 전체 NEW와 별도로 관리합니다.
   * 실제 해당 직렬/섹션에 새 소식이 있을 때만 날짜를 넣습니다.
   */
  sections: {
    'exam-schedule.html#labor-attorney': { key: 'examScheduleLabor', updated: '2026-12-29' },
    'exam-schedule.html#national9': { key: 'examScheduleNational9', updated: '2026-12-29' },
    'exam-schedule.html#csat': { key: 'examScheduleCsat', updated: '2026-12-11' },
    'exam-schedule.html#local9': { key: 'examScheduleLocal9', updated: '2026-12-10' },
    'exam-schedule.html#local7': { key: 'examScheduleLocal7', updated: '2026-12-10' },
    'exam-schedule.html#fire': { key: 'examScheduleFire', updated: '2026-12-08' },
    'exam-schedule.html#foreign-service7': { key: 'examScheduleForeign7', updated: '2026-08-18', expires: '2026-08-26' },
    'exam-schedule.html#national7': { key: 'examScheduleNational7', updated: '2026-08-18', expires: '2026-08-26' },
    'exam-schedule.html#teacher': { key: 'examScheduleTeacher', updated: '2027-01-02' },
    'exam-schedule.html#police': { key: 'examSchedulePolice', updated: '2026-12-17' },
    'exam-schedule.html#court': { key: 'examScheduleCourt', updated: '2027-01-01' }
  }
};

(function () {
  'use strict';
  var config = window.SITE_UPDATES;
  if (!config || !config.pages) return;

  function normalizeHref(value) {
    if (!value) return '';
    try {
      var url = new URL(value, window.location.href);
      var path = url.pathname.split('/').pop() || 'index.html';
      return path.toLowerCase();
    } catch (e) {
      return String(value).split('#')[0].split('?')[0].split('/').pop().toLowerCase();
    }
  }

  function seoulDateOnly() {
    var parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    var values = {};
    parts.forEach(function (part) { values[part.type] = part.value; });
    return new Date(values.year + '-' + values.month + '-' + values.day + 'T00:00:00+09:00');
  }

  var today = seoulDateOnly();
  var displayDays = Number(config.displayDays || 7);

  function activeItem(item, key) {
    if (!item || !item.updated) return null;
    var updated = new Date(item.updated + 'T00:00:00+09:00');
    var age = Math.floor((today - updated) / 86400000);
    if (isNaN(age) || age < 0) return null;
    if (item.expires) {
      var expires = new Date(item.expires + 'T00:00:00+09:00');
      if (isNaN(expires.getTime()) || today >= expires) return null;
    } else if (age >= displayDays) {
      return null;
    }
    return { key: item.key || key, updated: item.updated, age: age };
  }

  function activeSection(sectionKey) {
    var item = config.sections && config.sections[sectionKey];
    var active = activeItem(item, sectionKey);
    if (!active) return null;
    active.href = sectionKey;
    return active;
  }

  function activeUpdate(href) {
    var item = config.pages[href];
    var active = activeItem(item, href);
    if (!active) return null;
    active.href = href;
    return active;
  }

  function newestForLink(href) {
    var members = (config.groups && config.groups[href]) || [href];
    var newest = null;
    members.forEach(function (member) {
      var candidate = activeUpdate(member);
      if (!candidate) return;
      if (!newest || candidate.updated > newest.updated) newest = candidate;
    });
    return newest;
  }

  function addBadge(link, update) {
    if (!link || !update || link.querySelector('.site-new-badge')) return;
    link.classList.add('site-update-link');

    var badge = document.createElement('span');
    badge.className = 'site-new-badge';
    badge.textContent = 'NEW';
    badge.setAttribute('aria-label', '최근 업데이트');

    var seenKey = 'meomurum_update_seen_' + normalizeHref(link.getAttribute('href'));
    try {
      if (localStorage.getItem(seenKey) === update.updated) {
        badge.classList.add('site-new-badge--seen');
      }
    } catch (e) {}

    link.appendChild(badge);
    link.addEventListener('click', function () {
      try { localStorage.setItem(seenKey, update.updated); } catch (e) {}
      badge.classList.add('site-new-badge--seen');
    });
  }

  function applyBadges(scope) {
    var links = (scope || document).querySelectorAll('a[href]');
    links.forEach(function (link) {
      var rawHref = String(link.getAttribute('href') || '').trim();

      /*
       * 페이지 내부 바로가기(#court, #teacher, #exam-card-court9 등)는
       * 해당 페이지 전체의 업데이트 상태를 상속하지 않습니다.
       * 직렬별 NEW는 각 페이지의 개별 직렬/섹션 업데이트 날짜가 판단합니다.
       */
      if (!rawHref) return;

      if (rawHref.charAt(0) === '#') {
        var currentPage = normalizeHref(window.location.href);
        var sectionKey = currentPage + rawHref.toLowerCase();
        addBadge(link, activeSection(sectionKey));
        return;
      }

      var href = normalizeHref(rawHref);
      if (!href) return;

      // 같은 페이지를 가리키면서 해시만 붙은 절대/상대 링크도 페이지 NEW 전파 대상에서 제외
      try {
        var url = new URL(rawHref, window.location.href);
        if (url.hash && url.pathname === window.location.pathname) {
          var samePageKey = href + url.hash.toLowerCase();
          addBadge(link, activeSection(samePageKey));
          return;
        }
      } catch (e) {}

      addBadge(link, newestForLink(href));
    });
  }

  function applyTimedBadges(scope) {
    var badges = (scope || document).querySelectorAll('.timed-new[data-new-until]');
    badges.forEach(function (badge) {
      var until = new Date(String(badge.getAttribute('data-new-until')) + 'T00:00:00+09:00');
      badge.hidden = isNaN(until.getTime()) || today >= until;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      applyBadges(document);
      applyTimedBadges(document);
    });
  } else {
    applyBadges(document);
    applyTimedBadges(document);
  }

  /* 동적으로 생성되는 링크에도 NEW를 적용합니다. */
  var scheduled = false;
  var observer = new MutationObserver(function () {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      applyBadges(document);
      applyTimedBadges(document);
    });
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();

// local7-registration-20260720

// police-superintendent-76-exam-venue-20260721

// seoul-education-9-pass-interview-20260722

// student-support-and-seoul-rent-status-20260723

// current-issues-news-briefing-redesign-20260724

// national7-psat-review-and-local7-registration-closed-20260725

// seoul-rent-result-delay-20260801

// current-issues-20260803

/* 첫 화면 스크롤 안내: 스크롤 가능한 페이지의 맨 위에서만 표시됩니다. */
(function () {
  "use strict";

  var CUE_ID = "stayScrollCue";
  var STYLE_ID = "stayScrollCueStyle";

  function addStyle() {
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      ".stay-scroll-cue{position:fixed;left:50%;bottom:max(18px,calc(env(safe-area-inset-bottom) + 12px));z-index:40;display:flex;min-width:92px;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:7px 14px 6px;border:1px solid rgba(21,63,37,.15);border-radius:999px;background:rgba(255,255,255,.76);box-shadow:0 5px 18px rgba(18,45,28,.11);color:#153f25;font-family:inherit;opacity:0;visibility:hidden;transform:translate(-50%,10px);transition:opacity .22s ease,transform .22s ease,visibility 0s linear .22s;pointer-events:none;user-select:none;-webkit-user-select:none;backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px)}",
      ".stay-scroll-cue.is-visible{opacity:.85;visibility:visible;transform:translate(-50%,0);transition-delay:0s}",
      ".stay-scroll-cue__text{font-size:11px;font-weight:800;line-height:1.15;letter-spacing:-.02em;white-space:nowrap}",
      ".stay-scroll-cue__arrow{font-family:Arial,sans-serif;font-size:27px;font-weight:700;line-height:.9;animation:stayScrollArrow 1.35s ease-in-out infinite}",
      "@keyframes stayScrollArrow{0%,100%{transform:translateY(-1px)}50%{transform:translateY(4px)}}",
      "@media(max-width:520px){.stay-scroll-cue{min-width:84px;padding:6px 12px 5px}.stay-scroll-cue__arrow{font-size:25px}}",
      "@media(prefers-reduced-motion:reduce){.stay-scroll-cue,.stay-scroll-cue.is-visible{transition:none}.stay-scroll-cue__arrow{animation:none}}",
      "@media print{.stay-scroll-cue{display:none!important}}"
    ].join("");
    document.head.appendChild(style);
  }

  function boot() {
    if (!document.body || document.getElementById(CUE_ID)) return;
    addStyle();

    var cue = document.createElement("div");
    cue.id = CUE_ID;
    cue.className = "stay-scroll-cue";
    cue.setAttribute("aria-hidden", "true");
    cue.innerHTML = '<span class="stay-scroll-cue__text">아래로 스크롤</span><span class="stay-scroll-cue__arrow">↓</span>';
    document.body.appendChild(cue);

    var scheduled = false;
    function sync() {
      scheduled = false;
      var doc = document.documentElement;
      var scrollTop = window.pageYOffset || doc.scrollTop || 0;
      var scrollable = doc.scrollHeight > window.innerHeight + 80;
      cue.classList.toggle("is-visible", scrollable && scrollTop <= 12);
    }

    function scheduleSync() {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(sync);
    }

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    window.addEventListener("load", scheduleSync);

    if (window.MutationObserver) {
      var observer = new MutationObserver(scheduleSync);
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["hidden", "style"]
      });
    }

    sync();
    window.setTimeout(scheduleSync, 350);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
