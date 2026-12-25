// 心悅生活前端設定
// GAS 網頁應用程式 URL：報名資料會送到這裡，再寫入 Google 試算表「心悅生活報名名單」。
const GAS_URL = 'https://script.google.com/macros/s/AKfycbzCBWl0gznAd5KAHKOgQigwyJPmLjcxKsp4negpXVHQ_JkMcS4gmdSAk9FlYOWjV9Uv/exec';

// 課程資料：新增課程時，複製一筆物件並修改內容即可。
// 範例：{ id: '2027-01-07', title: '五感體驗・手作香氛', date: '2027-01-07', time: '09:30–11:30', location: '待公布', fee: '福智好友優惠價', capacity: 20 }
const COURSES = [
  {
    id: '2026-12-27-dulishan-hiking',
    title: '獨立山步道健行（初級）',
    date: '2026-12-27',
    time: '07:20–13:00',
    location: '永光（07:20 集合）',
    fee: '免費',
    description: '08:10 抵達樟腦寮車站、獨立山步道、11:00 抵達奉天岩休息用餐、13:00 回程。自備飲用水與午餐。',
    mapUrl: 'https://maps.app.goo.gl/Qba7Fw7E6TyVuq2f8',
  },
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

let visibleMonth = new Date();
visibleMonth.setDate(1);

function showView() {
  const isRegister = location.hash.startsWith('#register');
  homeView.hidden = isRegister;
  registerView.hidden = !isRegister;
  if (isRegister) {
    const params = new URLSearchParams(location.hash.split('?')[1] || '');
    const courseId = params.get('course');
    if (courseId) courseSelect.value = courseId;
    window.scrollTo({ top: 0 });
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

function renderCourseOptions() {
  courseSelect.innerHTML = '<option value="">請選擇想報名的課程</option>';
  COURSES.filter(isRegistrationOpen).forEach((course) => {
    const option = document.createElement('option');
    option.value = course.id;
    option.textContent = courseLabel(course);
    courseSelect.appendChild(option);
  });
  if (COURSES.filter(isRegistrationOpen).length === 0) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = '目前沒有開放報名的活動';
    option.disabled = true;
    courseSelect.appendChild(option);
  }
}

function renderCourseList() {
  const openCourses = COURSES.filter(isRegistrationOpen);
  if (openCourses.length === 0) {
    // 報名截止後下架主頁面活動宣傳，只保留日曆紀錄。
    courseList.innerHTML = '';
    return;
  }
  if (COURSES.length === 0) {
    courseList.innerHTML = '<div class="empty-courses">課程即將公布，敬請期待 🌿<br>你也可以先點「立即報名」登記意願，我們會再與你聯絡。</div>';
    return;
  }
  courseList.innerHTML = openCourses.map((course) => `
    <article class="course-card">
      <div>
        <h3>${course.title}</h3>
        <p>${course.date} ${course.time || ''}${course.location ? `｜${course.location}` : ''}${course.fee ? `｜${course.fee}` : ''}</p>
        ${course.description ? `<p>${course.description}</p>` : ''}
        ${course.mapUrl ? `<p><a href="${course.mapUrl}" target="_blank" rel="noopener">查看地圖</a></p>` : ''}
        <p>報名截止：${deadlineLabel(course)}</p>
      </div>
      <a class="button primary" href="#register?course=${encodeURIComponent(course.id)}">立即報名</a>
    </article>
  `).join('');
}

function renderCalendar() {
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
    const courseHtml = dayCourses.map((course) => `<span class="course-dot">${course.title}</span>`).join('');
    html += `<div class="day${dayCourses.length ? ' has-course' : ''}" data-date="${dateText}">${day}${courseHtml}</div>`;
  }
  calendarGrid.innerHTML = html;

  calendarGrid.querySelectorAll('.has-course').forEach((cell) => {
    cell.addEventListener('click', () => {
      const course = COURSES.find((item) => item.date === cell.dataset.date);
      if (course && isRegistrationOpen(course)) location.hash = `#register?course=${encodeURIComponent(course.id)}`;
    });
  });
}

document.getElementById('prev-month').addEventListener('click', () => {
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
  const selected = COURSES.find((course) => course.id === data.course);
  if (selected && !isRegistrationOpen(selected)) {
    formMessage.textContent = '此活動報名已截止（活動日前 2 日截止）。';
    return;
  }
  const payload = {
    course: selected ? courseLabel(selected) : data.course,
    name: data.name,
    phone: data.phone,
    email: data.email || '',
    participants: data.participants,
    note: [data.isFriend ? '福智好友' : '', data.note || ''].filter(Boolean).join('｜'),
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
    successSummary.textContent = `${payload.name}，你已報名「${payload.course}」，共 ${payload.participants} 人。我們會再與你聯絡確認，期待與你相見。`;
  } catch (error) {
    formMessage.textContent = '送出時發生問題，請檢查網路後再試一次。';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = '送出報名';
  }
});

window.addEventListener('hashchange', showView);
renderCourseOptions();
renderCourseList();
renderCalendar();
showView();
