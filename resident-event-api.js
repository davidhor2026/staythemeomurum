// 입실자 이벤트 중앙 응모 API 설정
// 1) 함께 제공된 Code.gs를 Google Apps Script에 붙여넣고 웹 앱으로 배포합니다.
// 2) 배포된 /exec 주소를 아래 따옴표 안에 넣습니다.
window.STAY_EVENT_API_URL = "https://script.google.com/macros/s/AKfycby7WaaxrzB2fVHdBHS_LdBZtyKB2zL6TEFHk0yNJkL3ixALdhR6DpoXQR3evSJfagTd/exec";

window.StayEventApi = (function () {
  function configured() {
    return /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec(?:\?.*)?$/.test(String(window.STAY_EVENT_API_URL || ''));
  }

  function call(params) {
    if (!configured()) {
      return Promise.reject(new Error('이벤트 서버 주소가 아직 설정되지 않았습니다.'));
    }
    var url = new URL(window.STAY_EVENT_API_URL);
    Object.keys(params || {}).forEach(function (key) {
      if (params[key] !== undefined && params[key] !== null) url.searchParams.set(key, String(params[key]));
    });
    url.searchParams.set('_t', Date.now());
    var controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = controller ? setTimeout(function(){ controller.abort(); }, 12000) : null;
    return fetch(url.toString(), { method: 'GET', cache: 'no-store', redirect: 'follow', signal: controller ? controller.signal : undefined })
      .then(function (res) { if (timer) clearTimeout(timer); return res.json(); }, function(err){ if (timer) clearTimeout(timer); throw err; })
      .then(function (data) {
        if (!data || data.ok !== true) throw new Error((data && data.message) || '이벤트 서버 요청에 실패했습니다.');
        return data;
      });
  }

  return {
    configured: configured,
    manageDraw: function(args){return call(Object.assign({action:"manageDraw"},args));},
    apply: function (eventId, room, name, residentPassword) {
      return call({ action: 'apply', eventId: eventId, room: room, name: name, residentPassword: residentPassword });
    },
    check: function (eventId, room, name, residentPassword) {
      return call({ action: 'check', eventId: eventId, room: room, name: name, residentPassword: residentPassword });
    },
    list: function (eventId, adminPassword) {
      return call({ action: 'list', eventId: eventId, adminPassword: adminPassword });
    },
    reset: function (eventId, adminPassword) {
      return call({ action: 'reset', eventId: eventId, adminPassword: adminPassword });
    },
    saveResult: function (eventId, resultUrl, adminPassword) {
      return call({ action: 'saveResult', eventId: eventId, resultUrl: resultUrl, adminPassword: adminPassword });
    },
    getResult: function (eventId, residentPassword) {
      return call({ action: 'getResult', eventId: eventId, residentPassword: residentPassword });
    },
    count: function (eventId) { return call({ action:'count', eventId:eventId }); },
    publicList: function (eventId, residentPassword) { return call({ action:'publicList', eventId:eventId, residentPassword:residentPassword }); },
    verifyMine: function (eventId, room, name, residentPassword) { return call({action:'verifyMine',eventId:eventId,room:room,name:name,residentPassword:residentPassword}); },
    registerEvent: function (config, adminPassword) { return call({action:'registerEvent',eventId:config.eventId,start:config.start,end:config.end,status:config.status,prizeCount:config.prizeCount,prizeLabel:config.prizeLabel,adminPassword:adminPassword}); },
    getEventHistory: function () { return call({action:'getEventHistory'}); },
    getPublicConfig: function () { return call({action:'getPublicConfig'}); },
    savePublicConfig: function (config, adminPassword) { return call({action:'savePublicConfig',configJson:JSON.stringify(config),adminPassword:adminPassword}); },
    ping: function () { return call({ action: 'ping' }); }
  };
})();
