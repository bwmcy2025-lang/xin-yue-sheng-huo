// 心悅生活前端設定
// GAS 網頁應用程式 URL：報名資料會送到這裡，再寫入 Google 試算表「心悅生活報名名單」。
const GAS_URL = 'https://script.google.com/macros/s/AKfycbzCBWl0gznAd5KAHKOgQigwyJPmLjcxKsp4negpXVHQ_JkMcS4gmdSAk9FlYOWjV9Uv/exec';

// 課程資料：新增課程時，複製一筆物件並修改內容即可。
// 範例：{ id: '2027-01-07', title: '五感體驗・手作香氛', date: '2027-01-07', time: '上午9:30', location: '待公布', fee: '福智好友優惠價', capacity: 20 }
const COURSES = [
  {
    id: '2026-12-27-dulishan-hiking',
    title: '獨立山步道健行',
    shortTitle: '獨立山健行',
    date: '2026-12-27',
    time: '07:20–13:00',
    location: '永光（07:20 集合）',
    fee: '免費',
    description: '08:10 抵達樟腦寮車站、獨立山步道、11:00 抵達奉天岩休息用餐、13:00 回程。自備飲用水與午餐。',
    mapUrl: 'https://maps.app.goo.gl/Qba7Fw7E6TyVuq2f8',
  },
  {
    id: '2027-01-21-jelly-flower',
    title: '藝術果凍花',
    shortTitle: '藝術果凍花',
    date: '2027-01-21',
    time: '上午9:30-11:00',
    location: '斗六市慶生路6號3樓 支苑3-3教室',
    fee: '免費教學。團購材料每堂課100元。',
    description: '講師：賴青玉（2026臺北國際廚藝賽-果凍花銀牌）。',
  },
  {
    id: '2027-03-04-jelly-flower',
    title: '藝術果凍花',
    shortTitle: '藝術果凍花',
    date: '2027-03-04',
    time: '上午9:30-11:00',
    location: '斗六市慶生路6號3樓 支苑3-3教室',
    fee: '免費教學。團購材料每堂課100元。',
    description: '講師：賴青玉（2026臺北國際廚藝賽-果凍花銀牌）。',
  },
  {
    id: '2027-02-11-essential-oil',
    title: '精油理療',
    shortTitle: '精油理療',
    date: '2027-02-11',
    time: '上午9:30',
    description: '講師：蔡秀梅。',
  },
  {
    id: '2027-03-11-essential-oil',
    title: '精油理療',
    shortTitle: '精油理療',
    date: '2027-03-11',
    time: '上午9:30',
    description: '講師：蔡秀梅。',
  },
  {
    id: '2027-04-08-essential-oil',
    title: '精油理療',
    shortTitle: '精油理療',
    date: '2027-04-08',
    time: '上午9:30',
    description: '講師：蔡秀梅。',
  },
  {
    id: '2027-02-25-coffee',
    title: '咖啡養生',
    shortTitle: '咖啡養生',
    date: '2027-02-25',
    time: '上午9:30',
  },
  {
    id: '2027-03-18-patchwork',
    title: '拼布手作（3/18、3/25）',
    shortTitle: '拼布手作',
    date: '2027-03-18',
    time: '上午9:30',
    description: '拼布手作共兩堂：3/18、3/25，報名一次即可。',
  },
  {
    id: '2027-03-25-patchwork-calendar',
    title: '拼布手作（3/18、3/25）',
    shortTitle: '拼布手作',
    date: '2027-03-25',
    time: '上午9:30',
    description: '拼布手作共兩堂：3/18、3/25，報名一次即可。',
    calendarOnly: true,
  },
  {
    id: '2027-04-15-coffee',
    title: '咖啡養生',
    shortTitle: '咖啡養生',
    date: '2027-04-15',
    time: '上午9:30',
  },
  {
    id: '2027-04-01-veggie-cooking',
    title: '蔬食煮藝',
    shortTitle: '蔬食煮藝',
    date: '2027-04-01',
    time: '10:30-11:30',
    location: '斗六市慶生路6號-里仁/雲林支苑',
    description: '🌿 顛覆傳統的蔬食盛宴！運用鮮蔬與天然香料，引出食材最極致的甘甜與層次，讓每一口都是驚豔的美味享受。免費參加，請先報名。',
  },
  {
    id: '2027-04-22-jelly-flower',
    title: '藝術果凍花',
    shortTitle: '藝術果凍花',
    date: '2027-04-22',
    time: '上午9:30-11:00',
    location: '斗六市慶生路6號3樓 支苑3-3教室',
    fee: '免費教學。團購材料每堂課100元。',
    description: '講師：賴青玉（2026臺北國際廚藝賽-果凍花銀牌）。',
  },
  {
    id: '2027-01-28-jelly-flower',
    title: '藝術果凍花',
    shortTitle: '藝術果凍花',
    date: '2027-01-28',
    time: '上午9:30-11:00',
    location: '斗六市慶生路6號3樓 支苑3-3教室',
    fee: '免費教學。團購材料每堂課100元。',
    description: '講師：賴青玉（2026臺北國際廚藝賽-果凍花銀牌）。',
  },
  {
    id: '2027-01-14-veggie-cooking',
    title: '蔬食煮藝',
    shortTitle: '蔬食煮藝',
    date: '2027-01-14',
    time: '10:30-11:30',
    location: '斗六市慶生路6號-里仁/雲林支苑',
    description: '🌿 顛覆傳統的蔬食盛宴！運用鮮蔬與天然香料，引出食材最極致的甘甜與層次，讓每一口都是驚豔的美味享受。免費參加，請先報名。',
  },
  { id: '2027-01-09-youcheliao-trail', title: '油車寮步道', shortTitle: '油車寮步道', date: '2027-01-09', calendarOnly: true },
  { id: '2027-01-23-xitou-qilianfeng', title: '溪頭七連峰', shortTitle: '溪頭七連峰', date: '2027-01-23', calendarOnly: true },
  { id: '2027-02-18-butter-tea', title: '酥油茶', shortTitle: '酥油茶', date: '2027-02-18', calendarOnly: true },
  { id: '2027-02-13-puli-guanyin-waterfall', title: '埔里觀音瀑布', shortTitle: '埔里觀音瀑布', date: '2027-02-13', calendarOnly: true },
  { id: '2027-02-27-observatory-traverse', title: '天文台縱走', shortTitle: '天文台縱走', date: '2027-02-27', calendarOnly: true },
  { id: '2027-03-14-linnei-longguomai', title: '林內龍過脈', shortTitle: '林內龍過脈', date: '2027-03-14', calendarOnly: true },
  { id: '2027-03-27-yunjia-eight-peaks', title: '雲嘉八連峰', shortTitle: '雲嘉八連峰', date: '2027-03-27', calendarOnly: true },
  { id: '2027-04-11-songbailing', title: '松柏嶺', shortTitle: '松柏嶺', date: '2027-04-11', calendarOnly: true },
  { id: '2027-04-24-tataka', title: '塔塔加', shortTitle: '塔塔加', date: '2027-04-24', calendarOnly: true },
  { id: '2027-01-07-video-editing', title: '影音剪輯', shortTitle: '影音剪輯', date: '2027-01-07', calendarOnly: true },
];

const homeView = document.getElementById('home-view');
const registerView = document.getElementById('register-view');
const calendarGrid = document.getElementById('calendar-grid');
const calendarTitle = document.getElementById('calendar-title');
const courseList = document.getElementById('course-list');
const courseSelect = document.getElementById('course-select');
const form = document.getElementById('registration-form');
const formMessage = document.getElementById('form-message');
const submitButton = document.getElementById('submit-button');
const successCard = document.getElementById('success-card');
const successSummary = document.getElementById('success-summary');
const courseView = document.getElementById('course-view');

const CAPACITY = 8;
let registrationCounts = {};
let countsLoaded = false;
let visibleMonth = new Date();
visibleMonth.setDate(1);

function showView() {
  const isRegister = location.hash.startsWith('#register');
  const isCourse = location.hash.startsWith('#course');
  homeView.hidden = isRegister || isCourse;
  registerView.hidden = !isRegister;
  courseView.hidden = !isCourse;
  if (isCourse) { renderCourseIntro(); window.scrollTo({ top: 0 }); }
  if (isRegister) {
    const params = new URLSearchParams(location.hash.split('?')[1] || '');
    const courseId = params.get('course');
    if (courseId) {
      const target = COURSES.find((course) => course.id === courseId);
      if (target && isRegistrationOpen(target)) {
        courseSelect.value = courseId;
      } else if (target) {
        // 已截止報名的活動不留在 #register 頁面。
        courseSelect.value = '';
        formMessage.textContent = '此活動報名已截止（活動日前 2 日截止）。';
      }
    }
    window.scrollTo({ top: 0 });
    refreshCounts();
  }
}

// 報名截止：活動日前 2 日（含當日 23:59）。截止後主頁面下架活動宣傳，只保留日曆紀錄。
function registrationDeadline(course) {
  const deadline = new Date(`${course.date}T23:59:59`);
  deadline.setDate(deadline.getDate() - 2);
  return deadline;
}
function isRegistrationOpen(course) {
  return new Date() <= registrationDeadline(course);
}
function deadlineLabel(course) {
  const d = registrationDeadline(course);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function courseLabel(course) {
  return `${course.date} ${course.time || ''}｜${course.title}`.trim();
}
function courseDisplayLabel(course) {
  const d = course.date.slice(5).replace('-', '/');
  return `${d} ${course.time || ''}｜${course.title}`.trim();
}

function remainingSeats(course) {
  return Math.max(0, CAPACITY - (registrationCounts[courseLabel(course)] || 0));
}
async function refreshCounts() {
  try {
    const res = await fetch(`${GAS_URL}?action=counts`, { cache: 'no-store' });
    const data = await res.json();
    if (data && data.ok) { registrationCounts = data.counts || {}; countsLoaded = true; }
  } catch (e) { /* 讀不到時先顯示上限，送出前會再檢查 */ }
  const current = courseSelect.value;
  renderCourseOptions();
  if (current) courseSelect.value = current;
  updateParticipantsMax();
}
function updateParticipantsMax() {
  const input = form.querySelector('input[name="participants"]');
  const selected = COURSES.find((course) => course.id === courseSelect.value);
  const remainingEl = document.getElementById('remaining-seats');
  if (remainingEl) {
    if (selected && countsLoaded) {
      const remain = remainingSeats(selected);
      remainingEl.textContent = remain === 0 ? '（已額滿）' : `（還剩 ${remain} 位）`;
      remainingEl.hidden = false;
    } else {
      remainingEl.textContent = '';
      remainingEl.hidden = true;
    }
  }
  if (input && selected) {
    const remain = remainingSeats(selected);
    input.max = String(Math.max(1, remain));
    if (Number(input.value) > remain && remain > 0) input.value = String(remain);
  }
}
function renderCourseOptions() {
  courseSelect.innerHTML = '<option value="">請選擇想報名的課程</option>';
  COURSES.filter((course) => isRegistrationOpen(course) && !course.calendarOnly).sort((a, b) => a.date.localeCompare(b.date)).forEach((course) => {
    const option = document.createElement('option');
    option.value = course.id;
    const remain = remainingSeats(course);
    option.textContent = courseDisplayLabel(course);
    option.disabled = countsLoaded && remain === 0;
    courseSelect.appendChild(option);
  });
  if (COURSES.filter((course) => isRegistrationOpen(course) && !course.calendarOnly).length === 0) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = '目前沒有開放報名的活動';
    option.disabled = true;
    courseSelect.appendChild(option);
  }
}

function renderCourseList() {
  // 主頁面不放活動宣傳，只保留日曆紀錄。
  courseList.innerHTML = '';
}

function renderCalendar() {
  const now = new Date();
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  if (visibleMonth < currentMonthStart) visibleMonth = new Date(currentMonthStart);
  const prevBtn = document.getElementById('prev-month');
  if (prevBtn) {
    const atCurrent = visibleMonth.getFullYear() === now.getFullYear() && visibleMonth.getMonth() === now.getMonth();
    prevBtn.disabled = atCurrent;
    prevBtn.style.opacity = atCurrent ? '0.3' : '';
  }
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  calendarTitle.textContent = `${year} 年 ${month + 1} 月`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  let html = weekdays.map((day) => `<div class="weekday">${day}</div>`).join('');
  html += '<div class="day empty"></div>'.repeat(firstDay);

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateText = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayCourses = COURSES.filter((course) => course.date === dateText);
    const courseHtml = dayCourses.map((course) => `<span class="course-dot">● ${course.shortTitle || course.title}</span>`).join('');
    html += `<div class="day${dayCourses.length ? ' has-course' : ''}" data-date="${dateText}">${day}${courseHtml}</div>`;
  }
  calendarGrid.innerHTML = html;

  calendarGrid.querySelectorAll('.has-course').forEach((cell) => {
    cell.addEventListener('click', () => {
      const course = COURSES.find((item) => item.date === cell.dataset.date);
      if (course && isRegistrationOpen(course)) location.hash = `#register?course=${encodeURIComponent(course.calendarOnly ? '2027-03-18-patchwork' : course.id)}`;
    });
  });
}

document.getElementById('prev-month').addEventListener('click', () => {
  const now = new Date();
  if (visibleMonth.getFullYear() === now.getFullYear() && visibleMonth.getMonth() === now.getMonth()) return;
  visibleMonth.setMonth(visibleMonth.getMonth() - 1);
  renderCalendar();
});
document.getElementById('next-month').addEventListener('click', () => {
  visibleMonth.setMonth(visibleMonth.getMonth() + 1);
  renderCalendar();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  formMessage.className = 'form-message';
  formMessage.textContent = '';

  if (!form.checkValidity()) {
    formMessage.textContent = '請確認必填欄位都已填寫，並勾選同意聯絡。';
    form.reportValidity();
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  if (!String(data.phone || '').trim() && !String(data.lineId || '').trim()) {
    formMessage.textContent = '請填寫聯絡電話或 Line ID，擇一填寫即可。';
    return;
  }
  const selected = COURSES.find((course) => course.id === data.course);
  await refreshCounts();
  if (selected && remainingSeats(selected) < Number(data.participants || 1)) {
    formMessage.textContent = `此課程剩下 ${remainingSeats(selected)} 位，請調整報名人數或選擇其他課程。`;
    return;
  }
  if (selected && !isRegistrationOpen(selected)) {
    formMessage.textContent = '此活動報名已截止（活動日前 2 日截止）。';
    return;
  }
  const payload = {
    course: selected ? courseLabel(selected) : data.course,
    name: data.name,
    phone: data.phone || '',
    lineId: data.lineId || '',
    email: data.lineId || '',
    participants: data.participants,
    note: [data.friendStatus || '', data.note || ''].filter(Boolean).join('｜'),
    source: '心悅生活網站（GitHub 前端）',
    submittedAt: new Date().toISOString(),
  };

  submitButton.disabled = true;
  submitButton.textContent = '送出中…';

  try {
    // 以 text/plain 送出可避免瀏覽器預檢；GAS 端會解析 JSON 內容並寫入試算表。
    await fetch(GAS_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    form.hidden = true;
    successCard.hidden = false;
    refreshCounts();
    successSummary.textContent = `${payload.name}，你已報名「${payload.course}」，共 ${payload.participants} 人。我們會再與你聯絡確認，期待與你相見。`;
  } catch (error) {
    formMessage.textContent = '送出時發生問題，請檢查網路後再試一次。';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = '送出報名';
  }
});


const CARD_IMAGES = { '藝術果凍花': 'jelly-flower.jpg', '咖啡養生': 'coffee.jpg', '拼布手作（3/18、3/25）': 'patchwork.jpg', '精油理療': 'essential-oil.jpg', '蔬食煮藝': 'veggie.jpg' };
const SLIDE_EMOJI = { '藝術果凍花': '🌸', '春節花藝': '🧧', '精油理療': '🌿', '講茶-酥油茶': '🍵', '講茶-普洱': '🍵', '咖啡養生': '☕', '拼布手作（3/18、3/25）': '🧵', '蔬食煮藝': '🥬' };
const INTRO_TEXT = {
  '藝術果凍花': '專為初學者設計，跟著老師一步一步把透明果凍，變成一朵朵盛開的花，療癒又好吃，成品還能帶回家和家人分享。\n\n講師：賴青玉（2026臺北國際廚藝賽-果凍花銀牌）\n四堂課分別學習四種技法。',
  '春節花藝': '用花藝迎接新年，為家裡添一份喜氣與祝福。',
  '精油理療': '認識精油的香氣與日常保健，讓身心慢慢放鬆下來。\n\n講師：蔡秀梅\n自在身心靈經絡調理工作室負責人\n社會工作師\n教育部乙級芳療應用師\n韓國KDCA協會調香師\n康復協會芳療頭部理療師\n香港耳針學會耳穴健管師\n德國萊茵機構認證康復理療師\n衛福部延緩失智計畫模組指導員\n世中聯植物精油療法專業委員會精油康復理療師\n瑞典摩爾摩治療中心溝通分析T101、T202結業',
  '講茶-酥油茶': '一杯酥油茶，認識茶文化裡的溫暖與故事。',
  '講茶-普洱': '品一杯普洱，聊聊茶的歲月與滋味。',
  '咖啡養生': '手沖一杯咖啡，認識咖啡與養生的日常搭配。',
  '拼布手作（3/18、3/25）': '一針一線拼出屬於自己的布作，兩堂課完成一件作品，報名一次即可。',
  '蔬食煮藝': '🌿 顛覆傳統的蔬食盛宴！運用鮮蔬與天然香料，引出食材最極致的甘甜與層次，讓每一口都是驚豔的美味享受。免費參加，請先報名。',
};
function slideCourses() {
  const seen = new Set(); const list = [];
  COURSES.filter((c) => isRegistrationOpen(c) && !c.calendarOnly)
    .sort((a, b) => a.date.localeCompare(b.date))
    .forEach((c) => { if (!seen.has(c.title)) { seen.add(c.title); list.push(c); } });
  return list;
}
let carouselIndex = 0;
function renderCarousel() {
  const track = document.getElementById('carousel-track');
  const dots = document.getElementById('carousel-dots');
  const slides = slideCourses();
  track.innerHTML = slides.map((c) => `<button type="button" class="carousel-slide" data-course="${c.id}"${CARD_IMAGES[c.title] ? ` style="background-image:linear-gradient(rgba(60,45,30,.15),rgba(60,45,30,.35)),url(https://cy2027.vercel.app/assets/${CARD_IMAGES[c.title]})"` : ''}><span class="slide-emoji">${SLIDE_EMOJI[c.title] || '🌿'}</span><span class="slide-title">${c.shortTitle || c.title}</span><span class="slide-date">${c.date} ${c.time || ''}</span></button>`).join('');
  dots.innerHTML = slides.map((_, i) => `<span class="${i === carouselIndex ? 'active' : ''}"></span>`).join('');
  track.style.transform = `translateX(-${carouselIndex * 100}%)`;
  track.querySelectorAll('.carousel-slide').forEach((el) => el.addEventListener('click', () => { location.hash = `#course?id=${encodeURIComponent(el.dataset.course)}`; }));
}
function moveCarousel(dir) {
  const n = slideCourses().length; if (!n) return;
  carouselIndex = (carouselIndex + dir + n) % n; renderCarousel();
}
document.getElementById('carousel-prev').addEventListener('click', () => moveCarousel(-1));
document.getElementById('carousel-next').addEventListener('click', () => moveCarousel(1));
let touchStartX = null;
const carouselEl = document.getElementById('carousel');
carouselEl.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
carouselEl.addEventListener('touchend', (e) => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) moveCarousel(dx < 0 ? 1 : -1);
  touchStartX = null;
}, { passive: true });
setInterval(() => { if (!homeView.hidden) moveCarousel(1); }, 5000);
function renderCourseIntro() {
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  const course = COURSES.find((c) => c.id === params.get('id'));
  const box = document.getElementById('course-intro');
  if (!course) { box.innerHTML = '<p>找不到這堂課程。</p>'; return; }
  const sameTitle = COURSES.filter((c) => c.title === course.title && !c.calendarOnly).sort((a, b) => a.date.localeCompare(b.date));
  box.innerHTML = `<div class="course-intro-card">
    ${CARD_IMAGES[course.title] ? `<img src="https://cy2027.vercel.app/assets/${CARD_IMAGES[course.title]}" alt="${course.title}" style="width:100%;border-radius:1rem">` : `<p style="font-size:2.6rem;margin:0">${SLIDE_EMOJI[course.title] || '🌿'}</p>`}
    <h2>${course.title}</h2>
    <p style="white-space:pre-line">${INTRO_TEXT[course.title] || course.description || ''}</p>
    ${course.description && !INTRO_TEXT[course.title] ? `<p>${course.description}</p>` : ''}
    <p>📅 ${sameTitle.map((c) => c.date).join('、')} ${course.time || ''}</p>
    ${course.location ? `<p>📍 ${course.location}</p>` : ''}
    ${course.fee ? `<p>💰 ${course.fee}</p>` : ''}
    <p><a class="button primary" href="#register?course=${encodeURIComponent(course.id)}">立即報名</a></p>
  </div>`;
}

window.addEventListener('hashchange', showView);
courseSelect.addEventListener('change', updateParticipantsMax);
setInterval(() => { if (location.hash.startsWith('#register')) refreshCounts(); }, 30000);
renderCourseOptions();
renderCourseList();
renderCalendar();
renderCarousel();
showView();
