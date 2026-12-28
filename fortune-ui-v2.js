(function(){
'use strict';
const F=window.StayFortune,$=id=>document.getElementById(id), today=F.koreanNow(), ty=F.parts(today)[0];
const txt=(id,s)=>$(id).textContent=s, e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opts=(sel,values,placeholder)=>{let old=sel.value;sel.innerHTML=(placeholder?'<option value="">'+placeholder+'</option>':'')+values.map(x=>'<option value="'+x[0]+'">'+x[1]+'</option>').join('');if([...sel.options].some(o=>o.value===old))sel.value=old};
opts($('year'),Array.from({length:ty-1900+1},(_,i)=>[ty-i,ty-i+'년']),'연도');
function months(){let y=+$('year').value;if(!y){opts($('month'),[],'월');days();return}let lunar=$('calendar').value==='lunar';let a=lunar?F.lunarMonths(y).map(x=>[x.month+(x.leap?'L':''),(x.leap?'윤':'')+x.month+'월']):Array.from({length:12},(_,i)=>[i+1,i+1+'월']);opts($('month'),a,'월');days()}
function days(){let y=+$('year').value,m=parseInt($('month').value),leap=$('month').value.endsWith('L');let n=0;if(y&&m)n=$('calendar').value==='lunar'?(F.lunarMonths(y).find(x=>x.month===m&&x.leap===leap)?.days||0):new Date(Date.UTC(y,m,0)).getUTCDate();opts($('day'),Array.from({length:n},(_,i)=>[i+1,i+1+'일']),'일')}
$('year').addEventListener('change',months);$('month').addEventListener('change',days);$('calendar').addEventListener('change',()=>{$('month').value='';months()});months();
txt('dateNow',F.dateText(today)+' · 한국시간');
const current=F.pillars(today);txt('dailyCalendar',current.dp.text+'일 · '+current.term);
const grades=['쉬어가기','점검','차분히','활용','집중'];
function grade(x){return '<span class="grade grade-'+x+'">'+grades[x]+'</span>'}
function card(title,content){return '<article class="f-panel"><h3>'+title+'</h3>'+content+'</article>'}
function ptext(p){return p.text+'('+p.han+')'}
function roleTag(n){return F.roles[n]+' · '+F.profiles[n].meaning}
function paragraph(s){return '<p>'+e(s)+'</p>'}
function analysisHTML(a,focus){let p=F.profiles[a.r],q=F.profiles[a.sub];return '<div class="shorttag">'+e(roleTag(a.r))+'</div><h3>'+e(p.title)+'</h3>'+paragraph(p.lead)+ '<p><b>실천:</b> '+e(p.advice[focus])+'</p><p class="f-muted">지지의 중심 지장간: '+e(F.roles[a.sub])+' · '+e(q.meaning)+'</p>'}
function render(n,t,focus,solarText,lunarText,knownTime){
 let tp=F.pillars(t),a=F.analyze(n,tp.dp),p=F.profiles[a.r],sub=F.profiles[a.sub],mm=F.analyze(n,tp.mp),yy=F.analyze(n,tp.yp),mr=F.profiles[mm.r],yr=F.profiles[yy.r],result=$('result');
 txt('resultDate',F.dateText(t)+' · '+ptext(tp.dp)+'일 · '+tp.term);
 txt('themeTitle',p.title);txt('themeLead',p.lead+' 오늘 지지의 '+F.roles[a.sub]+' 테마(' + sub.meaning + ')도 함께 읽을 수 있습니다. '+(a.links.some(x=>x.k==='충')?'지지의 충도 나타나므로, 변경 사항과 약속을 한 번 더 확인하는 방향으로 활용해 보세요.':a.links.some(x=>x.k==='육합')?'지지의 육합도 나타나므로, 협력이 필요한 일에서는 역할을 먼저 조율해 보세요.':'이번 달의 '+F.roles[mm.r]+' 흐름 속에서 오늘의 과제를 하나 정해 보세요.'));
 $('themeReason').innerHTML='<b>'+e(ptext(n.dp))+' 일주</b>의 '+e(F.S[n.dp.s]+F.E[n.dp.e])+' 일간에 오늘 '+e(F.S[tp.dp.s])+' 천간은 <b>'+e(F.roles[a.r])+'</b>으로 관계합니다. 오늘 지지의 본기 '+e(F.S[F.hidden[tp.dp.b][0]])+'는 '+e(F.roles[a.sub])+'입니다. '+e(sub.meaning)+'의 관점도 함께 참고합니다.';
 txt('focusTitle',F.focusNames[focus]);txt('focusTip',p.advice[focus]);txt('avoid',p.avoid);
 $('focusGrid').innerHTML=F.focusNames.map((name,i)=>'<article class="f-panel mini-panel"><div class="mini-heading"><h3>'+name+'</h3>'+grade(a.sc[i])+'</div>'+paragraph(p.advice[i])+'</article>').join('');
 let times=F.timing(n,t), best=times.reduce((x,y)=>y.sc[focus]>x.sc[focus]?y:x), careful=times.reduce((x,y)=>y.sc[focus]<x.sc[focus]?y:x);
 $('timeGrid').innerHTML=times.map(x=>'<div class="time-row"><span>'+x.label+'</span><b>'+F.roles[x.r]+'</b>'+grade(x.sc[focus])+'</div>').join('');
 txt('timeTip',best.label+'의 '+F.roles[best.r]+' 테마를 '+F.focusNames[focus]+' 활동에 참고할 수 있습니다. '+(best.sc[focus]!==careful.sc[focus]?careful.label+'에는 우선순위와 여유 시간을 확인하세요.':'시간대 간 차이가 크지 않으니 편한 일정을 따르세요.'));
 const links=a.links;
 $('relations').innerHTML=links.length?links.map(x=>'<div class="rel-row"><b>'+e(x.label+' · '+x.text)+'</b><p>'+e(F.branchNotes[x.k])+'</p></div>').join(''):'<p>오늘 지지와 입력된 원국 사이에 별도로 표시할 합·충·형·파·해 구성이 없습니다.</p>';
 let v=F.distribution(n),sum=v.reduce((a,b)=>a+b,0),order=v.map((x,i)=>[x,i]).sort((a,b)=>b[0]-a[0]),symbol=tp.dp.e;
 $('elementBars').innerHTML=v.map((x,i)=>'<div class="element-row"><b>'+F.E[i]+' '+F.EH[i]+'</b><div><span style="width:'+100*x/sum+'%;background:var(--el'+i+')"></span></div><span>'+Math.round(100*x/sum)+'%</span></div>').join('');
 txt('elementNote','상대적으로 많이 나타난 오행: '+F.E[order[0][1]]+'. 적게 나타난 오행: '+F.E[order[4][1]]+'. 지장간의 비중을 적용한 구성비로, 부족한 오행이 반드시 용신이라는 의미는 아닙니다.');
 $('lucky').innerHTML=[['오늘의 상징 색',F.colors[symbol]],['상징 숫자',F.numbers[symbol]],['오행의 방위',F.directions[symbol]]].map(x=>'<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>').join('');
 let week=F.week(n,t);
 $('weekRows').innerHTML=week.map(x=>'<div class="week-row '+(x.day===t?'is-today':'')+'"><span>'+F.parts(x.day).slice(1).join('/')+' '+['월','화','수','목','금','토','일'][F.mod(x.day+3,7)]+'</span><b>'+e(x.p.text)+' · '+F.roles[x.r]+'</b>'+grade(x.sc[focus])+'</div>').join('');
 $('monthTheme').innerHTML=analysisHTML(mm,focus);$('yearTheme').innerHTML=analysisHTML(yy,focus);$('yearDetails').innerHTML='<p><b>올해의 시험·면접:</b> '+e(yr.advice[1])+'</p><p><b>올해의 금전·생활:</b> '+e(yr.advice[2])+'</p>';
 txt('monthLabel','현재 절기월 · '+ptext(tp.mp));txt('yearLabel','입춘 기준 올해 · '+ptext(tp.yp));
 $('pillars').innerHTML=[['연주',n.yp],['월주',n.mp],['일주',n.dp],['시주',n.hp]].map(([l,x])=>'<div class="pillar '+(l==='일주'?'master':'')+'"><span>'+l+'</span><b style="color:'+(x?'var(--el'+x.e+')':'inherit')+'">'+(x?x.han:'—')+'</b><strong>'+(x?x.text:'시간 미입력')+'</strong><small>'+(x?F.roles[F.role(n.dp.s,x.s)]:'계산 제외')+'</small></div>').join('');
 txt('birthReport',solarText+' · '+lunarText+' · '+(knownTime?'입력 시각 기준':'출생시간 미입력 (시주 제외)'));
 txt('todayReport','오늘의 연·월·일: '+[tp.yp,tp.mp,tp.dp].map(ptext).join(' / '));
 let groups=[[[8,0,4],[2,3,4]],[[11,3,7],[5,6,7]],[[2,6,10],[8,9,10]],[[5,9,1],[11,0,1]]],g=groups.find(x=>x[0].includes(n.yp.b)),stage=g[1].indexOf(tp.yp.b);txt('samjae','입춘 기준 연지 '+F.animals[n.yp.b]+'띠 · '+(stage<0?'삼재에 해당하지 않는 해': ['들삼재','눌삼재','날삼재'][stage])+' (민속 분류이며 재난이나 실패를 예측하지 않습니다.)');
 txt('boundary',n.uncertainty?'출생일이 절기 경계에 가깝습니다. 시각 미입력 또는 절기 근사값 때문에 연주·월주가 달라질 수 있습니다. 천문연구원 자료 및 정확한 출생 시각을 대조하세요.':n.approx?'출생연도의 절기 시각은 태양황경 근사 계산을 사용했습니다.':'출생연도의 절기 시각은 한국천문연구원 공개 달력자료를 적용했습니다.');
 $('result').hidden=false;txt('formError','');result.scrollIntoView({behavior:'smooth',block:'start'});$('themeTitle').focus({preventScroll:true});
}
$('fortuneForm').addEventListener('submit',ev=>{ev.preventDefault();try{
 let y=+$('year').value,m=parseInt($('month').value),d=+$('day').value,leap=$('month').value.endsWith('L'),t=F.koreanNow();
 if(!y||!m||!d)throw Error('생년월일을 모두 선택하세요.');
 let n=$('calendar').value==='lunar'?F.lunarToSolar(y,m,d,leap):F.dayNum(y,m,d);
 if(n>t||n<F.dayNum(1900,1,1))throw Error('1900년 1월 1일부터 오늘까지의 출생일만 지원합니다.');
 let time=$('birthTime').value,min=time?Number(time.slice(0,2))*60+Number(time.slice(3,5)):null, natal=F.pillars(n,min),l=F.toLunar(n);
 render(natal,t,F.focusMap[$('focus').value], '양력 '+F.dateText(n),'음력 '+l.y+'. '+(l.leap?'윤':'')+l.m+'. '+l.d,min!==null);
 }catch(err){txt('formError',err.message);$('result').hidden=true;}});
})();
