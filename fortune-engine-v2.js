(function(root){
'use strict';
const D=86400000,H=3600000, mod=(x,n)=>(x%n+n)%n;
const S='갑 을 병 정 무 기 경 신 임 계'.split(' '), SH='甲乙丙丁戊己庚辛壬癸'.split('');
const B='자 축 인 묘 진 사 오 미 신 유 술 해'.split(' '), BH='子丑寅卯辰巳午未申酉戌亥'.split('');
const E=['목','화','토','금','수'], EH=['木','火','土','金','水'], BE=[4,2,0,0,2,1,1,2,3,3,2,4], animals='쥐 소 호랑이 토끼 용 뱀 말 양 원숭이 닭 개 돼지'.split(' ');
const hidden=[[9],[5,9,7],[0,2,4],[1],[4,1,9],[2,4,6],[3,5],[5,3,1],[6,8,4],[7],[4,7,3],[8,0]];
const termNames='소한 대한 입춘 우수 경칩 춘분 청명 곡우 입하 소만 망종 하지 소서 대서 입추 처서 백로 추분 한로 상강 입동 소설 대설 동지'.split(' ');
// KASI calendar tables, KST date/hour/minute; for other years USNO approximate apparent longitude.
const exact={
2024:'6 0549,20 2307;4 1727,19 1313;5 1123,20 1206;4 1602,19 2300;5 0910,20 2200;5 1310,21 0551;6 2320,22 1644;7 0909,22 2355;7 1211,22 2144;8 0400,23 0715;7 0720,22 0456;7 0017,21 1821',
2025:'5 1133,20 0500;3 2310,18 1907;5 1707,20 1801;4 2149,20 0456;5 1457,21 0355;5 1857,21 1142;7 0505,22 2229;7 1452,23 0534;7 1752,23 0319;8 0941,23 1251;7 1304,22 1036;7 0605,22 0003',
2026:'5 1723,20 1045;4 0502,19 0052;5 2259,20 2346;5 0340,20 1039;5 2049,21 0937;6 0048,21 1725;7 1057,23 0413;7 2043,23 1119;7 2341,23 0905;8 1529,23 1838;7 1852,22 1623;7 1153,22 0550',
2027:'5 2310,20 1630;4 1046,19 0633;6 0440,21 0525;5 0917,20 1618;6 0225,21 1518;6 0626,21 2311;7 1637,23 1005;8 0227,23 1714;8 0528,23 1502;8 2117,24 0033;8 0039,22 2216;7 1738,22 1142'};
function dayNum(y,m,d){return Date.UTC(y,m-1,d)/D}
function parts(n){let d=new Date(n*D);return [d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]}
function dateText(n){return parts(n).join('. ')}
function koreanNow(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return dayNum(+p.year,+p.month,+p.day)}
function stamp(n,h=12,m=0){return n*D+(h-9)*H+m*60000}
function longitude(t){const d=t/D+2440587.5-2451545,g=(357.529+0.98560028*d)*Math.PI/180;return mod(280.459+0.98564736*d+1.915*Math.sin(g)+0.020*Math.sin(2*g),360)}
const cache=new Map();
function terms(y){if(cache.has(y))return cache.get(y);let out=[];
 if(exact[y]){exact[y].split(';').forEach((m,i)=>m.split(',').forEach((x,j)=>{let [d,hm]=x.split(' ');out.push({i:i*2+j,t:stamp(dayNum(y,i+1,+d),+hm.slice(0,2),+hm.slice(2)),exact:true})}))}
 else for(let i=0;i<24;i++){let target=mod(285+15*i,360),mid=Date.UTC(y,Math.floor(i/2),i%2?21:6),lo=mid-5*D,hi=mid+5*D;for(let j=0;j<40;j++){let a=(lo+hi)/2;if(mod(longitude(a)-target+180,360)-180<0)lo=a;else hi=a;}out.push({i,t:(lo+hi)/2,exact:false})}
 cache.set(y,out);return out}
function pillar(s,b){s=mod(s,10);b=mod(b,12);return {s,b,e:Math.floor(s/2),text:S[s]+B[b],han:SH[s]+BH[b]}}
function gz(n){return pillar(mod(n,10),mod(n,12))}
function pillars(n,minute=null){const [y]=parts(n),time=stamp(n,minute===null?12:Math.floor(minute/60),minute===null?0:minute%60),all=[...terms(y-1),...terms(y),...terms(y+1)],before=all.filter(x=>x.t<=time),jie=before.filter(x=>x.i%2===0).at(-1),last=before.at(-1),next=all.find(x=>x.t>time);
 const sy=time>=terms(y)[2].t?y:y-1,yp=gz(sy-1984),mb=mod(jie.i/2+1,12),mp=pillar((yp.s%5)*2+2+mod(mb-2,12),mb);
 const dp=gz(n+2440588+49),hb=minute===null?null:Math.floor((minute+60)/120)%12,hp=hb===null?null:pillar((dp.s%5)*2+hb,hb);
 const uncertainty=all.filter(x=>x.i%2===0).some(x=>{let t=x.t+9*H;return minute===null? t>=n*D-(x.exact?0:2*H)&&t<(n+1)*D+(x.exact?0:2*H):Math.abs(x.t-time)<(x.exact?60000:2*H)});
 return {yp,mp,dp,hp,term:termNames[last.i],next:termNames[next.i],nextT:next.t,uncertainty,approx:!exact[y]}}
function lunarRows(){return root.STAY_LUNAR_MONTHS||[]}
function lunarToSolar(y,m,d,leap){const rows=lunarRows(),i=rows.findIndex(r=>r[1]===y&&r[2]===m&&r[3]===+leap);if(i<0||i+1===rows.length)throw Error('해당 음력 월이 존재하지 않습니다. 윤달 여부를 확인하세요.');if(d<1||d>rows[i+1][0]-rows[i][0])throw Error('선택한 음력 월에는 해당 날짜가 없습니다.');return rows[i][0]+d-1}
function lunarMonths(y){const rows=lunarRows();return rows.map((r,i)=>({r,i})).filter(x=>x.r[1]===y&&x.i+1<rows.length).map(({r,i})=>({month:r[2],leap:!!r[3],days:rows[i+1][0]-r[0]}))}
function toLunar(n){const rows=lunarRows();let lo=0,hi=rows.length-1;while(lo<hi){let m=Math.ceil((lo+hi)/2);if(rows[m][0]<=n)lo=m;else hi=m-1}let r=rows[lo];return {y:r[1],m:r[2],d:n-r[0]+1,leap:!!r[3]}}
const roles=['비견','겁재','식신','상관','편재','정재','편관','정관','편인','정인'];
function role(day,other){let g=mod(Math.floor(other/2)-Math.floor(day/2),5),same=day%2===other%2;return [same?0:1,same?2:3,same?4:5,same?6:7,same?8:9][g]}
const branchPairs={육합:[[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]],충:[[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]],해:[[0,7],[1,6],[2,5],[3,4],[8,11],[9,10]],파:[[0,9],[1,4],[2,11],[3,6],[5,8],[7,10]],형:[[0,3],[2,5],[5,8],[2,8],[1,7],[7,10],[1,10]]};
const triads=[[8,0,4],[11,3,7],[2,6,10],[5,9,1]];
function connections(natal,p){let arr=[];for(let [label,np] of [['연지',natal.yp],['월지',natal.mp],['일지',natal.dp],['시지',natal.hp]]){if(!np)continue;let a=np.b,b=p.b;for(let [k,pairs] of Object.entries(branchPairs))if(pairs.some(([x,y])=>x===a&&y===b||x===b&&y===a))arr.push({label,k,text:B[a]+B[b]+' '+k});if(a===b&&[4,6,9,11].includes(a))arr.push({label,k:'자형',text:B[a]+B[b]+' 자형'});}
 let set=new Set([natal.yp,natal.mp,natal.dp,natal.hp,p].filter(Boolean).map(x=>x.b));triads.forEach(t=>{if(t.includes(p.b)&&t.every(b=>set.has(b)))arr.push({label:'원국·운',k:'삼합',text:t.map(b=>B[b]).join('')+' 삼합 구성'})});return arr}
function distribution(n){let v=[0,0,0,0,0];for(let p of [n.yp,n.mp,n.dp,n.hp].filter(Boolean)){v[p.e]+=1;let h=hidden[p.b],w=h.length===1?[1]:h.length===2?[.7,.3]:[.6,.25,.15];h.forEach((s,i)=>v[Math.floor(s/2)]+=w[i])}return v}
function analyze(n,p){const r=role(n.dp.s,p.s),sub=role(n.dp.s,hidden[p.b][0]),links=connections(n,p);const sc=profiles[r].ratings.map((x,i)=>Math.round((x*2+profiles[sub].ratings[i])/3));return {p,r,sub,links,sc}}
// Editorial interpretations: one theme and concrete actions for each of the ten traditional relations.
// Ratings are relative editorial emphasis (0–4), never empirical odds.
const profiles=[
{title:'내 기준을 다시 세우는 날',meaning:'독립성·동료·자기 주도',lead:'남의 진도표나 속도보다 자신이 정한 기준을 확인하는 데 의미를 두는 흐름입니다. 스스로 결정하되, 혼자 해결하려다 시간을 과하게 쓰지 않도록 균형을 잡아 보세요.',advice:['기출 한 세트를 혼자 풀고, 답을 고른 근거를 옆에 한 줄씩 남겨 보세요.','모의고사 성적을 타인과 비교하기 전에 지난 회차의 본인 오답 유형부터 확인하세요.','수업·교재 구매는 내가 실제로 소화할 수 있는 분량인지 먼저 따져 보세요.','의견이 달라도 상대의 공부 방식까지 바꾸려 하기보다 서로의 경계를 존중해 보세요.','혼자 일과를 책임지려다 쉬는 시간을 잊지 않도록 일정에 휴식을 넣어 보세요.','가장 중요한 과제 하나를 선택하고 시작·종료 시간을 미리 적어 두세요.'],ratings:[4,3,2,2,2,4],avoid:'비교에 휩쓸려 계획을 통째로 바꾸기'},
{title:'경쟁을 자극이 아닌 추진력으로',meaning:'경쟁·협력·자원 분배',lead:'주변의 속도가 눈에 들어올 수 있다는 상징입니다. 새로운 경쟁을 만드는 것보다 함께 쓰는 시간과 자원을 명확히 구분하는 데 초점을 맞춰 보세요.',advice:['스터디에서 서로 틀린 문제를 한 개씩 설명하고 해결 여부를 확인해 보세요.','시간 제한이 있는 짧은 문제 세트로 본인의 속도를 점검하세요.','공동 구매나 모임 비용은 분담 기준을 먼저 확인하고 결정하세요.','부탁을 무리하게 수락하지 말고 가능한 범위와 시간을 분명히 말해 보세요.','과도한 일정 경쟁 대신 평소의 식사·수면 시간표를 지켜 보세요.','정보를 모을 시간을 정하고, 정해진 시간이 지나면 본인의 과제로 돌아오세요.'],ratings:[3,4,1,3,2,4],avoid:'타인의 성과를 보고 즉흥적으로 지출하거나 무리한 목표를 세우기'},
{title:'배운 것을 결과물로 만드는 날',meaning:'표현·생산·꾸준한 성취',lead:'지식을 머릿속에만 두지 않고 눈에 보이는 결과로 정리하는 흐름으로 해석합니다. 부담이 작은 과제를 완성해 다음 단계의 발판으로 삼아 보세요.',advice:['빈 종이에 배운 개념의 구조를 그린 뒤 기본서와 대조해 빠진 연결을 찾아 보세요.','서술형 답안 한 개를 제한 시간에 작성하고 채점 기준을 대조하세요.','사용 중인 물건·서비스의 활용도를 점검하고 이미 가진 자원을 먼저 써 보세요.','설명을 부탁받았다면 결론을 먼저 말하고 구체적인 예를 하나 덧붙여 보세요.','일정을 연속으로 채우지 말고 과제 사이에 짧은 휴식을 두세요.','작은 결과물 하나를 완성한 뒤 다음 할 일을 정해 보세요.'],ratings:[4,4,3,3,3,4],avoid:'완성 직전 새 과제로 넘어가 미완성만 쌓기'},
{title:'익숙한 답에 한 번 더 질문하는 날',meaning:'비판·창의·표현의 날카로움',lead:'규칙과 설명의 빈틈을 발견하는 상징이 강합니다. 관찰이 날카로워지는 상황에서는 말의 정확성과 전달 방식까지 함께 챙겨 보세요.',advice:['기출 오답 선지에서 단어 하나가 왜 틀렸는지 원칙과 예외를 나누어 보세요.','답안의 주장·근거·반례를 따로 표시해 논리적 비약을 찾아 보세요.','광고 문구나 계약 조건의 예외 조항을 읽고 실제 필요와 구분해 보세요.','지적할 일이 있다면 사실과 요청을 분리해 짧고 구체적으로 전달하세요.','과하게 몰입한 상태라면 화면에서 벗어나 잠깐 휴식을 취하세요.','문제를 발견하는 시간과 직접 수정하는 시간을 분리해 보세요.'],ratings:[4,4,2,1,2,3],avoid:'확인되지 않은 정보나 불만을 즉시 단정하기'},
{title:'새로운 기회를 비교해 보는 날',meaning:'외부 자원·교류·유연한 선택',lead:'여러 경로에서 정보와 선택지가 들어오는 모습으로 해석합니다. 선택의 폭을 넓히되, 모든 기회를 동시에 잡으려 하지 않는 것이 핵심입니다.',advice:['서로 다른 교재의 같은 단원 설명을 비교해 본인에게 맞는 한 방법만 선택하세요.','새로운 문제 유형을 한 묶음만 풀고 기존 전략과 차이를 기록해 보세요.','할인·특가가 있더라도 실제 사용 빈도와 추가 비용을 먼저 비교하세요.','새로운 사람에게 질문할 때 원하는 정보와 질문 범위를 분명히 해 보세요.','외출이나 약속이 많다면 일과 중 회복할 빈 시간을 확보해 보세요.','새로운 제안을 기록한 뒤 기존 목표에 맞는지 저녁에 다시 검토하세요.'],ratings:[3,3,4,4,2,3],avoid:'기회라는 이유만으로 검증 없이 결제·약속하기'},
{title:'작은 실속을 쌓는 날',meaning:'관리·실용·지속성',lead:'정해진 자원을 효율적으로 쓰고 결과를 꾸준히 확인하는 쪽에 초점을 둡니다. 눈에 띄는 변화보다 누적되는 작은 진전을 기록해 보세요.',advice:['복습할 페이지 수를 현실적으로 정해 실제 완료량을 기록하세요.','최근 오답에서 반복되는 실수 하나를 골라 확인 절차를 만들어 보세요.','한 달 고정비와 변동 지출 중 하나를 골라 사용 내역을 검토하세요.','약속한 시각과 역할을 지키고 변경이 필요하면 미리 알려 주세요.','수면과 식사 시간을 평소와 비슷하게 유지해 보세요.','이번 주 해야 할 일을 필요한 시간순으로 정리하고 일정표에 배치하세요.'],ratings:[3,4,4,3,4,4],avoid:'성급한 성과 기대 때문에 이미 잘 작동하는 루틴 버리기'},
{title:'압박을 준비의 신호로 바꾸는 날',meaning:'도전·책임·긴장 조절',lead:'외부 기준이나 마감이 부담으로 다가오는 상황을 상징합니다. 압박을 없애려 하기보다 할 일을 쪼개고 필요한 도움을 구하는 데 의미를 두세요.',advice:['가장 어려운 단원을 짧은 단위로 나누어 시작하고, 모르는 부분은 질문으로 남겨 보세요.','시험을 가정한 짧은 시간 제한 연습 뒤 긴장으로 놓친 실수를 따로 기록하세요.','마감이 있는 납부나 행정 업무는 날짜와 조건을 공식 안내에서 확인하세요.','상대 요구가 과도하면 할 수 있는 일과 할 수 없는 일을 분명히 구분하세요.','자기 한계를 시험하려 하지 말고 긴장될 때는 잠시 속도를 늦추세요.','마감이 가까운 일의 최소 완료 조건부터 정하고 순서대로 진행하세요.'],ratings:[3,4,2,2,1,4],avoid:'긴장한 상태에서 모든 일을 한꺼번에 해결하려 하기'},
{title:'원칙과 절차가 든든한 날',meaning:'규칙·책임·공적 기준',lead:'기준이 있는 일과 준비한 실력을 확인하는 데 무게를 두는 상징입니다. 감으로 넘기기보다 규정과 근거를 차분히 확인해 보세요.',advice:['시험 범위와 출제 기준에 맞춰 누락된 단원을 체크하세요.','응시표·수험 규정·제출 서류를 공식 공고와 대조해 보세요.','계약이나 정기결제의 날짜·조건을 확인한 뒤 결정하세요.','공동생활 규칙이나 약속을 존중하고 필요한 조정은 사전에 이야기하세요.','업무·공부의 종료 시점을 정하고 충분히 쉬어 다음 날에 대비하세요.','해야 할 일의 기준을 먼저 적고 끝난 뒤 한 번 더 확인하세요.'],ratings:[4,4,3,3,3,4],avoid:'형식과 완벽함에 매여 필요한 행동을 미루기'},
{title:'다른 각도에서 이해하는 날',meaning:'탐색·직관·깊은 사고',lead:'정답에 이르는 다른 경로를 찾아보는 흐름입니다. 흥미로운 정보가 많아져도 핵심 주제를 벗어나지 않도록 질문 하나에 집중해 보세요.',advice:['막힌 개념의 다른 설명을 찾아 본 뒤 기존 이해와 연결점을 적어 보세요.','기출에서 반복되는 함정의 공통 구조를 찾아 정리하세요.','새로운 학습 도구나 서비스는 체험 범위에서 충분히 비교해 보세요.','답을 곧바로 내기보다 상대의 말에서 실제로 궁금한 부분을 확인하세요.','몰입과 휴식을 구분하고 평소의 생활 리듬을 유지하세요.','읽을 자료의 개수를 제한하고 마지막에 세 문장으로 요약하세요.'],ratings:[4,3,2,2,3,3],avoid:'자료 수집만 계속하고 실제 연습을 미루기'},
{title:'기초와 지원을 다시 확인하는 날',meaning:'학습·돌봄·근거·지원',lead:'기존 자료를 이해하고 필요한 지원을 활용하는 상징입니다. 혼자 감당하기보다 이미 준비된 교재·공식 안내·도움을 점검해 보세요.',advice:['기본서의 목차를 보고 기억나는 내용을 먼저 말한 뒤 원문을 확인하세요.','헷갈리는 개념은 해설의 근거를 확인하고 자기 말로 다시 설명해 보세요.','수험 지원이나 할인 등의 공식 자격·신청기한을 확인해 보세요.','조언이 필요하다면 현재 고민과 원하는 도움을 구체적으로 설명하세요.','일정에 충분한 휴식 시간을 두고 무리하지 않는 방식으로 계획하세요.','정리한 노트를 복습하고 아직 이해되지 않은 부분만 표시하세요.'],ratings:[4,3,3,4,4,3],avoid:'정보나 조언만 받아들이고 스스로 확인하는 단계 생략하기'}
];
const loveTips=[
'상대의 속도와 나의 속도를 비교하지 말고 각자가 편한 연락 빈도를 이야기해 보세요.',
'호감이 있더라도 타인과 비교하거나 관심을 시험하기보다 솔직하게 작은 안부를 전해 보세요.',
'정성 어린 말이나 함께할 수 있는 작은 활동을 제안해 보세요. 상대방의 일정을 먼저 존중하세요.',
'불편한 점이 있다면 비난 대신 자신이 느낀 감정과 원하는 변화를 구분해 이야기해 보세요.',
'새로운 만남에 열려 있되 부담스러운 약속은 천천히 검토하세요. 익숙한 관계에서도 서로의 관심사를 물어보세요.',
'말보다 약속을 지키는 태도에 집중해 보세요. 상대가 편안해하는 배려와 본인의 경계도 함께 생각하세요.',
'관계에 대한 압박이나 조급함이 생길 때는 곧바로 결론 내리지 말고 서로 편안한 시간을 선택해 대화하세요.',
'관계에서 기대하는 기준과 약속을 이야기해 보세요. 일방적인 기준이 되지 않도록 상대의 의견도 듣는 것이 중요합니다.',
'상대가 무슨 뜻으로 말했을지 추측하는 대신 직접 확인해 보세요. 오해가 풀릴 여지를 남기는 대화가 좋습니다.',
'상대가 힘들어하는 일을 대신 해결하기보다 어떤 도움이 필요한지 먼저 물어보세요. 혼자만의 시간도 존중해 주세요.'];
profiles.forEach((p,i)=>{p.advice.push(loveTips[i]);p.ratings.push([3,2,4,2,4,4,2,3,2,4][i])});
const focusNames=['학업운','시험·면접운','금전·생활운','인간관계운','컨디션 관리','일과·직업운','애정·연애운'];
const focusMap={study:0,exam:1,money:2,relation:3,health:4,work:5,love:6};
const branchNotes={육합:'협력과 조율에 초점을 두되 결과를 확약하지 않습니다.',충:'일정이나 관점의 차이를 확인하고, 변경 사항에 여유를 두는 상징입니다.',해:'겉으로 드러나지 않는 오해를 줄이기 위해 확인을 권합니다.',파:'작은 어긋남을 점검하고 미완성 과제를 마무리하는 해석입니다.',형:'반복되는 긴장이나 습관을 돌아보는 상징입니다.',자형:'같은 패턴을 반복하지 않는지 돌아보는 상징입니다.',삼합:'여러 조건이 모이는 형태입니다. 실제 합화나 길흉의 확정은 하지 않습니다.'};
const colors=['초록·청록','주황·붉은색','베이지·황토색','아이보리·흰색','남색·검정'],directions=['동쪽','남쪽','중앙','서쪽','북쪽'],numbers=['3·8','2·7','5·10','4·9','1·6'];
function getPeriod(n,day,level){let p=pillars(day);return analyze(n,p[level])}
function week(n,t){let mon=t-mod(t+3,7);return Array.from({length:7},(_,i)=>{let d=mon+i;return {day:d,...getPeriod(n,d,'dp')}})}
function timing(n,t){let d=pillars(t);return [[8,'아침 07–09시'],[10,'오전 09–11시'],[12,'점심 11–13시'],[14,'오후 13–15시'],[16,'오후 15–17시'],[18,'저녁 17–19시'],[20,'저녁 19–21시']].map(([h,label])=>({label,...analyze(n,pillars(t,h*60).hp)}))}
root.StayFortune={D,S,SH,B,BH,E,EH,BE,animals,hidden,roles,profiles,focusNames,focusMap,branchNotes,colors,directions,numbers,dayNum,parts,dateText,koreanNow,terms,pillars,role,distribution,connections,analyze,lunarToSolar,lunarMonths,toLunar,getPeriod,week,timing,mod};
})(typeof window==='undefined'?globalThis:window);
