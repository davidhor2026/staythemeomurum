// 이벤트별 표시와 인원 기준. 서버의 기존 영화 이벤트 기능은 그대로 사용합니다.
window.StayEventPresets = (function(){
  const santaId='santa-20261223';
  const santa={status:'active',active:true,eventId:santaId,eventTitle:'산타 이벤트',rule:'santa',image:'resident-event-santa-20261223.png',prizeLabel:'올리브영 기프트카드 10,000원 (1인당)',prizeCount:3,start:'2026-12-23T09:00',end:'2026-12-24T09:00',activeMessage:'산타 이벤트가 진행 중입니다.',inactiveMessage:'현재 진행 중인 입주자 이벤트가 없습니다.',closedMessage:'응모가 마감되었습니다. 원장님 확인 후 추첨 결과가 공개됩니다.',resultFile:'resident-event-result.html'};
  const movie={status:'preparing',active:false,eventTitle:'CGV 영화관람권 이벤트',rule:'fixed',image:'resident-event-cgv.png',prizeLabel:'CGV 영화관람권 1매',prizeCount:2,start:'',end:'',activeMessage:'현재 입주자 이벤트가 진행 중입니다.',inactiveMessage:'현재 진행 중인 입주자 이벤트가 없습니다.',closedMessage:'응모가 마감되었습니다. 원장님 확인 후 추첨 결과가 공개됩니다.',resultFile:'resident-event-result.html'};
  function isSanta(c){return !!c&&(c.eventId===santaId||c.rule==='santa'||/^santa-/.test(c.eventId||''))}
  function target(c,n){return isSanta(c)?(Number(n)>=15?4:3):Math.max(1,Number(c.prizeCount)||1)}
  function countLabel(c,n){if(!isSanta(c))return '당첨 인원 '+c.prizeCount+'명';return '응모 14명 이하 3명 · 15명 이상 4명'+(Number.isFinite(n)?' (현재 기준 '+target(c,n)+'명)':'')}
  function date(v){return new Date(typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d)?$/.test(v)?v+'+09:00':v)}
  function hero(c){const el=document.getElementById('santaPoster');const src=window.StayEventHistory?StayEventHistory.image(c):(c.eventId===santaId?'resident-event-santa-20261223.png':'');if(el&&src){el.hidden=false;el.alt=c.eventTitle+' 안내 이미지';el.src=src;}}
  return {santa,movie,isSanta,target,countLabel,date,hero};
})();
