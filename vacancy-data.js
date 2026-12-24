/* =========================================================
   🟨🟨🟨 스테이The머무름 공실 직접 수정 영역 🟨🟨🟨

   ★ 앞으로 공실 정보는 이 파일(vacancy-data.js)만 수정하세요.
   ★ 이 한 곳을 수정하면:
      1) 메인페이지 공실현황
      2) 입실 가능 현황 페이지
      3) 객실별 공실 현황
      4) 공실 캘린더
      에 함께 반영됩니다.

   [수정 방법]
   now        : 현재 바로 입실 가능한 방 수
   dates      : 앞으로 입실 가능 예정 날짜
   bookedDates: 예약이 완료된 입실 예정일과 예약 완료일
   tentativeDates : 미확정 공실 날짜 (확정 시 해당 날짜만 제거)
   confirmationNote : 객실 전체 공실 안내 문구
   confirmationNotes : 입실 예정일별 공실 확정 안내 (미확정 해제 시 자동 숨김)
   recentOn : 최근 예약 표시 갱신일 (최초 bookedOn 유지가 필요한 경우)
   tourDates  : 룸투어 예정일과 확인할 입실 가능일
   reservable : 현재 만실이어도 예약 가능하면 true
   fullLabel  : 만실일 때 화면에 공통으로 표시할 문구 (예: "8월 만실")
   unknown    : 정확한 날짜가 미정이면 사용, 아니면 null
   ========================================================= */

const VACANCY_MANAGER = {
  standard: {
    name: "스탠다드룸",
    now: 0,
    dates: ["2027-01-12", "2027-02-01", "2027-02-05", "2027-02-20", "2027-02-28"],
    tentativeDates: [],
    compactAvailableDates: [],
    compactBookedDates: ["2026-11-26", "2027-01-16"],
    bookedDates: [
      { date: "2027-01-16", bookedOn: "2026-12-15" },
      { date: "2026-12-28", bookedOn: "2026-12-09" },
      { date: "2026-12-24", bookedOn: "2026-12-04" },
      { date: "2026-12-02", bookedOn: "2026-11-23" },
      { date: "2026-11-26", bookedOn: "2026-11-23" },
      { date: "2026-11-22" },
      { date: "2026-11-21", bookedOn: "2026-11-18" },
      { date: "2026-11-17", bookedOn: "2026-11-03" },
      { date: "2026-10-24", bookedOn: "2026-10-19" },
      { date: "2026-11-20", bookedOn: "2026-10-18" },
      { date: "2026-10-13", bookedOn: "2026-10-08" },
      { date: "2026-09-21", bookedOn: "2026-09-19" },
      { date: "2026-09-17", bookedOn: "2026-09-16" },
      { date: "2026-09-13", bookedOn: "2026-09-13" },
      { date: "2026-09-28", bookedOn: "2026-09-11" }
    ],
    tourDates: [],
    reservable: true,
    fullLabel: "현재 만실",
    unknown: null
  },

  deluxe: {
    name: "디럭스룸",
    now: 0,
    dates: ["2027-01-02", "2027-01-16", "2027-01-28", "2027-01-31", "2027-02-18", "2027-03-07"],
    tentativeDates: ["2027-01-28"],
    compactAvailableDates: ["2027-03-07"],
    compactBookedDates: ["2026-10-30", "2026-11-30"],
    bookedDates: [
      { date: "2027-01-06", bookedOn: "2026-12-15" },
      { date: "2026-12-04", bookedOn: "2026-11-30", bookingOrder: 1 },
      { date: "2026-12-07", bookedOn: "2026-11-30" },
      { date: "2026-12-12", bookedOn: "2026-11-28" },
      { date: "2026-12-01", bookedOn: "2026-11-26" },
      { date: "2026-11-30", bookedOn: "2026-10-28" },
      { date: "2026-10-30", bookedOn: "2026-10-24" },
      { date: "2026-11-08", bookedOn: "2026-10-19" },
      { date: "2026-11-29", bookedOn: "2026-10-17" }
    ],
    tourDates: [],
    reservable: true,
    fullLabel: "현재 만실",
    unknown: null
  },

  suite1: {
    name: "스위트룸 1",
    now: 0,
    dates: ["2027-01-27"],
    tentativeDates: ["2027-01-27"],
    confirmationNotes: { "2027-01-27": "12월 29일 공실 여부 확정 예정" },
    bookedDates: [],
    tourDates: [],
    reservable: true,
    fullLabel: "현재 만실",
    unknown: null
  },

  suite2: {
    name: "스위트룸 2",
    now: 0,
    dates: ["2027-01-31"],
    tentativeDates: ["2027-01-31"],
    confirmationNotes: { "2027-01-31": "12월 29일 공실 여부 확정 예정" },
    bookedDates: [{ date: "2027-01-06", bookedOn: "2026-11-11", recentOn: "2026-12-21" }],
    tourDates: [],
    reservable: true,
    fullLabel: "현재 만실",
    unknown: null
  }
};

/* 41일 이상 확정 공실은 사전 예약 가능, 미확정 공실은 공실 예정입니다. */
function vacancyKstToday(){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const p={};parts.forEach(x=>{if(x.type!=='literal')p[x.type]=x.value});
  return `${p.year}-${p.month}-${p.day}`;
}
function vacancyIsTentative(date, room){
  return !!room && (room.tentativeDates||[]).includes(date);
}
function vacancyIsAdvance(date, room){
  if(vacancyIsTentative(date, room)) return true;
  const utc=x=>{const a=x.split('-').map(Number);return Date.UTC(a[0],a[1]-1,a[2]);};
  return (utc(date)-utc(vacancyKstToday()))/86400000>=41;
}
/* 만실 문구도 이 파일에서만 관리합니다. */
function vacancyEffectiveNow(room){
  if(!room) return 0;
  const dated=(room.dates||[]).filter(d=>d<=vacancyKstToday() && !(room.tentativeDates||[]).includes(d)).length;
  return Number(room.now||0)+dated;
}
function vacancyFutureDates(room){
  return (room.dates||[]).filter(d=>d>vacancyKstToday() || (room.tentativeDates||[]).includes(d));
}
function vacancyDateStatus(date, room){
  return vacancyIsTentative(date,room) ? "공실 예정" : vacancyIsAdvance(date,room) ? "사전 예약 가능" : "예약 가능";
}
function vacancyFullLabel(room){
  /* 즉시 입실은 불가능해도 확정된 입실 가능일이 있으면 '현재 만실' 대신 '예약 가능'으로 표시 */
  if(room && vacancyEffectiveNow(room)>0) return "즉시 입실 가능";
  if(room && vacancyEffectiveNow(room) === 0 && vacancyFutureDates(room).length > 0){
    return vacancyFutureDates(room).some(d=>!vacancyIsAdvance(d, room)) ? "예약 가능" : vacancyFutureDates(room).some(d=>!vacancyIsTentative(d,room)) ? "사전 예약 가능" : "공실 예정";
  }
  return (room && room.fullLabel) ? room.fullLabel : "현재 만실";
}

function vacancyStatusText(room){
  if(!room) return "";
  if(vacancyEffectiveNow(room) > 0){
    return room.name + " 즉시 입실 가능";
  }
  var statusLabel = vacancyFullLabel(room);
  var text = room.name + " " + statusLabel;
  if(room.reservable === true && statusLabel.indexOf("예약 가능") === -1 && statusLabel.indexOf("공실 예정") === -1 && vacancyFutureDates(room).length) text += " · 예약 가능";
  return text;
}

/* 화면 공통 문구 — 필요할 때 따옴표 안만 수정 */
const DISPLAY_TEXT = {
  greenLegend: "녹색 = 즉시 입실 가능",
  orangeLegend: "오렌지색 = 예약 가능 (일반 환불 규정 적용)",
  blueLegend: "파란색 = 예약 완료",
  grayLegend: "회색 = 현재 만실",

  availableNow: "즉시 입실 가능",
  fullNow: "현재 만실",
  upcoming: "예약 가능",
  booked: "예약 완료",
  roomTour: "룸투어 예정",
  unknownDate: "날짜 미정",

  calendarButton: "공실 캘린더",
  detailButton: "자세히 보기 ›",
  roomSectionTitle: "🏢 객실별 공실 현황",

  scheduleNotice: "※ 상기 일정은 변경될 수 있으며, 자세한 사항은 문의해 주세요."
};
