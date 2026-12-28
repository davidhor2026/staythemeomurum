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
const current=F.pillars(today);txt('dailyCalendar','절기: '+current.term);
const plain=[
{title:'내 속도를 지키기 좋은 날',short:'내 페이스 지키기',lead:'오늘은 다른 사람에게 맞추기보다는 내가 정한 계획에 집중해 보세요. 혼자 해결하기 어려운 일은 도움을 받아도 괜찮습니다.',extra:'스스로 결정하고 행동하는 데 힘을 써 보세요.',avoid:'남과 비교하다가 계획을 바꾸는 것',advice:['기출문제를 혼자 풀어 보고 왜 그 답을 골랐는지 한 줄씩 적어 보세요.','다른 사람의 점수보다 지난번에 내가 틀린 문제부터 살펴보세요.','교재나 강의를 새로 사기 전, 이미 가진 것을 얼마나 활용했는지 확인하세요.','의견이 달라도 상대방의 방식을 존중해 보세요.','할 일이 많더라도 쉬는 시간을 꼭 챙기세요.','가장 중요한 일 하나부터 끝내 보세요.','서로 편한 연락 방식과 시간을 이야기해 보세요.']},
{title:'주변에서 좋은 자극을 받는 날',short:'경쟁과 협력',lead:'오늘은 남들의 성과가 눈에 들어올 수 있습니다. 조급해하기보다는 배울 점을 찾아 내 실력을 키우는 계기로 삼아 보세요.',extra:'함께할 일과 혼자 할 일을 구분하면 한결 편합니다.',avoid:'남을 따라 무리하게 계획하거나 돈을 쓰는 것',advice:['스터디에서 각자 틀린 문제를 하나씩 설명해 보세요.','짧은 시간 안에 문제를 풀어 보며 내 풀이 속도를 확인하세요.','함께 쓰는 돈이나 모임 비용은 나누는 방법을 먼저 정하세요.','부탁을 받으면 무조건 수락하지 말고 가능한 범위를 알려 주세요.','남들의 일정에 맞춰 무리하지 말고 평소 생활 리듬을 지키세요.','유용한 정보를 얻었으면 내 할 일로 돌아오세요.','다른 사람과 비교하기보다 솔직하게 마음을 전해 보세요.']},
{title:'배운 것을 내 것으로 만들기 좋은 날',short:'배운 것 정리하기',lead:'머릿속으로만 생각하던 내용을 직접 써 보거나 설명해 보는 것이 좋겠습니다. 작은 일이라도 끝까지 해냈을 때 만족감을 느낄 수 있습니다.',extra:'생각을 행동으로 옮겨 보는 데 집중하세요.',avoid:'하던 일을 끝내기 전에 새로운 일을 시작하는 것',advice:['배운 내용을 빈 종이에 적고 책을 펼쳐 빠뜨린 부분을 찾아보세요.','시간을 정해 서술형 답안을 써 보고 모범답안과 비교하세요.','새 물건을 사기보다 이미 가지고 있는 물건을 활용해 보세요.','누군가에게 설명할 때 쉬운 예를 하나 들어 보세요.','일정을 너무 빽빽하게 잡지 말고 중간중간 쉬어 주세요.','작은 일 하나를 마무리한 뒤 다음 일을 시작하세요.','따뜻한 말이나 함께할 수 있는 작은 활동을 제안해 보세요.']},
{title:'평소 놓쳤던 부분을 살펴보기 좋은 날',short:'꼼꼼히 살펴보기',lead:'익숙했던 일도 다른 눈으로 보면 새로운 것이 보일 수 있습니다. 다만 생각이 많아질 때는 직접 확인한 사실과 추측을 구분해 보세요.',extra:'꼼꼼하게 살피되 말은 부드럽게 전해 보세요.',avoid:'확인하지 않은 일을 단정하거나 날카롭게 말하는 것',advice:['틀린 문제에서 어떤 단어나 조건 때문에 답이 달라졌는지 확인하세요.','답안에서 왜 그렇게 생각했는지 근거가 빠지지 않았는지 살펴보세요.','광고나 계약 내용을 읽을 때 작은 글씨와 추가 비용도 확인하세요.','불편한 점은 상대를 탓하기보다 내가 원하는 것을 설명해 보세요.','한 가지 일에 오래 집중했다면 잠깐 자리에서 일어나 쉬어 보세요.','문제점을 찾은 뒤 지금 고칠 수 있는 것부터 해결해 보세요.','서운한 점이 있다면 비난보다 내 마음을 차분히 이야기해 보세요.']},
{title:'새로운 기회를 살펴보기 좋은 날',short:'새로운 선택지',lead:'오늘은 평소와 다른 방법이나 새로운 제안에 관심을 가져 보세요. 여러 선택지 중 나에게 맞는 것만 골라 활용하는 것이 좋겠습니다.',extra:'새로운 기회를 살펴보되 한꺼번에 모두 잡으려 하지 마세요.',avoid:'기회라는 말에 서둘러 결제하거나 약속하는 것',advice:['같은 내용을 설명하는 다른 교재를 비교해 내게 맞는 방법을 골라 보세요.','새로운 유형의 문제를 조금 풀어 보며 기존 풀이법과 비교하세요.','특가 상품이 보여도 실제로 필요한지, 추가 비용은 없는지 먼저 확인하세요.','새로운 사람을 만난다면 궁금한 것을 구체적으로 물어보세요.','외출이나 약속 사이에 쉬는 시간을 마련하세요.','새로운 제안은 메모해 두고 내 목표에 도움이 될지 생각하세요.','새로운 만남을 즐기되 내게 편안한 속도로 관계를 이어가세요.']},
{title:'작은 일부터 실속을 챙기기 좋은 날',short:'꾸준히 실속 챙기기',lead:'눈에 띄는 변화에 마음을 쓰기보다 지금 하고 있는 일을 차근차근 이어가 보세요. 작은 성과도 모이면 큰 밑거름이 됩니다.',extra:'이미 계획한 일을 꾸준히 마무리해 보세요.',avoid:'빨리 결과를 보고 싶어서 잘 지켜 오던 계획을 버리는 것',advice:['복습할 분량을 정하고 실제로 끝낸 부분에 표시해 보세요.','최근 자주 반복하는 시험 실수 하나를 찾아 점검해 보세요.','한 달 지출 중 식비나 구독료처럼 한 가지부터 살펴보세요.','약속한 시간과 역할을 지키고 변경이 있으면 미리 알려 주세요.','평소와 비슷한 시간에 식사하고 쉬어 보세요.','이번 주에 해야 할 일을 순서대로 적고 일정에 맞춰 진행하세요.','작은 약속을 지키고 상대방이 편안해하는 방식으로 마음을 표현해 보세요.']},
{title:'부담을 하나씩 덜어내기 좋은 날',short:'긴장 풀고 준비하기',lead:'해야 할 일이 많게 느껴질 때는 가장 급한 일부터 작게 나누어 시작해 보세요. 모든 일을 완벽하게 해결하려고 애쓰지 않아도 괜찮습니다.',extra:'부담스러운 일은 혼자 끌어안지 말고 필요한 도움을 구하세요.',avoid:'긴장한 채 모든 일을 한꺼번에 해결하려는 것',advice:['어려운 단원을 조금씩 나누어 공부하고 모르는 부분은 표시해 두세요.','짧은 실전 연습을 해 본 뒤 긴장해서 놓친 부분을 찾아보세요.','납부나 신청을 해야 한다면 마감일을 미리 확인하세요.','부탁이 부담스럽다면 어디까지 할 수 있는지 분명하게 말하세요.','마음이 급해질 때는 잠시 속도를 늦추고 쉬어 주세요.','마감이 가장 가까운 일부터 챙겨 보세요.','조급하게 결론 내리기보다 서로 편할 때 이야기해 보세요.']},
{title:'준비한 것을 차분히 확인하기 좋은 날',short:'기준과 약속 챙기기',lead:'오늘은 서두르기보다 정해진 절차와 약속을 확인하는 데 집중해 보세요. 준비한 실력을 보여 주려면 사소한 실수를 줄이는 것도 중요합니다.',extra:'해야 할 일을 순서대로 처리하고 마지막에 한 번 확인하세요.',avoid:'완벽하게 하려다 중요한 일을 미루는 것',advice:['시험 범위를 다시 보고 빠뜨린 단원이 없는지 확인하세요.','응시표와 제출 서류, 시험장 공지를 미리 확인하세요.','결제일이나 계약 조건을 꼼꼼히 확인해 보세요.','함께 지키기로 한 약속을 존중하고 변경이 필요하면 미리 말하세요.','일을 끝낼 시간을 정해 두고 다음 날을 위해 충분히 쉬세요.','해야 할 일을 목록으로 만들고 마친 뒤 하나씩 확인하세요.','서로 기대하는 점을 이야기하고 상대방의 의견도 들어 보세요.']},
{title:'다른 방법을 찾아보기 좋은 날',short:'다른 관점으로 보기',lead:'막혀 있던 문제는 익숙한 방법만 고집하지 말고 다른 설명이나 관점을 찾아보세요. 다만 정보를 모으는 데만 시간을 쓰지 않는 것이 좋겠습니다.',extra:'궁금한 점 한 가지를 정해 깊이 생각해 보세요.',avoid:'자료만 계속 찾아보고 실제로 해 보지 않는 것',advice:['이해하기 어려웠던 내용을 다른 설명으로 읽어 보고 다시 정리하세요.','기출문제에서 자주 헷갈리는 부분의 공통점을 찾아보세요.','새로운 강의나 서비스를 결제하기 전 무료로 살펴볼 수 있는 부분을 확인하세요.','상대방의 말뜻이 궁금하면 추측하지 말고 직접 물어보세요.','집중하는 시간과 쉬는 시간을 나누어 생활 리듬을 지켜 보세요.','필요한 자료만 골라 읽고 중요한 내용을 세 문장으로 정리하세요.','상대방의 마음을 혼자 판단하기보다 편하게 확인해 보세요.']},
{title:'기본을 다시 다지고 도움을 받아도 좋은 날',short:'복습과 도움받기',lead:'오늘은 새로운 일을 벌이기보다 이미 배운 것을 다시 살펴보는 데 시간을 써 보세요. 혼자 고민하던 일에 주변의 조언이 도움이 될 수 있습니다.',extra:'필요한 도움이나 정보를 찾아보고 나에게 맞는지 확인해 보세요.',avoid:'다른 사람의 말만 믿고 직접 확인하지 않는 것',advice:['기본서 목차를 보고 기억나는 내용을 먼저 떠올린 뒤 책을 펼쳐 보세요.','헷갈리는 내용을 해설에서 찾아 내 말로 쉽게 설명해 보세요.','받을 수 있는 지원금이나 할인 혜택이 있는지 알아보고 신청 기간을 확인하세요.','조언이 필요할 때는 무엇이 고민인지 편하게 이야기해 보세요.','일정에 쉴 시간을 넣고 무리하지 않도록 계획하세요.','정리해 둔 내용을 복습하고 이해되지 않는 부분만 표시해 보세요.','상대가 힘들어한다면 어떤 도움이 필요한지 먼저 물어보세요.']}
];
const plainLinks={육합:['함께 힘을 모으기','함께할 일이 있다면 서로 역할을 정하고 의견을 맞춰 보세요.'],충:['의견 차이와 일정 변경','약속이나 일정이 달라질 수 있으니 한 번 더 확인하고 여유를 두세요.'],해:['작은 오해 살피기','서로의 뜻을 짐작하기보다 직접 확인해 보세요.'],파:['놓친 부분 정리하기','작은 실수나 미뤄 둔 일이 없는지 살펴보세요.'],형:['반복되는 습관 점검','같은 실수가 반복되는 이유를 천천히 찾아보세요.'],자형:['스스로 만드는 부담 줄이기','자꾸 자신을 다그치고 있지는 않은지 돌아보세요.'],삼합:['힘이 모이는 관계','여러 사람이 함께할 때 의견을 나누고 힘을 모아 보세요.']};

const grades=['쉬어가기','점검','차분히','활용','집중'];
function grade(x){return '<span class="grade grade-'+x+'">'+grades[x]+'</span>'}
function card(title,content){return '<article class="f-panel"><h3>'+title+'</h3>'+content+'</article>'}
function ptext(p){return p.text+'('+p.han+')'}
function roleTag(n){return plain[n].short}
function paragraph(s){return '<p>'+e(s)+'</p>'}
function analysisHTML(a,focus,period){let p=plain[a.r],q=plain[a.sub];return '<div class="shorttag">'+e(p.short)+'</div><h3>'+e(p.title.replace(/날$/,period))+'</h3>'+paragraph(p.lead.replace(/^오늘은 /,period==='달'?'이번 달은 ':'올해는 '))+'<p><b>해 보면 좋은 일:</b> '+e(p.advice[focus])+'</p><p class="f-muted">'+e(q.extra)+'</p>'}
function render(n,t,focus,solarText,lunarText,knownTime){
 let tp=F.pillars(t),a=F.analyze(n,tp.dp),p=plain[a.r],sub=plain[a.sub],mm=F.analyze(n,tp.mp),yy=F.analyze(n,tp.yp),mr=plain[mm.r],yr=plain[yy.r],result=$('result');
 txt('resultDate',F.dateText(t)+' · 오늘의 운세');
 txt('themeTitle',p.title);
 txt('themeLead',p.lead+' '+(a.r!==a.sub?sub.extra+' ':'')+(a.links.some(x=>x.k==='충')?'약속이나 일정이 바뀌는 일이 있다면 한 번 더 확인해 보세요.':a.links.some(x=>x.k==='육합')?'주변 사람과 함께하는 일은 서로 역할을 정해 보세요.':'오늘 꼭 끝내고 싶은 일 하나를 먼저 정해 보세요.'));
 txt('themeReason','태어난 날의 사주와 오늘 날짜가 만나 어떤 흐름으로 해석되는지 살폈습니다. 오늘은 '+p.short+'에 의미를 두고, '+sub.short+'도 함께 참고할 수 있는 날로 풀이했습니다. '+(a.links.some(x=>x.k==='충')?'전통 사주에서는 서로 부딪치는 관계도 있어 일정과 약속을 확인하는 조언을 덧붙였습니다.':a.links.some(x=>x.k==='육합')?'전통 사주에서는 서로 어울리는 관계도 있어 협력을 권하는 조언을 덧붙였습니다.':'이번 달의 흐름도 함께 살펴볼 수 있습니다.'));
 $('themeTechnical').innerHTML='<b>'+e(ptext(n.dp))+' 일주(태어난 날의 간지)</b> · 오늘의 간지 '+e(ptext(tp.dp))+'<br>일간(태어난 날의 중심 글자): '+e(F.S[n.dp.s]+F.E[n.dp.e])+'<br>오늘 천간과의 십성 관계: '+e(F.roles[a.r])+' — '+e(p.short)+'<br>오늘 지지의 중심 지장간(아랫글자 안의 대표 기운): '+e(F.S[F.hidden[tp.dp.b][0]])+' · '+e(F.roles[a.sub])+' — '+e(sub.short)+'.';
 txt('focusTitle',F.focusNames[focus]);txt('focusTip',p.advice[focus]);txt('avoid',p.avoid);
 $('focusGrid').innerHTML=F.focusNames.map((name,i)=>'<article class="f-panel mini-panel"><div class="mini-heading"><h3>'+name+'</h3>'+grade(a.sc[i])+'</div>'+paragraph(p.advice[i])+'</article>').join('');
 let times=F.timing(n,t), best=times.reduce((x,y)=>y.sc[focus]>x.sc[focus]?y:x), careful=times.reduce((x,y)=>y.sc[focus]<x.sc[focus]?y:x);
 $('timeGrid').innerHTML=times.map(x=>'<div class="time-row"><span>'+x.label+'</span><b>'+plain[x.r].short+'</b>'+grade(x.sc[focus])+'</div>').join('');
 txt('timeTip',best.label+'에는 ‘'+plain[best.r].short+'’를 참고해 보세요. '+(best.sc[focus]!==careful.sc[focus]?careful.label+'에는 무리하게 일정을 넣지 말고 여유를 두세요.':'시간대마다 큰 차이는 없으니 본인에게 편한 일정을 따르세요.'));
 const links=a.links;
 const visibleLinks=[...new Set(links.map(x=>x.k))];
 $('relations').innerHTML=visibleLinks.length?visibleLinks.map(k=>'<div class="rel-row"><b>'+e(plainLinks[k][0])+'</b><p>'+e(plainLinks[k][1])+'</p></div>').join(''):'<p>오늘 특별히 신경 써야 할 관계는 두드러지지 않습니다. 평소의 일정을 차분히 이어가 보세요.</p>';
 $('relationsTechnical').innerHTML=links.length?links.map(x=>'<div class="rel-row"><b>'+e(x.label+' · '+x.text)+'</b><p>'+e(plainLinks[x.k][0])+'</p></div>').join(''):'<p>별도로 표시할 합·충·형·파·해 관계가 없습니다.</p>';
 let v=F.distribution(n),sum=v.reduce((a,b)=>a+b,0),order=v.map((x,i)=>[x,i]).sort((a,b)=>b[0]-a[0]),symbol=tp.dp.e;
 $('elementBars').innerHTML=v.map((x,i)=>'<div class="element-row"><b>'+F.E[i]+' '+F.EH[i]+'</b><div><span style="width:'+100*x/sum+'%;background:var(--el'+i+')"></span></div><span>'+Math.round(100*x/sum)+'%</span></div>').join('');
 txt('elementNote','가장 많이 나타난 기운: '+F.E[order[0][1]]+'. 가장 적게 나타난 기운: '+F.E[order[4][1]]+'. 이 비율은 다섯 가지 기운이 얼마나 들어 있는지를 보여 줍니다. 적게 나온 기운이 꼭 보완해야 할 기운이라는 뜻은 아닙니다.');
 $('lucky').innerHTML=[['오늘의 상징 색',F.colors[symbol]],['상징 숫자',F.numbers[symbol]],['상징 방향',F.directions[symbol]]].map(x=>'<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>').join('');
 let week=F.week(n,t);
 $('weekRows').innerHTML=week.map(x=>'<div class="week-row '+(x.day===t?'is-today':'')+'"><span>'+F.parts(x.day).slice(1).join('/')+' '+['월','화','수','목','금','토','일'][F.mod(x.day+3,7)]+'</span><b>'+plain[x.r].short+'</b>'+grade(x.sc[focus])+'</div>').join('');
 $('monthTheme').innerHTML=analysisHTML(mm,focus,'달');$('yearTheme').innerHTML=analysisHTML(yy,focus,'해');$('yearDetails').innerHTML='<p><b>올해의 시험·면접:</b> '+e(yr.advice[1])+'</p><p><b>올해의 금전·생활:</b> '+e(yr.advice[2])+'</p>';
 txt('monthLabel','이번 달 운세');txt('yearLabel','올해 운세');
 $('pillars').innerHTML=[['태어난 해 (연주)',n.yp],['태어난 달 (월주)',n.mp],['태어난 날 (일주)',n.dp],['태어난 시간 (시주)',n.hp]].map(([l,x])=>'<div class="pillar '+(l.includes('일주')?'master':'')+'"><span>'+l+'</span><b style="color:'+(x?'var(--el'+x.e+')':'inherit')+'">'+(x?x.han:'—')+'</b><strong>'+(x?x.text:'시간 미입력')+'</strong><small>'+(x?plain[F.role(n.dp.s,x.s)].short+' ('+F.roles[F.role(n.dp.s,x.s)]+')':'계산 제외')+'</small></div>').join('');
 txt('birthReport',solarText+' · '+lunarText+' · '+(knownTime?'입력 시각 기준':'태어난 시간은 계산에서 제외'));
 txt('todayReport','오늘의 사주 달력(해·달·날): '+[tp.yp,tp.mp,tp.dp].map(ptext).join(' / '));
 let groups=[[[8,0,4],[2,3,4]],[[11,3,7],[5,6,7]],[[2,6,10],[8,9,10]],[[5,9,1],[11,0,1]]],g=groups.find(x=>x[0].includes(n.yp.b)),stage=g[1].indexOf(tp.yp.b);txt('samjae','입춘 기준 띠: '+F.animals[n.yp.b]+'띠 · '+(stage<0?'삼재에 해당하지 않는 해': ['들삼재','눌삼재','날삼재'][stage])+' (전통 민속의 분류로 불행을 예측하는 뜻은 아닙니다.)');
 txt('boundary',n.uncertainty?'태어난 날이 계절이 바뀌는 절기 무렵입니다. 태어난 시간이나 절기 시각에 따라 사주가 달라질 수 있어 정확한 출생 시간과 천문연구원 자료를 확인하는 것이 좋습니다.':n.approx?'태어난 해의 절기 시각은 태양의 위치를 이용해 계산한 대략적인 값입니다.':'태어난 해의 절기 시각은 한국천문연구원 달력 자료를 사용했습니다.');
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
