// Cốc Cốc AI Recruit - Core Application Logic

// --- STATE MANAGEMENT ---
const state = {
  candidate: {
    name: "Minh",
    role: "AI Engineer",
    points: 240,
    progress: 3, // 1 to 5
    status: "Đang chờ kết quả vòng 2",
    appliedJobs: ["AI Engineer"],
    isRookie: false
  },
  rookie: {
    onboardingTasks: [false, false, false, false],
    cultureQuizPassed: false,
    buddyMessages: [
      { sender: "buddy", text: "Chào em! Chúc mừng em đã accept offer. Anh là Tuấn Anh, sẽ là Buddy của em. Mọi thứ cho ngày onboarding đã chuẩn bị sẵn sàng rồi, em cứ thong thả hoàn thiện checklist nhé. Có gì cần hỏi anh không?", time: "Vừa xong" }
    ],
    emergencyContact: "",
    bankAccount: "",
    shirtSize: "M"
  },
  badges: {
    "first-apply": { id: "first-apply", title: "First Apply", desc: "Nộp hồ sơ thành công vào vị trí đầu tiên", icon: "🎯", unlocked: true },
    "chat-pro": { id: "chat-pro", title: "Chat Pro", desc: "Tương tác từ 3 câu hỏi với AI Assistant", icon: "💬", unlocked: true },
    "code-master": { id: "code-master", title: "Code Master", desc: "Vượt qua thử thách coding trực tuyến", icon: "🧠", unlocked: false },
    "offer-winner": { id: "offer-winner", title: "Offer Winner", desc: "Hoàn thành phỏng vấn xuất sắc và nhận offer", icon: "🏆", unlocked: false },
    "rookie-star": { id: "rookie-star", title: "Rookie Star", desc: "Xác nhận nhận việc và tham gia Onboarding Portal", icon: "✨", unlocked: false },
    "culture-champ": { id: "culture-champ", title: "Culture Champ", desc: "Đạt điểm tối đa bài test văn hoá tân binh", icon: "🎓", unlocked: false }
  },
  leaderboard: [
    { name: "Minh Anh", points: 1250, rank: 1, isSelf: false },
    { name: "Đức Huy", points: 980, rank: 2, isSelf: false },
    { name: "Thuỳ Linh", points: 870, rank: 3, isSelf: false },
    { name: "Minh (Bạn)", points: 240, rank: 4, isSelf: true }
  ],
  chatCount: 0,
  activeJob: null,
  currentQuizQuestion: 0,
  quizAnswers: [],
  interviewStep: 0,
  isMuted: false,
  isCamOff: false,
  activeEmailId: "welcome-email",
  emails: [
    {
      id: "welcome-email",
      sender: "Cốc Cốc HR Recruiting Team",
      senderEmail: "recruit@coccoc.com",
      subject: "Chào mừng bạn đến với Cốc Cốc AI Recruit 🚀",
      date: "28/05/2026",
      time: "09:00 AM",
      unread: false,
      body: `Chào Minh,<br><br>Chào mừng bạn đã đăng ký tài khoản thành công trên hệ thống <b>Cốc Cốc AI Recruit Portal</b> - cổng thông tin tuyển dụng thông minh ứng dụng AI của Cốc Cốc.<br><br>Hành trình tìm kiếm cơ hội và thi tuyển các vị trí AI, Engineering đỉnh cao của bạn đã chính thức bắt đầu. Với cổng thông tin này, bạn có thể:<br>1. Tìm kiếm và nộp hồ sơ trực tuyến.<br>2. Xem kết quả đánh giá phân tích CV bằng AI.<br>3. Tham gia thử thách code trực tuyến và phỏng vấn video call giả lập.<br>4. Theo dõi trực tiếp tiến trình tuyển dụng và nhận Offer chính thức.<br><br>Nếu gặp bất kỳ khó khăn nào, vui lòng đặt câu hỏi với <b>Trợ lý Tuyển dụng AI</b> ở ngay thanh menu bên trái.<br><br>Chúc bạn đạt được kết quả xuất sắc!<br><br>Trân trọng,<br><b>Cốc Cốc HR Talent Acquisition Team</b>`
    }
  ],
  webhookUrl: localStorage.getItem('coccoc_webhook_url') || '',
  sheetLogs: JSON.parse(localStorage.getItem('coccoc_sheet_logs')) || []
};

// --- DATA: JOBS ---
const JOBS = [
  {
    id: "ai-engineer",
    title: "AI Engineer (Recommendation System)",
    department: "AI & Search R&D",
    location: "Hà Nội (Hybrid)",
    salary: "2,000 - 3,500 USD",
    type: "Full-time",
    experience: "3+ năm",
    tags: ["Python", "PyTorch", "RecSys", "Big Data"],
    description: "Tham gia phát triển hệ thống gợi ý tin tức, nội dung và quảng cáo cho trình duyệt Cốc Cốc phục vụ 28 triệu người dùng.",
    requirements: [
      "Có ít nhất 3 năm kinh nghiệm phát triển mô hình Machine Learning / Deep Learning.",
      "Thành thạo Python và các thư viện học sâu (PyTorch, TensorFlow).",
      "Kinh nghiệm làm việc với Recommendation Systems (Collaborative Filtering, Matrix Factorization, Graph-based models) là lợi thế lớn.",
      "Kinh nghiệm làm việc với hệ thống Big Data (Spark, Hadoop, Kafka) là điểm cộng."
    ],
    duties: [
      "Thiết kế, huấn luyện và tối ưu hóa các mô hình gợi ý cho thẻ tin tức Cốc Cốc.",
      "Xây dựng pipeline xử lý dữ liệu hành vi người dùng thời gian thực.",
      "Phối hợp với Product Manager và Data Engineer để cải thiện các chỉ số tương tác (CTR, Retention)."
    ]
  },
  {
    id: "data-scientist",
    title: "Senior Data Scientist (Search Engine)",
    department: "AI & Search R&D",
    location: "Hà Nội (Hybrid)",
    salary: "2,500 - 4,000 USD",
    type: "Full-time",
    experience: "5+ năm",
    tags: ["NLP", "Python", "SQL", "Search Rankings"],
    description: "Nâng cao chất lượng xếp hạng tìm kiếm của Cốc Cốc bằng các giải pháp xử lý ngôn ngữ tự nhiên (NLP) và AI tạo sinh.",
    requirements: [
      "Tốt nghiệp ngành CNTT, Toán - Tin hoặc các ngành liên quan chuyên sâu AI.",
      "Nắm vững các thuật toán NLP tiếng Việt (Tách từ, Phân tích cú pháp, Vector hóa từ ngữ).",
      "Thành thạo SQL và các công cụ khai phá dữ liệu.",
      "Có kinh nghiệm làm việc với công cụ tìm kiếm Elasticsearch hoặc Solr."
    ],
    duties: [
      "Phát triển và cải tiến thuật toán Ranking, Query Understanding, Search Relevance.",
      "Nghiên cứu ứng dụng LLM/GenAI vào tính năng Cốc Cốc AI Assistant và AI Search.",
      "Phân tích hành vi tìm kiếm của người dùng để cải thiện hiệu năng tìm kiếm."
    ]
  },
  {
    id: "frontend-developer",
    title: "React/NextJS Frontend Developer",
    department: "Web Platform Division",
    location: "Hồ Chí Minh (Hybrid)",
    salary: "1,200 - 2,200 USD",
    type: "Full-time",
    experience: "2+ năm",
    tags: ["React", "Next.js", "TypeScript", "TailwindCSS"],
    description: "Xây dựng các sản phẩm web và ứng dụng vệ tinh trong hệ sinh thái Cốc Cốc với trải nghiệm mượt mà, tốc độ cao.",
    requirements: [
      "Tối thiểu 2 năm kinh nghiệm làm việc với React.js hoặc Next.js.",
      "Sử dụng tốt TypeScript, HTML5, CSS3, TailwindCSS.",
      "Hiểu biết sâu về tối ưu hiệu năng web (Core Web Vitals, SSR, ISR).",
      "Kinh nghiệm viết Unit Test là một lợi thế."
    ],
    duties: [
      "Phát triển giao diện các cổng thông tin, trang quản trị nhà quảng cáo và các mini-apps.",
      "Tối ưu hóa tốc độ tải trang và độ tương thích trình duyệt.",
      "Làm việc trực tiếp với designer để hiện thực hóa các bản thiết kế Figma sắc nét."
    ]
  },
  {
    id: "product-manager",
    title: "AI Product Manager",
    department: "Product Management",
    location: "Hà Nội / HCM",
    salary: "Thỏa thuận",
    type: "Full-time",
    experience: "3+ năm",
    tags: ["Product Growth", "AI Products", "Scrum", "UX"],
    description: "Định hình và phát triển dòng sản phẩm tích hợp AI của Cốc Cốc, nâng tầm trải nghiệm lướt web thông minh của người Việt.",
    requirements: [
      "Có từ 3 năm làm PM sản phẩm số, ưu tiên sản phẩm liên quan đến AI/Data.",
      "Kỹ năng phân tích số liệu tốt (SQL, Amplitude, Google Analytics).",
      "Hiểu biết tốt về công nghệ AI, LLM và các mô hình xử lý ngôn ngữ.",
      "Kỹ năng giao tiếp xuất sắc và khả năng lãnh đạo liên phòng ban."
    ],
    duties: [
      "Xây dựng lộ trình sản phẩm (Product Roadmap) cho các tính năng AI Assistant trên Browser.",
      "Thu thập phản hồi, định nghĩa PRD (Product Requirement Documents) cho đội Dev.",
      "Đo lường hiệu quả tính năng và liên tục lặp lại để tối ưu hóa giữ chân người dùng."
    ]
  }
];

// --- QUIZ QUESTIONS ---
const QUIZ_QUESTIONS = [
  {
    q: "Trình duyệt Cốc Cốc phục vụ khoảng bao nhiêu triệu người dùng hoạt động hàng tháng?",
    options: ["10 triệu", "18 triệu", "28 triệu", "35 triệu"],
    answer: 2 // 28 triệu
  },
  {
    q: "Dịch vụ AI nào của Cốc Cốc hỗ trợ người dùng tóm tắt văn bản và trả lời câu hỏi thông minh?",
    options: ["Cốc Cốc AI Search & Chat", "Cốc Cốc AI Vision", "Cốc Cốc AI Translate", "Cốc Cốc AI Image Generator"],
    answer: 0 // Cốc Cốc AI Search & Chat
  },
  {
    q: "Giá trị cốt lõi nào của Cốc Cốc đề cao tinh thần đặt lợi ích người dùng lên hàng đầu?",
    options: ["Team Spirit", "Innovation", "User First", "Be More"],
    answer: 2 // User First
  },
  {
    q: "Bài test kỹ thuật nào được mô phỏng trong Dashboard của Cốc Cốc AI Recruit lần này?",
    options: ["System Design", "Python Binary Search", "Database Querying", "Javascript Canvas Game"],
    answer: 1 // Python Binary Search
  },
  {
    q: "Trụ sở chính của Cốc Cốc tọa lạc tại thành phố nào ở Việt Nam?",
    options: ["Đà Nẵng", "Hải Phòng", "Hà Nội & TP. Hồ Chí Minh", "Cần Thơ"],
    answer: 2 // Hà Nội & TP. Hồ Chí Minh
  }
];

// --- DOCUMENT READY INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  initRouter();
  renderJobBoard();
  initChatbot();
  initAnalyticsCharts();
  renderGamification();
  setupCodingEditor();
  setupVideoInterview();
  setupCVDragDrop();
  initInbox();
  initGoogleSheetsUI();
  lucide.createIcons();

  // Load candidate stats initial UI
  updateCandidateUI();
});

// --- ROUTER / VIEW SWITCHING ---
function initRouter() {
  const navItems = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.view');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove active states
      navItems.forEach(n => {
        n.classList.remove('active');
        n.classList.add('text-gray-600');
      });
      // Add active state to clicked
      item.classList.add('active');
      item.classList.remove('text-gray-600');

      const target = item.dataset.view;
      views.forEach(v => v.classList.remove('active'));
      
      const targetView = document.getElementById('view-' + target);
      if (targetView) {
        targetView.classList.add('active');
        // Custom analytics charts rendering when clicking tab
        if (target === 'analytics') {
          setTimeout(initAnalyticsCharts, 50);
        }
        // Custom rendering for email inbox
        if (target === 'inbox') {
          renderInbox();
        }
      }
    });
  });
}

// --- CORE UI UPDATE ---
function updateCandidateUI() {
  // Sync candidate name across UI
  const fullnameEl = document.getElementById('sidebar-fullname');
  if (fullnameEl) fullnameEl.textContent = state.candidate.name;

  const avatarEl = document.getElementById('sidebar-avatar-char');
  if (avatarEl) avatarEl.textContent = state.candidate.name.charAt(0).toUpperCase();

  const welcomeEl = document.getElementById('dash-welcome-text');
  if (welcomeEl) {
    if (state.candidate.isRookie) {
      welcomeEl.textContent = `Chào mừng Tân binh ${state.candidate.name}! Chuẩn bị hội nhập cùng Cốc Cốc R&D.`;
    } else {
      welcomeEl.textContent = `Chào ${state.candidate.name}! Cập nhật và tham gia trực tiếp các vòng thi tuyển của bạn.`;
    }
  }

  // Update Leaderboard Points for Self
  const selfRow = state.leaderboard.find(p => p.isSelf);
  if (selfRow) {
    selfRow.name = `${state.candidate.name} (Bạn)`;
    selfRow.points = state.candidate.points;
  }
  // Re-sort leaderboard
  state.leaderboard.sort((a, b) => b.points - a.points);
  state.leaderboard.forEach((p, idx) => p.rank = idx + 1);

  // Update points display in headers/gamification
  const pointsBadge = document.getElementById('candidate-points-badge');
  if (pointsBadge) pointsBadge.textContent = state.candidate.points + ' pts';

  const dashboardPoints = document.getElementById('dash-points-display');
  if (dashboardPoints) dashboardPoints.textContent = state.candidate.points + ' Điểm';

  // Update timeline
  const progressFill = document.querySelector('.progress-fill');
  if (progressFill) {
    const percent = (state.candidate.progress / 5) * 100;
    progressFill.style.width = percent + '%';
  }
  const progressText = document.getElementById('dash-progress-text');
  if (progressText) {
    progressText.textContent = state.candidate.progress + '/5';
  }

  // Update status badge on dashboard
  const statusBadge = document.getElementById('dash-status-text');
  if (statusBadge) statusBadge.textContent = state.candidate.status;

  // --- ROOKIE DASHBOARD TOGGLE & UPDATES ---
  const recruitmentContainer = document.getElementById('recruitment-dashboard-container');
  const rookieContainer = document.getElementById('rookie-dashboard-container');
  const offerAcceptPanel = document.getElementById('offer-acceptance-panel');

  if (state.candidate.isRookie) {
    if (recruitmentContainer) recruitmentContainer.classList.add('hidden');
    if (rookieContainer) rookieContainer.classList.remove('hidden');

    const rookieNameEl = document.getElementById('rookie-welcome-name');
    if (rookieNameEl) rookieNameEl.textContent = state.candidate.name;

    // Sync checkboxes
    const checkboxes = document.querySelectorAll('.onboarding-task-checkbox');
    checkboxes.forEach((cb, idx) => {
      if (idx < state.rookie.onboardingTasks.length) {
        cb.checked = state.rookie.onboardingTasks[idx];
      }
    });

    // Update progress bar
    const checkedCount = state.rookie.onboardingTasks.filter(Boolean).length;
    const totalCount = state.rookie.onboardingTasks.length;
    const onboardingPercent = totalCount > 0 ? (checkedCount / totalCount) * 105 : 0; // Wait, total is 4, let's keep it (checkedCount/totalCount)*100
    const finalOnboardingPercent = Math.min(100, Math.round(totalCount > 0 ? (checkedCount / totalCount) * 100 : 0));
    
    const onboardingBar = document.getElementById('onboarding-progress-bar');
    if (onboardingBar) onboardingBar.style.width = finalOnboardingPercent + '%';

    const onboardingBadge = document.getElementById('onboarding-progress-badge');
    if (onboardingBadge) onboardingBadge.textContent = finalOnboardingPercent + '% Hoàn thành';

    // Render Buddy Chat History
    const chatContainer = document.getElementById('buddy-chat-messages');
    if (chatContainer) {
      chatContainer.innerHTML = '';
      state.rookie.buddyMessages.forEach(msg => {
        const bubble = document.createElement('div');
        if (msg.sender === 'buddy') {
          bubble.className = 'chat-bubble-bot p-3 max-w-[85%]';
        } else {
          bubble.className = 'chat-bubble-user p-3 max-w-[85%] ml-auto text-white';
          bubble.style.backgroundColor = 'var(--brand-green)';
        }
        bubble.innerHTML = `<p>${msg.text}</p>`;
        chatContainer.appendChild(bubble);
      });
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    // Rookie Culture Quiz badge
    const quizBadge = document.getElementById('rookie-quiz-status-badge');
    const startQuizBtn = document.getElementById('start-rookie-quiz-btn');
    if (quizBadge) {
      if (state.rookie.cultureQuizPassed) {
        quizBadge.innerHTML = `<span class="px-2.5 py-1 bg-green-50 text-green-700 text-[10px] font-bold rounded-full border border-green-200">Đã hoàn thành ✓</span>`;
        if (startQuizBtn) {
          startQuizBtn.disabled = true;
          startQuizBtn.textContent = 'Đã hoàn thành Quiz';
          startQuizBtn.className = 'mt-4 px-4 py-2 bg-gray-100 text-gray-400 text-xs font-bold rounded-xl cursor-not-allowed';
        }
      } else {
        quizBadge.innerHTML = `<span class="px-2.5 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded-full border border-amber-200">Chưa hoàn thành</span>`;
        if (startQuizBtn) {
          startQuizBtn.disabled = false;
          startQuizBtn.textContent = 'Bắt đầu làm Quiz văn hóa';
          startQuizBtn.className = 'mt-4 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm';
        }
      }
    }
  } else {
    if (recruitmentContainer) recruitmentContainer.classList.remove('hidden');
    if (rookieContainer) rookieContainer.classList.add('hidden');

    if (offerAcceptPanel) {
      if (state.candidate.progress === 5) {
        offerAcceptPanel.classList.remove('hidden');
      } else {
        offerAcceptPanel.classList.add('hidden');
      }
    }
  }

  updateEmailBadge();
  renderGamification();
}

// --- JOB BOARD & JOB DETAIL ---
function renderJobBoard() {
  const grid = document.getElementById('jobs-grid');
  if (!grid) return;

  grid.innerHTML = '';
  JOBS.forEach(job => {
    const isApplied = state.candidate.appliedJobs.includes(job.title);
    const card = document.createElement('div');
    card.className = 'bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between';
    card.innerHTML = `
      <div>
        <div class="flex justify-between items-start gap-2 mb-3">
          <span class="px-2.5 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-md">${job.department}</span>
          <span class="text-xs text-gray-500 font-medium">${job.location}</span>
        </div>
        <h3 class="text-lg font-bold text-gray-900 mb-2 hover:text-green-600 transition-colors">${job.title}</h3>
        <p class="text-sm text-gray-600 mb-4 line-clamp-2">${job.description}</p>
        <div class="flex flex-wrap gap-1.5 mb-5">
          ${job.tags.map(t => `<span class="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">${t}</span>`).join('')}
        </div>
      </div>
      <div class="flex items-center justify-between border-t border-gray-50 pt-4 mt-auto">
        <span class="text-sm font-bold text-green-600">${job.salary}</span>
        <button onclick="openJobDrawer('${job.id}')" class="px-4 py-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-all shadow-sm">
          ${isApplied ? 'Xem Hồ Sơ' : 'Xem Chi Tiết'}
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

window.openJobDrawer = function(jobId) {
  const job = JOBS.find(j => j.id === jobId);
  if (!job) return;

  state.activeJob = job;

  // Create drawer if not exists, or open it
  let drawer = document.getElementById('job-detail-drawer');
  if (!drawer) {
    drawer = document.createElement('div');
    drawer.id = 'job-detail-drawer';
    drawer.className = 'fixed inset-0 z-[100] flex justify-end drawer-backdrop bg-black/40 backdrop-blur-sm';
    drawer.innerHTML = `
      <div class="w-full max-w-lg bg-white h-full flex flex-col shadow-2xl drawer-content relative">
        <button onclick="closeJobDrawer()" class="absolute top-5 left-5 p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
          <i data-lucide="x" style="width:20px;height:20px"></i>
        </button>
        <div class="p-8 border-b border-gray-100 mt-12">
          <span class="px-2.5 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-md" id="drawer-dept">AI Department</span>
          <h2 class="text-2xl font-bold text-gray-900 mt-3" id="drawer-title">Job Title</h2>
          <div class="flex gap-4 mt-4 text-sm text-gray-500">
            <span class="flex items-center gap-1"><i data-lucide="map-pin" style="width:14px;height:14px"></i> <span id="drawer-loc">Hanoi</span></span>
            <span class="flex items-center gap-1"><i data-lucide="briefcase" style="width:14px;height:14px"></i> <span id="drawer-exp">3+ Years</span></span>
          </div>
        </div>
        <div class="flex-1 overflow-y-auto p-8 space-y-6">
          <div>
            <h3 class="font-bold text-gray-900 mb-2">Mô tả công việc</h3>
            <p class="text-sm text-gray-600 leading-relaxed" id="drawer-desc">Description text</p>
          </div>
          <div>
            <h3 class="font-bold text-gray-900 mb-2">Nhiệm vụ chính</h3>
            <ul class="list-disc list-inside text-sm text-gray-600 space-y-1.5" id="drawer-duties"></ul>
          </div>
          <div>
            <h3 class="font-bold text-gray-900 mb-2">Yêu cầu ứng viên</h3>
            <ul class="list-disc list-inside text-sm text-gray-600 space-y-1.5" id="drawer-reqs"></ul>
          </div>
        </div>
        <div class="p-6 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
          <div>
            <p class="text-xs text-gray-400">Mức lương đề xuất</p>
            <p class="text-lg font-bold text-green-600" id="drawer-salary">Salary USD</p>
          </div>
          <button id="drawer-apply-btn" onclick="triggerJobApplication()" class="px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-600/10">
            Ứng Tuyển Ngay
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(drawer);
  }

  // Populate data
  document.getElementById('drawer-dept').textContent = job.department;
  document.getElementById('drawer-title').textContent = job.title;
  document.getElementById('drawer-loc').textContent = job.location;
  document.getElementById('drawer-exp').textContent = job.experience;
  document.getElementById('drawer-desc').textContent = job.description;
  document.getElementById('drawer-salary').textContent = job.salary;

  const dutiesList = document.getElementById('drawer-duties');
  dutiesList.innerHTML = job.duties.map(d => `<li>${d}</li>`).join('');

  const reqsList = document.getElementById('drawer-reqs');
  reqsList.innerHTML = job.requirements.map(r => `<li>${r}</li>`).join('');

  const applyBtn = document.getElementById('drawer-apply-btn');
  if (state.candidate.appliedJobs.includes(job.title)) {
    applyBtn.textContent = 'Đã Ứng Tuyển';
    applyBtn.disabled = true;
    applyBtn.className = 'px-6 py-3 bg-gray-200 text-gray-500 font-semibold rounded-xl cursor-not-allowed';
  } else {
    applyBtn.textContent = 'Ứng Tuyển Ngay';
    applyBtn.disabled = false;
    applyBtn.className = 'px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-600/10';
  }

  // Trigger layout show
  setTimeout(() => {
    drawer.classList.add('open');
    drawer.querySelector('.drawer-content').classList.add('open');
  }, 10);

  lucide.createIcons();
}

window.closeJobDrawer = function() {
  const drawer = document.getElementById('job-detail-drawer');
  if (!drawer) return;
  drawer.querySelector('.drawer-content').classList.remove('open');
  drawer.classList.remove('open');
}

window.triggerJobApplication = function() {
  closeJobDrawer();

  // Show apply modal
  let applyModal = document.getElementById('apply-modal');
  if (!applyModal) {
    applyModal = document.createElement('div');
    applyModal.id = 'apply-modal';
    applyModal.className = 'fixed inset-0 z-[110] flex items-center justify-center bg-black/40 backdrop-blur-xs';
    applyModal.innerHTML = `
      <div class="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-gray-100 mx-4">
        <h3 class="text-lg font-bold text-gray-900 mb-2">Đăng ký ứng tuyển</h3>
        <p class="text-sm text-gray-500 mb-4">Bạn đang ứng tuyển vị trí <span class="font-semibold text-gray-800" id="apply-modal-job-title">AI Engineer</span> tại Cốc Cốc.</p>
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Họ và tên</label>
            <input type="text" id="apply-fullname" value="${state.candidate.name}" class="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm">
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Tải hồ sơ lên (PDF, Docx)</label>
            <div class="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:bg-gray-50 transition-colors" onclick="document.getElementById('apply-file-input').click()">
              <input type="file" id="apply-file-input" class="hidden" onchange="updateApplyFilename(this)">
              <i data-lucide="upload-cloud" class="mx-auto text-gray-400 mb-2" style="width:28px;height:28px"></i>
              <p class="text-xs text-gray-500" id="apply-filename-label">Click để chọn file hoặc kéo thả</p>
            </div>
          </div>
        </div>
        <div class="flex gap-3 mt-6">
          <button onclick="closeApplyModal()" class="flex-1 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 text-sm font-semibold transition-colors">Hủy</button>
          <button onclick="submitApplication()" class="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-green-600/10">Nộp Hồ Sơ</button>
        </div>
      </div>
    `;
    document.body.appendChild(applyModal);
  }

  document.getElementById('apply-modal-job-title').textContent = state.activeJob.title;
  document.getElementById('apply-fullname').value = state.candidate.name;
  document.getElementById('apply-filename-label').textContent = 'Click để chọn file hoặc kéo thả';
  applyModal.classList.remove('hidden');
  applyModal.style.display = 'flex';
  lucide.createIcons();
}

window.closeApplyModal = function() {
  const modal = document.getElementById('apply-modal');
  if (modal) modal.style.display = 'none';
}

window.updateApplyFilename = function(input) {
  const label = document.getElementById('apply-filename-label');
  if (input.files && input.files.length > 0) {
    label.innerHTML = `<span class="text-green-600 font-semibold">${input.files[0].name}</span>`;
  }
}

window.submitApplication = function() {
  const nameInput = document.getElementById('apply-fullname').value.trim();
  if (!nameInput) {
    alert('Vui lòng nhập họ và tên của bạn.');
    return;
  }

  // Update candidate state
  state.candidate.name = nameInput;
  const targetJobTitle = state.activeJob ? state.activeJob.title : "AI Engineer";
  if (state.activeJob && !state.candidate.appliedJobs.includes(targetJobTitle)) {
    state.candidate.appliedJobs.push(targetJobTitle);
  }

  // Award First Apply badge if first job
  if (state.candidate.appliedJobs.length === 1) {
    unlockBadge('first-apply');
  }

  // Update candidate progress to next level if applicable
  state.candidate.progress = Math.max(state.candidate.progress, 2);
  state.candidate.status = `Đang sàng lọc hồ sơ vị trí ${targetJobTitle}`;
  state.candidate.points += 50;

  // Simulate automatic confirmation email
  sendEmailSimulation(
    `Xác nhận hồ sơ ứng tuyển vị trí ${targetJobTitle} - Cốc Cốc`,
    `Chào ${nameInput},<br><br>Cảm ơn bạn đã nộp hồ sơ ứng tuyển vị trí <b>${targetJobTitle}</b> tại Cốc Cốc.<br><br>Hệ thống AI đã tiếp nhận hồ sơ ứng tuyển của bạn. Chúng tôi sẽ tiến hành sàng lọc CV dựa trên độ phù hợp của kỹ năng và kinh nghiệm thực tế. Bạn có thể theo dõi tiến trình hoặc xem kết quả phân tích sơ bộ ngay tại mục <b>CV Screening</b> trên cổng thông tin ứng viên.<br><br>Các bước tiếp theo bao gồm bài test Coding trực tuyến đã được kích hoạt trên <b>Dashboard</b> của bạn. Hãy hoàn thành sớm để tiếp tục tiến sâu vào phỏng vấn kỹ thuật.<br><br>Chúc bạn nhiều may mắn!<br><br>Trân trọng,<br><b>Cốc Cốc HR Recruitment Team</b>`
  );

  // Visual success alert
  alert(`Chúc mừng! Bạn đã nộp hồ sơ thành công vào vị trí ${targetJobTitle}. Hệ thống đã gửi một email xác nhận ứng tuyển tự động vào Hộp thư của bạn.`);

  closeApplyModal();
  updateCandidateUI();
  renderJobBoard();
  triggerConfetti();

  // Jump to Dashboard
  const dashNavBtn = document.querySelector('[data-view="dashboard"]');
  if (dashNavBtn) dashNavBtn.click();
}

// --- CODING EDITOR & SIMULATOR ---
function setupCodingEditor() {
  const runBtn = document.getElementById('run-code-btn');
  if (!runBtn) return;

  const codeArea = document.getElementById('code-editor-textarea');
  const termOutput = document.getElementById('terminal-output');

  // Pre-load default python snippet
  codeArea.value = `def binary_search(arr, x):
    # Viết code thuật toán tìm kiếm nhị phân tại đây
    low = 0
    high = len(arr) - 1
    
    while low <= high:
        mid = (low + high) // 2
        
        # Kiểm tra xem x có nằm ở giữa không
        if arr[mid] == x:
            return mid
            
        # Nếu x lớn hơn, bỏ qua nửa trái
        elif arr[mid] < x:
            low = mid + 1
            
        # Nếu x nhỏ hơn, bỏ qua nửa phải
        else:
            high = mid - 1
            
    # Trả về -1 nếu không tìm thấy phần tử
    return -1

# Các ca thử nghiệm:
# binary_search([2, 5, 8, 12, 16, 23, 38], 12) -> Trả về 3
`;

  runBtn.addEventListener('click', () => {
    termOutput.innerHTML = '<span class="text-yellow-400">Đang chạy các test case kỹ thuật...</span>\n';
    runBtn.disabled = true;

    setTimeout(() => {
      const code = codeArea.value;
      
      // Basic Python correctness simulation parser
      const containsFuncDef = code.includes("def binary_search");
      const containsWhile = code.includes("while");
      const containsMid = code.includes("mid =") || code.includes("mid=");
      const containsReturnMid = code.includes("return mid");
      const containsReturnNegOne = code.includes("return -1");

      termOutput.innerHTML = '';

      if (containsFuncDef && containsWhile && containsMid && containsReturnMid && containsReturnNegOne) {
        termOutput.innerHTML += `[TEST CASE 1] Input: arr = [2, 5, 8, 12, 16], x = 12 ... <span class="text-green-400 font-bold">PASSED</span> (Nhận kết quả: 3)\n`;
        termOutput.innerHTML += `[TEST CASE 2] Input: arr = [2, 5, 8, 12, 16], x = 2 ... <span class="text-green-400 font-bold">PASSED</span> (Nhận kết quả: 0)\n`;
        termOutput.innerHTML += `[TEST CASE 3] Input: arr = [2, 5, 8, 12, 16], x = 15 ... <span class="text-green-400 font-bold">PASSED</span> (Nhận kết quả: -1)\n`;
        termOutput.innerHTML += `\n<span class="text-green-400 font-bold">✓ HOÀN THÀNH XUẤT SẮC!</span> Toàn bộ test case của Cốc Cốc AI Engine đã được thông qua.\n`;
        termOutput.innerHTML += `<span class="text-yellow-400 font-semibold">+80 Points</span> và mở khóa Huy hiệu <span class="font-bold text-emerald-400">🧠 Code Master</span>!`;
        
        if (!state.badges['code-master'].unlocked) {
          state.candidate.points += 80;
          unlockBadge('code-master');
          // Increment candidate stage
          state.candidate.progress = Math.max(state.candidate.progress, 4);
          state.candidate.status = "Đạt bài test coding - Đang phỏng vấn kỹ thuật Vòng 2";
          
          // Simulate automated notification email
          sendEmailSimulation(
            "Kết quả bài test Coding trực tuyến: ĐẠT! 🧠",
            `Chào ${state.candidate.name},<br><br>Chúng tôi xin vui mừng thông báo bài giải thuật toán tìm kiếm nhị phân <b>Binary Search</b> của bạn đã vượt qua 100% các ca thử nghiệm kỹ thuật (test cases) của Hội đồng Công nghệ Cốc Cốc R&D.<br><br><b>Kết quả chi tiết:</b><br>- Bài test: Cấu trúc & Thuật toán tìm kiếm nhị phân<br>- Trạng thái: <b>ĐẠT (PASSED)</b><br>- Điểm thưởng hệ thống: +80 pts<br><br>Hồ sơ của bạn đã tự động chuyển lên giai đoạn tiếp theo: <b>Phỏng vấn kỹ thuật - Vòng 2</b>. Trình phỏng vấn video online giả lập đã sẵn sàng tại <b>Dashboard</b> của bạn. Hãy click nút 'Tham gia Phỏng Vấn' để bắt đầu trao đổi với HR Lead.<br><br>Chúc bạn tiếp tục gặt hái kết quả xuất sắc!<br><br>Thân ái,<br><b>Cốc Cốc HR Talent Acquisition Team</b>`
          );

          updateCandidateUI();
          triggerConfetti();
        }
      } else {
        termOutput.innerHTML += `[TEST CASE 1] Input: arr = [2, 5, 8, 12, 16], x = 12 ... <span class="text-red-400 font-bold">FAILED</span> (Sai cấu trúc vòng lặp hoặc kết quả trả về)\n`;
        termOutput.innerHTML += `[TEST CASE 2] Input: arr = [2, 5, 8, 12, 16], x = 2 ... <span class="text-red-400 font-bold">FAILED</span>\n`;
        termOutput.innerHTML += `\n<span class="text-red-400 font-bold">✗ THỬ NGHIỆM THẤT BẠI.</span> Vui lòng kiểm tra lại điều kiện vòng lặp nhị phân và cách cập nhật biến low, high.`;
      }
      
      runBtn.disabled = false;
    }, 1200);
  });
}

// --- VIDEO INTERVIEW SIMULATOR ---
function setupVideoInterview() {
  const joinBtn = document.getElementById('join-interview-btn');
  if (!joinBtn) return;

  joinBtn.addEventListener('click', () => {
    // Open full video screen modal
    let interviewModal = document.getElementById('interview-modal');
    if (!interviewModal) {
      interviewModal = document.createElement('div');
      interviewModal.id = 'interview-modal';
      interviewModal.className = 'fixed inset-0 z-[120] flex items-center justify-center bg-slate-950';
      interviewModal.innerHTML = `
        <div class="w-full h-full flex flex-col md:flex-row relative">
          <!-- Main video panels -->
          <div class="flex-1 p-6 flex flex-col justify-between relative bg-slate-900 h-2/3 md:h-full">
            <div class="flex justify-between items-center z-10">
              <span class="px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full text-white text-xs flex items-center gap-1.5 border border-white/10">
                <span class="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Phỏng vấn kỹ thuật - Vòng 2 (Mô Phỏng)
              </span>
              <div class="voice-wave flex items-center bg-black/40 px-3 py-1 rounded-full text-xs text-white">
                <span class="mr-2">Míc</span>
                <span></span><span></span><span></span><span></span><span></span>
              </div>
            </div>

            <!-- Video feed grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 my-4">
              <!-- Recruiter Video -->
              <div class="video-screen flex flex-col justify-center items-center relative border border-white/10">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                <div class="z-20 text-center">
                  <div class="w-24 h-24 rounded-full bg-green-950 flex items-center justify-center text-green-400 font-bold text-3xl mx-auto border-2 border-green-500 avatar-pulse">
                    CC
                  </div>
                  <p class="text-sm font-semibold text-white mt-4">Mr. Đức Minh (HR Lead & AI Architect)</p>
                  <p class="text-xs text-green-400">Cốc Cốc R&D Team</p>
                </div>
                <!-- Interactive conversation subtitles -->
                <div class="absolute bottom-6 left-6 right-6 z-20 bg-black/70 backdrop-blur-md p-4 rounded-xl text-center border border-white/10">
                  <p class="text-sm text-green-300 font-semibold mb-1">Cốc Cốc AI Recruiter:</p>
                  <p class="text-sm text-white leading-relaxed" id="interview-subtitles">Chào bạn! Chào mừng đến với vòng phỏng vấn của Cốc Cốc. Hãy chọn câu trả lời ở bên cạnh để bắt đầu phỏng vấn.</p>
                </div>
              </div>

              <!-- Candidate Video -->
              <div class="video-screen flex flex-col justify-center items-center relative border border-white/10" id="candidate-video-screen">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                <div class="z-20 text-center" id="candidate-cam-feed">
                  <div class="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center text-slate-200 font-bold text-3xl mx-auto border-2 border-slate-500">
                    M
                  </div>
                  <p class="text-sm font-semibold text-white mt-4">Minh (Bạn - Ứng viên)</p>
                  <p class="text-xs text-slate-400">AI Engineer Candidate</p>
                </div>
                <div class="absolute top-4 right-4 z-20 flex gap-2">
                  <span class="px-2 py-1 bg-black/60 text-xs text-white rounded">Camera Mở</span>
                </div>
              </div>
            </div>

            <!-- Controls footer -->
            <div class="flex justify-center items-center gap-4 z-10 bg-slate-950/80 p-4 rounded-2xl border border-white/5">
              <button onclick="toggleInterviewMic(this)" class="p-4 bg-slate-800 hover:bg-slate-700 rounded-full text-white transition-colors">
                <i data-lucide="mic" id="mic-icon" style="width:20px;height:20px"></i>
              </button>
              <button onclick="toggleInterviewCam(this)" class="p-4 bg-slate-800 hover:bg-slate-700 rounded-full text-white transition-colors">
                <i data-lucide="video" id="video-icon" style="width:20px;height:20px"></i>
              </button>
              <button onclick="exitInterview()" class="px-6 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full font-bold text-sm transition-all shadow-lg shadow-red-600/30 flex items-center gap-2">
                <i data-lucide="phone-off" style="width:16px;height:16px"></i> Gác máy
              </button>
            </div>
          </div>

          <!-- Question options sidebar -->
          <div class="w-full md:w-80 border-t md:border-t-0 md:border-l border-white/10 bg-slate-900 p-6 flex flex-col justify-between h-1/3 md:h-full">
            <div>
              <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Các lựa chọn phản hồi</h4>
              <div class="space-y-3" id="interview-options">
                <!-- JavaScript handles options injection -->
              </div>
            </div>
            <div class="mt-4 pt-4 border-t border-white/5 text-xs text-slate-400">
              <p>Mẹo: Lựa chọn câu trả lời phù hợp sẽ tăng điểm CV Screening và cơ hội nhận offer trực tiếp!</p>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(interviewModal);
    }

    interviewModal.style.display = 'block';
    state.interviewStep = 0;
    advanceInterviewDialogue();
    lucide.createIcons();
  });
}

window.toggleInterviewMic = function(btn) {
  state.isMuted = !state.isMuted;
  const icon = document.getElementById('mic-icon');
  if (state.isMuted) {
    btn.classList.replace('bg-slate-800', 'bg-red-600');
    btn.classList.replace('hover:bg-slate-700', 'hover:bg-red-700');
    icon.style.color = '#fff';
    // Mute visual waves
    document.querySelector('.voice-wave').style.opacity = '0.3';
  } else {
    btn.classList.replace('bg-red-600', 'bg-slate-800');
    btn.classList.replace('hover:bg-red-700', 'hover:bg-slate-700');
    document.querySelector('.voice-wave').style.opacity = '1';
  }
}

window.toggleInterviewCam = function(btn) {
  state.isCamOff = !state.isCamOff;
  const feed = document.getElementById('candidate-cam-feed');
  if (state.isCamOff) {
    btn.classList.replace('bg-slate-800', 'bg-red-600');
    btn.classList.replace('hover:bg-slate-700', 'hover:bg-red-700');
    feed.innerHTML = `<div class="text-slate-400 text-xs italic">Camera đã tắt</div>`;
  } else {
    btn.classList.replace('bg-red-600', 'bg-slate-800');
    btn.classList.replace('hover:bg-red-700', 'hover:bg-slate-700');
    feed.innerHTML = `
      <div class="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center text-slate-200 font-bold text-3xl mx-auto border-2 border-slate-500">
        M
      </div>
      <p class="text-sm font-semibold text-white mt-4">Minh (Bạn - Ứng viên)</p>
      <p class="text-xs text-slate-400">AI Engineer Candidate</p>
    `;
  }
}

window.exitInterview = function() {
  const modal = document.getElementById('interview-modal');
  if (modal) modal.style.display = 'none';
}

const INTERVIEW_FLOW = [
  {
    recruiter: "Xin chào Minh! Rất vui được gặp bạn ở vòng phỏng vấn chuyên sâu. Trước tiên, hãy giới thiệu sơ lược về kinh nghiệm của bạn trong mảng Recommendation System.",
    options: [
      { text: "Chào anh, em đã có hơn 3 năm làm việc với Python và xây dựng hệ thống gợi ý tin tức dùng Collaborative Filtering và Graph-based models.", score: 20 },
      { text: "Em chủ yếu tự học các mô hình đề xuất và có tham khảo code mẫu của các thư viện phổ biến trên mạng.", score: 10 },
      { text: "Em là AI Engineer toàn diện, có thể làm mọi việc từ ML Ops đến viết mô hình Deep Learning phức tạp nhất.", score: 15 }
    ]
  },
  {
    recruiter: "Tuyệt vời. Hệ thống của Cốc Cốc xử lý hành vi người dùng cực lớn trong thời gian thực. Theo bạn, thách thức lớn nhất khi deploy mô hình RecSys lên lượng traffic lớn là gì?",
    options: [
      { text: "Độ trễ phản hồi (latency). Em sẽ tối ưu bằng cách chia tách giai đoạn Retrieval (lấy ứng viên nhanh) và Ranking (xếp hạng sâu).", score: 25 },
      { text: "Tốn chi phí máy chủ GPU. Em đề xuất cấu hình phần cứng tối đa có thể để phục vụ việc tính toán song song.", score: 15 },
      { text: "Lưu trữ dữ liệu lịch sử. Em sẽ lưu trữ toàn bộ lịch sử click chuột của 28 triệu người dùng vào cơ sở dữ liệu MySQL.", score: 10 }
    ]
  },
  {
    recruiter: "Câu trả lời của bạn rất đúng trọng tâm. Câu hỏi cuối: Bạn có định hướng gì về việc phát triển lâu dài tại Cốc Cốc - một môi trường đặt tính sáng tạo và thử thách công nghệ Việt lên hàng đầu?",
    options: [
      { text: "Em muốn phát triển chuyên sâu làm AI Architect, tối ưu các giải pháp trình duyệt thông minh cho chính hàng chục triệu người Việt dùng hàng ngày.", score: 25 },
      { text: "Em hy vọng sẽ được học hỏi từ các chuyên gia lớn ở công ty và có mức thu nhập ổn định để cống hiến lâu dài.", score: 15 },
      { text: "Em muốn thử sức làm Product Manager vì em thấy quản lý sản phẩm thú vị hơn viết mã thuần túy.", score: 20 }
    ]
  }
];

function advanceInterviewDialogue() {
  const subElement = document.getElementById('interview-subtitles');
  const optionsContainer = document.getElementById('interview-options');
  if (!subElement || !optionsContainer) return;

  if (state.interviewStep >= INTERVIEW_FLOW.length) {
    // End interview successfully
    subElement.innerHTML = `<span class="text-green-400 font-bold">Phỏng vấn hoàn tất!</span> Cảm ơn Minh. HR Cốc Cốc đánh giá rất cao câu trả lời của bạn. Kết quả và offer đề xuất sẽ được cập nhật trong ít phút!`;
    optionsContainer.innerHTML = `
      <button onclick="finishMockInterview()" class="w-full p-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all shadow-md text-center">
        Hoàn tất phỏng vấn & Nhận Offer 🎉
      </button>
    `;
    return;
  }

  const current = INTERVIEW_FLOW[state.interviewStep];
  subElement.textContent = current.recruiter;

  optionsContainer.innerHTML = '';
  current.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = "w-full text-left p-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-green-500 rounded-xl text-white text-xs transition-all leading-relaxed";
    btn.textContent = opt.text;
    btn.addEventListener('click', () => {
      // Record score
      state.candidate.points += opt.score;
      state.interviewStep++;
      advanceInterviewDialogue();
    });
    optionsContainer.appendChild(btn);
  });
}

window.finishMockInterview = function() {
  exitInterview();

  // Unlock Offer Winner badge
  unlockBadge('offer-winner');

  state.candidate.progress = 5;
  state.candidate.status = "Đã nhận Offer (Vị trí AI Engineer - Cốc Cốc R&D)";
  state.candidate.points += 150; // Big bonus

  // Simulate automated Offer Letter email
  sendEmailSimulation(
    "Thư mời nhận việc (Offer Letter) - Vị trí AI Engineer tại Cốc Cốc 🎉",
    `Chào ${state.candidate.name},<br><br>Chúc mừng bạn! Sau khi hoàn thành xuất sắc vòng phỏng vấn chuyên sâu cùng Hội đồng tuyển dụng Cốc Cốc R&D, chúng tôi vô cùng vui mừng được gửi tới bạn đề xuất tuyển dụng chính thức (Offer Letter) cho vị trí <b>AI Engineer (Recommendation System)</b>.<br><br><b>Chi tiết đề xuất:</b><br>- Vị trí: AI Engineer (Recommendation System)<br>- Bộ phận: AI & Search R&D Division<br>- Mức lương đề xuất: 2,800 USD / tháng (Gross)<br>- Ngày bắt đầu dự kiến: 15/06/2026<br>- Chế độ bảo hiểm: Đóng bảo hiểm đầy đủ trên mức lương thực nhận + Gói bảo hiểm sức khỏe PVI cao cấp.<br>- Chế độ làm việc: Hybrid (2 ngày WFH/tuần).<br><br>Vui lòng phản hồi thư mời này bằng cách xác nhận trên cổng thông tin ứng viên của bạn để HR tiến hành chuẩn bị các thủ tục Onboarding cần thiết.<br><br>Chào mừng bạn gia nhập hàng ngũ Cốc Cốc-ers!<br><br>Trân trọng,<br><b>HR Director - Cốc Cốc Corp</b>`
  );

  updateCandidateUI();
  triggerConfetti();

  // Visual success alert
  alert("Xin chúc mừng! Cuộc phỏng vấn thành công mỹ mãn. Cốc Cốc AI Recruit đã xuất Offer chính thức cho bạn! Chúng tôi đã gửi chi tiết Offer Letter vào Hộp thư của bạn. Vui lòng kiểm tra lại Hộp thư.");
}

// --- CV SCREENING & PARSING ---
function setupCVDragDrop() {
  const dropzone = document.getElementById('cv-dropzone');
  if (!dropzone) return;

  const fileInput = document.getElementById('cv-file-input');

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('drag-over');
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('drag-over');
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('drag-over');
    if (e.dataTransfer.files.length > 0) {
      processUploadedCV(e.dataTransfer.files[0]);
    }
  });

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      processUploadedCV(fileInput.files[0]);
    }
  });
}

function processUploadedCV(file) {
  const dropzone = document.getElementById('cv-dropzone');
  if (!dropzone) return;

  // Change dropzone UI to scanning progress
  dropzone.innerHTML = `
    <div class="py-12 px-6">
      <div class="relative w-16 h-16 mx-auto mb-6">
        <div class="absolute inset-0 border-4 border-green-100 rounded-full"></div>
        <div class="absolute inset-0 border-4 border-green-600 rounded-full border-t-transparent animate-spin"></div>
        <i data-lucide="cpu" class="absolute inset-0 m-auto text-green-600" style="width:24px;height:24px"></i>
      </div>
      <h3 class="text-lg font-bold text-gray-900 mb-2">Trí tuệ nhân tạo đang phân tích CV...</h3>
      <p class="text-xs text-gray-500 max-w-xs mx-auto mb-6" id="scanning-step-text">Đang kết nối hệ thống trích xuất dữ liệu...</p>
      
      <div class="max-w-xs mx-auto flex items-center justify-between gap-1 text-[10px] uppercase font-bold text-gray-400">
        <span class="step-dot active px-2.5 py-1 rounded bg-gray-100" id="step-1">1. Đọc tệp</span>
        <i data-lucide="chevron-right" style="width:10px;height:10px"></i>
        <span class="step-dot px-2.5 py-1 rounded bg-gray-100" id="step-2">2. Kỹ năng</span>
        <i data-lucide="chevron-right" style="width:10px;height:10px"></i>
        <span class="step-dot px-2.5 py-1 rounded bg-gray-100" id="step-3">3. Phù hợp</span>
      </div>
    </div>
  `;
  lucide.createIcons();

  const stepsText = document.getElementById('scanning-step-text');
  const step1 = document.getElementById('step-1');
  const step2 = document.getElementById('step-2');
  const step3 = document.getElementById('step-3');

  // Multi-step parsing animation simulation
  setTimeout(() => {
    stepsText.textContent = "Đang trích xuất thông tin học vấn & kỹ năng chính...";
    step1.classList.remove('active');
    step1.classList.add('bg-green-100', 'text-green-700');
    step2.classList.add('active');
  }, 1200);

  setTimeout(() => {
    stepsText.textContent = "Đối sánh kỹ năng với Job Description của Cốc Cốc AI Engineer...";
    step2.classList.remove('active');
    step2.classList.add('bg-green-100', 'text-green-700');
    step3.classList.add('active');
  }, 2500);

  setTimeout(() => {
    step3.classList.remove('active');
    step3.classList.add('bg-green-100', 'text-green-700');

    // Finished parsing! Display result
    displayCVResult(file.name);
    // Add points for completing parsing CV
    state.candidate.points += 40;
    updateCandidateUI();
    triggerConfetti();
  }, 3800);
}

function displayCVResult(fileName) {
  // Select matching wrapper & fill content
  const screeningSection = document.getElementById('view-cv-screening');
  if (!screeningSection) return;

  // Let's replace the upload area or inject a fresh dynamic report container
  const dropzoneWrapper = document.getElementById('cv-dropzone-wrapper');
  if (dropzoneWrapper) {
    dropzoneWrapper.innerHTML = `
      <div class="bg-gradient-to-r from-emerald-50 to-green-50 border border-green-200 rounded-2xl p-6 shadow-xs animate-in mb-6">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 bg-green-600 text-white rounded-xl flex items-center justify-center shadow-md">
              <i data-lucide="file-text" style="width:24px;height:24px"></i>
            </div>
            <div>
              <h3 class="text-base font-bold text-gray-900">Phân tích CV hoàn tất!</h3>
              <p class="text-xs text-gray-500">Tệp tin: <span class="font-semibold text-gray-700">${fileName}</span></p>
            </div>
          </div>
          <div class="flex gap-2">
            <button onclick="resetCVUploader()" class="px-4 py-2 border border-gray-200 bg-white hover:bg-gray-50 rounded-xl text-xs font-semibold text-gray-600 transition-all">
              Tải tệp khác
            </button>
          </div>
        </div>
      </div>
    `;
    lucide.createIcons();
  }

  // Generate dynamic chart values for CV Analysis
  renderCVScreeningCharts();
}

window.resetCVUploader = function() {
  const wrapper = document.getElementById('cv-dropzone-wrapper');
  if (wrapper) {
    wrapper.innerHTML = `
      <div id="cv-dropzone" class="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center cursor-pointer hover:bg-green-50/20 hover:border-green-400 transition-all">
        <input type="file" id="cv-file-input" class="hidden" accept=".pdf,.doc,.docx">
        <div class="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
          <i data-lucide="upload-cloud" style="width:24px;height:24px"></i>
        </div>
        <h3 class="text-base font-bold text-gray-800 mb-1">Tải CV của bạn lên đây</h3>
        <p class="text-xs text-gray-500 max-w-xs mx-auto mb-4">Hệ thống AI sẽ phân tích và xếp hạng độ tương thích kỹ năng với vị trí tuyển dụng ngay lập tức.</p>
        <button class="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all">
          Chọn File
        </button>
      </div>
    `;
    setupCVDragDrop();
    lucide.createIcons();
  }
}

// --- DYNAMIC CHARTS (APEX CHARTS) ---
let analyticsFunnelChart = null;
let sourcePieChart = null;
let monthlyLineChart = null;
let cvScoreRadar = null;

function initAnalyticsCharts() {
  const funnelEl = document.getElementById('analytics-funnel-chart-container');
  const sourceEl = document.getElementById('analytics-source-chart-container');
  const lineEl = document.getElementById('analytics-line-chart-container');

  if (funnelEl && window.ApexCharts) {
    if (analyticsFunnelChart) analyticsFunnelChart.destroy();
    
    analyticsFunnelChart = new ApexCharts(funnelEl, {
      series: [{
        name: 'Số lượng ứng viên',
        data: [1240, 680, 320, 85, 76]
      }],
      chart: {
        type: 'bar',
        height: 280,
        toolbar: { show: false }
      },
      plotOptions: {
        bar: {
          borderRadius: 6,
          horizontal: true,
          distributed: true,
          barHeight: '65%'
        }
      },
      colors: ['#10b981', '#34d399', '#6ee7b7', '#a7f3d0', '#065f46'],
      dataLabels: {
        enabled: true,
        textAnchor: 'start',
        style: { colors: ['#fff'], fontSize: '11px', fontFamily: 'Outfit' },
        formatter: function (val, opt) {
          return opt.w.globals.labels[opt.dataPointIndex] + ": " + val;
        },
        offsetX: 10
      },
      xaxis: {
        categories: ['Ứng tuyển', 'Sàng lọc CV', 'Phỏng vấn', 'Nhận Offer', 'Đã onboard'],
        labels: { style: { fontFamily: 'Outfit', colors: '#64748b' } }
      },
      yaxis: { labels: { show: false } },
      legend: { show: false },
      tooltip: { theme: 'light' }
    });
    analyticsFunnelChart.render();
  }

  if (sourceEl && window.ApexCharts) {
    if (sourcePieChart) sourcePieChart.destroy();

    sourcePieChart = new ApexCharts(sourceEl, {
      series: [45, 25, 18, 12],
      chart: { type: 'donut', height: 260 },
      labels: ['Website Careers', 'LinkedIn', 'Referral (Nội bộ)', 'Facebook/Kênh khác'],
      colors: ['#16a34a', '#10b981', '#34d399', '#cbd5e1'],
      legend: { position: 'bottom', fontFamily: 'Outfit' },
      dataLabels: { enabled: false },
      tooltip: { theme: 'light' }
    });
    sourcePieChart.render();
  }

  if (lineEl && window.ApexCharts) {
    if (monthlyLineChart) monthlyLineChart.destroy();

    monthlyLineChart = new ApexCharts(lineEl, {
      series: [{
        name: 'Lượng hồ sơ nộp',
        data: [150, 230, 180, 290, 420, 380]
      }],
      chart: { type: 'area', height: 260, toolbar: { show: false } },
      stroke: { curve: 'smooth', colors: ['#16a34a'] },
      fill: {
        type: 'gradient',
        gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.1, colorStops: [] }
      },
      xaxis: {
        categories: ['T12/2025', 'T1/2026', 'T2/2026', 'T3/2026', 'T4/2026', 'T5/2026'],
        labels: { style: { fontFamily: 'Outfit', colors: '#64748b' } }
      },
      colors: ['#16a34a'],
      tooltip: { theme: 'light' }
    });
    monthlyLineChart.render();
  }
}

function renderCVScreeningCharts() {
  const radarEl = document.getElementById('cv-radar-chart-container');
  if (radarEl && window.ApexCharts) {
    if (cvScoreRadar) cvScoreRadar.destroy();

    cvScoreRadar = new ApexCharts(radarEl, {
      series: [
        {
          name: 'Điểm CV của bạn',
          data: [90, 75, 95, 60, 80]
        },
        {
          name: 'Yêu cầu chuẩn (AI Engineer)',
          data: [80, 80, 85, 75, 70]
        }
      ],
      chart: {
        type: 'radar',
        height: 280,
        toolbar: { show: false }
      },
      colors: ['#16a34a', '#94a3b8'],
      labels: ['Python Programming', 'Machine Learning', 'SQL / Database', 'Cloud Infrastructure', 'NLP & Algorithms'],
      legend: {
        position: 'bottom',
        fontFamily: 'Outfit'
      },
      markers: { size: 4 },
      xaxis: {
        labels: {
          style: {
            colors: ['#64748b', '#64748b', '#64748b', '#64748b', '#64748b'],
            fontSize: '11px',
            fontFamily: 'Outfit'
          }
        }
      },
      tooltip: { theme: 'light' }
    });
    cvScoreRadar.render();
  }
}

// --- AI ASSISTANT CHATBOT ---
const CHATBOT_KNOWLEDGE = [
  { keywords: ["quy trình", "vòng", "bước", "tuyển dụng"], response: "Quy trình tuyển dụng tại Cốc Cốc đối với khối R&D AI gồm 4 bước chính: 1) Sàng lọc CV qua AI, 2) Bài test coding online, 3) Phỏng vấn kỹ thuật & văn hoá trực tuyến, 4) Thương lượng offer và Onboarding. Tổng thời gian khoảng 2-3 tuần." },
  { keywords: ["phúc lợi", "chế độ", "bảo hiểm", "phép", "lương"], response: "Tại Cốc Cốc, bạn sẽ được hưởng gói phúc lợi cực kỳ hấp dẫn: Bảo hiểm sức khỏe PVI cao cấp, 15 ngày phép/năm, thưởng tháng 13 & performance bonus, hỗ trợ thiết bị làm việc xịn (Macbook Pro/Dell XPS), trà sữa và đồ ăn vặt miễn phí tại văn phòng, các gói teambuilding định kỳ." },
  { keywords: ["văn hóa", "môi trường", "làm việc"], response: "Văn hóa Cốc Cốc đề cao sự cởi mở (Openness), trao quyền làm chủ (Ownership) và luôn đổi mới (Innovation). Đội ngũ trẻ trung (độ tuổi trung bình 27-29), thân thiện và không có khoảng cách cấp bậc. Bạn được tự do thử nghiệm công nghệ mới." },
  { keywords: ["hybrid", "thời gian", "giờ làm"], response: "Cốc Cốc áp dụng mô hình làm việc linh hoạt (Flexible/Hybrid Work): Bạn có thể đăng ký làm việc tại nhà một số ngày trong tuần. Thời gian làm việc tiêu chuẩn từ Thứ 2 đến Thứ 6, thời gian check-in tự do trước 9:30 AM." },
  { keywords: ["ai browser", "sản phẩm ai", "assistant"], response: "Cốc Cốc đang tích hợp AI chuyên sâu vào nhân trình duyệt phục vụ 28 triệu người Việt. Các tính năng nổi bật bao gồm Cốc Cốc AI Assistant (chat tóm tắt, viết content), AI Search Relevance (xếp hạng tìm kiếm thông minh) và dịch thuật nhanh." },
  { keywords: ["phỏng vấn", "chuẩn bị", "ôn gì"], response: "Để chuẩn bị phỏng vấn AI Engineer tốt nhất, bạn nên ôn tập: 1) Các thuật toán cấu trúc dữ liệu cơ bản (như Binary Search, Hash Map), 2) Kiến thức ML căn bản (Overfitting, Gradient Descent), 3) Kỹ năng giải quyết bài toán gợi ý (Recommend System) và System Design." }
];

function initChatbot() {
  const chatForm = document.getElementById('chat-form');
  if (!chatForm) return;

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleUserChatMessage();
  });

  // Handle Quick suggestions click
  const chips = document.querySelectorAll('.chat-suggestion-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const input = document.getElementById('chat-input');
      if (input) {
        input.value = chip.textContent.trim();
        handleUserChatMessage();
      }
    });
  });
}

function handleUserChatMessage() {
  const input = document.getElementById('chat-input');
  if (!input) return;

  const msg = input.value.trim();
  if (!msg) return;

  const container = document.getElementById('chat-messages');
  if (!container) return;

  // Render User Bubble
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-bubble-user p-3 max-w-[80%] ml-auto text-sm shadow-sm';
  userDiv.innerHTML = `<p>${msg}</p>`;
  container.appendChild(userDiv);

  input.value = '';
  container.scrollTop = container.scrollHeight;

  state.chatCount++;
  if (state.chatCount === 3 && !state.badges['chat-pro'].unlocked) {
    unlockBadge('chat-pro');
    state.candidate.points += 30;
    updateCandidateUI();
    triggerConfetti();
  }

  // Render Bot Loading
  const botLoadingId = 'bot-loading-' + Date.now();
  const botLoadingDiv = document.createElement('div');
  botLoadingDiv.id = botLoadingId;
  botLoadingDiv.className = 'chat-bubble-bot p-4 max-w-[80%] flex items-center justify-start';
  botLoadingDiv.innerHTML = `
    <div class="typing-dots">
      <span></span><span></span><span></span>
    </div>
  `;
  container.appendChild(botLoadingDiv);
  container.scrollTop = container.scrollHeight;

  // Bot response generation
  setTimeout(() => {
    // Delete loading bubble
    const loadingBubble = document.getElementById(botLoadingId);
    if (loadingBubble) loadingBubble.remove();

    // Match keywords for dynamic response
    let responseText = "Cảm ơn bạn đã hỏi Cốc Cốc AI Assistant! Để tiện trả lời chính xác, bạn có thể hỏi về: Quy trình tuyển dụng, Chế độ phúc lợi, Văn hóa làm việc hoặc Các gói Hybrid working nhé.";
    
    const lowercaseMsg = msg.toLowerCase();
    for (const item of CHATBOT_KNOWLEDGE) {
      const matches = item.keywords.some(k => lowercaseMsg.includes(k));
      if (matches) {
        responseText = item.response;
        break;
      }
    }

    const botDiv = document.createElement('div');
    botDiv.className = 'chat-bubble-bot p-4 max-w-[80%] text-sm';
    botDiv.innerHTML = `<p>${responseText}</p>`;
    container.appendChild(botDiv);
    container.scrollTop = container.scrollHeight;

  }, 1000);
}

// --- GAMIFICATION: LEADERBOARD, BADGES & QUIZ ---
function renderGamification() {
  // Badges grid
  const badgeContainer = document.getElementById('badge-container');
  if (badgeContainer) {
    badgeContainer.innerHTML = '';
    Object.values(state.badges).forEach(b => {
      const card = document.createElement('div');
      card.className = `badge-card p-4 rounded-xl text-center cursor-pointer border ${b.unlocked ? 'bg-white border-green-200' : 'bg-white border-gray-200 opacity-50'}`;
      card.innerHTML = `
        <div class="text-3xl mb-2">${b.icon}</div>
        <p class="text-xs font-bold text-gray-900">${b.title}</p>
        <span class="text-[9px] font-bold uppercase ${b.unlocked ? 'text-green-600' : 'text-gray-400'}">${b.unlocked ? 'Đã đạt' : 'Khóa'}</span>
      `;
      card.addEventListener('click', () => {
        alert(`Huy hiệu: ${b.title}\n\nMô tả: ${b.desc}\n\nTrạng thái: ${b.unlocked ? 'Đã nhận được' : 'Chưa đạt được. Hãy tiếp tục hành trình tuyển dụng để mở khóa!'}`);
      });
      badgeContainer.appendChild(card);
    });
  }

  // Leaderboard lists
  const boardEl = document.getElementById('leaderboard-list');
  if (boardEl) {
    boardEl.innerHTML = '';
    state.leaderboard.forEach(p => {
      let bgClass = "bg-gray-50 border-gray-100";
      let trophy = "";
      if (p.rank === 1) { bgClass = "bg-amber-50 border-amber-200"; trophy = "🥇"; }
      else if (p.rank === 2) { bgClass = "bg-slate-100 border-slate-200"; trophy = "🥈"; }
      else if (p.rank === 3) { bgClass = "bg-orange-50 border-orange-200"; trophy = "🥉"; }

      if (p.isSelf) bgClass += " ring-2 ring-green-500 font-bold";

      const row = document.createElement('div');
      row.className = `flex items-center justify-between p-3.5 border rounded-xl ${bgClass} transition-all duration-300`;
      row.innerHTML = `
        <div class="flex items-center gap-2.5">
          <span class="text-sm font-extrabold text-gray-400 w-5">${trophy || p.rank}</span>
          <span class="text-sm text-gray-800">${p.name}</span>
        </div>
        <span class="text-sm font-black text-green-700">${p.points.toLocaleString()} pts</span>
      `;
      boardEl.appendChild(row);
    });
  }
}

function unlockBadge(badgeId) {
  if (state.badges[badgeId]) {
    state.badges[badgeId].unlocked = true;
    renderGamification();
  }
}

// Interactive Quiz System
window.startGamificationQuiz = function() {
  state.currentQuizQuestion = 0;
  state.quizAnswers = [];
  
  // Show quiz modal
  let quizModal = document.getElementById('quiz-modal');
  if (!quizModal) {
    quizModal = document.createElement('div');
    quizModal.id = 'quiz-modal';
    quizModal.className = 'fixed inset-0 z-[115] flex items-center justify-center bg-black/40 backdrop-blur-xs';
    document.body.appendChild(quizModal);
  }

  renderQuizQuestion();
  quizModal.style.display = 'flex';
}

function renderQuizQuestion() {
  const modal = document.getElementById('quiz-modal');
  if (!modal) return;

  const currentIdx = state.currentQuizQuestion;
  
  if (currentIdx >= QUIZ_QUESTIONS.length) {
    // Show summary
    calculateQuizResults();
    return;
  }

  const q = QUIZ_QUESTIONS[currentIdx];
  modal.innerHTML = `
    <div class="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-gray-100 mx-4">
      <div class="flex justify-between items-center mb-4">
        <span class="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded">Câu hỏi ${currentIdx + 1}/${QUIZ_QUESTIONS.length}</span>
        <button onclick="closeQuizModal()" class="text-gray-400 hover:text-gray-600"><i data-lucide="x" style="width:16px;height:16px"></i></button>
      </div>
      <h3 class="text-base font-bold text-gray-900 mb-4 leading-relaxed">${q.q}</h3>
      <div class="space-y-3">
        ${q.options.map((opt, idx) => `
          <button onclick="selectQuizAnswer(${idx})" class="w-full text-left p-3.5 bg-gray-50 hover:bg-green-50 border border-gray-100 hover:border-green-300 rounded-xl text-sm transition-all text-gray-700 font-medium">
            ${opt}
          </button>
        `).join('')}
      </div>
    </div>
  `;
  lucide.createIcons();
}

window.selectQuizAnswer = function(optIdx) {
  state.quizAnswers.push(optIdx);
  state.currentQuizQuestion++;
  renderQuizQuestion();
}

window.closeQuizModal = function() {
  const modal = document.getElementById('quiz-modal');
  if (modal) modal.style.display = 'none';
}

function calculateQuizResults() {
  const modal = document.getElementById('quiz-modal');
  if (!modal) return;

  let correctCount = 0;
  QUIZ_QUESTIONS.forEach((q, idx) => {
    if (state.quizAnswers[idx] === q.answer) {
      correctCount++;
    }
  });

  const earnedPoints = correctCount * 40;
  state.candidate.points += earnedPoints;

  modal.innerHTML = `
    <div class="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-gray-100 text-center mx-4">
      <div class="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
        🎉
      </div>
      <h3 class="text-xl font-bold text-gray-900 mb-1">Kết quả Quiz</h3>
      <p class="text-sm text-gray-500 mb-4">Bạn đã trả lời đúng <span class="font-bold text-green-600">${correctCount}/${QUIZ_QUESTIONS.length}</span> câu hỏi.</p>
      
      <div class="bg-gray-50 rounded-xl p-4 mb-6">
        <p class="text-xs text-gray-400">Điểm thưởng nhận được</p>
        <p class="text-2xl font-black text-green-600">+${earnedPoints} pts</p>
      </div>

      <button onclick="closeQuizModal()" class="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all shadow-md">
        Tuyệt vời! Quay lại
      </button>
    </div>
  `;
  
  updateCandidateUI();
  triggerConfetti();
}

// --- VISUAL UTILS: CONFETTI ---
function triggerConfetti() {
  if (window.confetti) {
    window.confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#16a34a', '#34d399', '#facc15']
    });
  } else {
    // Fallback simple alerts or custom visual effect
    console.log("Confetti triggered!");
  }
}

// --- EMAIL INBOX & AUTOMATED NOTIFICATIONS ENGINE ---
function initInbox() {
  // Setup email item clicks and actions via delegation
  const listEl = document.getElementById('email-list');
  if (listEl) {
    listEl.addEventListener('click', (e) => {
      const item = e.target.closest('.email-item');
      if (item) {
        selectEmail(item.dataset.emailId);
      }
    });
  }
}

function updateEmailBadge() {
  const unreadCount = state.emails.filter(e => e.unread).length;
  const badgeEl = document.getElementById('inbox-unread-badge');
  if (badgeEl) {
    if (unreadCount > 0) {
      badgeEl.textContent = unreadCount;
      badgeEl.style.display = 'inline-block';
    } else {
      badgeEl.style.display = 'none';
    }
  }
}

function renderInbox() {
  const listEl = document.getElementById('email-list');
  const bodyPane = document.getElementById('email-body-pane');
  if (!listEl || !bodyPane) return;

  listEl.innerHTML = '';
  
  if (state.emails.length === 0) {
    listEl.innerHTML = `<p class="text-xs text-slate-400 text-center py-8">Hộp thư trống</p>`;
    bodyPane.innerHTML = `<p class="text-sm text-slate-400 text-center py-24">Không có tin nhắn nào được chọn</p>`;
    return;
  }

  // Render email list (newest first)
  const sortedEmails = [...state.emails].reverse();
  sortedEmails.forEach(e => {
    const isActive = e.id === state.activeEmailId;
    const item = document.createElement('div');
    item.dataset.emailId = e.id;
    item.className = `email-item p-4 border-b border-slate-50 cursor-pointer relative ${isActive ? 'active' : ''} ${e.unread ? 'unread' : ''}`;
    item.innerHTML = `
      <div class="flex justify-between items-start mb-1 pr-6">
        <span class="text-xs font-bold text-slate-800 truncate max-w-[120px]">${e.sender}</span>
        <span class="text-[10px] text-slate-400 font-medium">${e.date}</span>
      </div>
      <h4 class="text-xs text-slate-700 truncate mb-1">${e.subject}</h4>
      <p class="text-[10px] text-slate-400 truncate">${e.body.replace(/<[^>]*>/g, '')}</p>
    `;
    listEl.appendChild(item);
  });

  // Render active email body
  const activeEmail = state.emails.find(e => e.id === state.activeEmailId);
  if (activeEmail) {
    bodyPane.innerHTML = `
      <div class="pb-4 border-b border-slate-100 mb-6">
        <h3 class="text-lg font-bold text-slate-900 mb-3">${activeEmail.subject}</h3>
        <div class="flex justify-between items-center text-xs">
          <div>
            <span class="font-bold text-slate-800">${activeEmail.sender}</span>
            <span class="text-slate-400 ml-1">&lt;${activeEmail.senderEmail}&gt;</span>
          </div>
          <span class="text-slate-400">${activeEmail.date} ${activeEmail.time}</span>
        </div>
      </div>
      <div class="text-sm text-slate-700 leading-relaxed space-y-4">
        ${activeEmail.body}
      </div>
    `;
  } else {
    bodyPane.innerHTML = `<p class="text-sm text-slate-400 text-center py-24">Vui lòng chọn một email từ danh sách để xem chi tiết</p>`;
  }
}

function selectEmail(emailId) {
  state.activeEmailId = emailId;
  const email = state.emails.find(e => e.id === emailId);
  if (email && email.unread) {
    email.unread = false;
    state.candidate.points += 10; // 10 pts for reading emails!
    updateCandidateUI();
  }
  renderInbox();
}

function sendEmailSimulation(subject, body, senderName = "Cốc Cốc HR Team") {
  const newEmail = {
    id: 'email-' + Date.now(),
    sender: senderName,
    senderEmail: senderName.toLowerCase().replace(/\s+/g, '') + '@coccoc.com',
    subject: subject,
    date: new Date().toLocaleDateString('vi-VN'),
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    unread: true,
    body: body
  };
  state.emails.push(newEmail);
  state.activeEmailId = newEmail.id;
  updateCandidateUI();
}

// --- RECRUITER SECTION: MANUAL EMAIL COMPOSER SIMULATOR ---
const EMAIL_TEMPLATES = {
  confirm_cv: {
    subject: "Xác nhận đã tiếp nhận hồ sơ ứng tuyển - Cốc Cốc Corp",
    body: "Chào [Tên ứng viên],<br><br>Cảm ơn bạn đã quan tâm và nộp hồ sơ ứng tuyển vào Cốc Cốc. Chúng tôi đã nhận được CV của bạn cho vị trí [Tên vị trí].<br><br>Bộ phận Tuyển dụng (Talent Acquisition) đang tiến hành xem xét hồ sơ của bạn. Chúng tôi sẽ phản hồi lại bạn trong vòng 3 ngày làm việc tới.<br><br>Chúc bạn một ngày tốt lành!<br><br>Trân trọng,<br>Cốc Cốc HR Team"
  },
  invite_test: {
    subject: "Thư mời tham gia bài test kỹ thuật online - Cốc Cốc",
    body: "Chào [Tên ứng viên],<br><br>Qua bước đánh giá hồ sơ ban đầu, chúng tôi nhận thấy kỹ năng của bạn rất tiềm năng. Bộ phận R&D trân trọng mời bạn tham gia bài kiểm tra kỹ thuật (Coding Test) trực tuyến.<br><br>Bài test đã được kích hoạt trực tiếp trên Dashboard ứng viên của bạn. Vui lòng hoàn thiện bài kiểm tra này trước [Hạn chót].<br><br>Chúc bạn làm bài thi thật tốt!<br><br>Thân ái,<br>Cốc Cốc Recruiting Team"
  },
  invite_interview: {
    subject: "Thư mời phỏng vấn kỹ thuật - Vị trí AI Engineer - Cốc Cốc R&D",
    body: "Chào [Tên ứng viên],<br><br>Chúc mừng bạn đã hoàn thành xuất sắc bài test coding của Cốc Cốc. Trình độ lập trình thuật toán của bạn rất phù hợp với tiêu chuẩn dự án của chúng tôi.<br><br>Chúng tôi trân trọng mời bạn tham gia buổi Phỏng vấn Kỹ thuật trực tiếp cùng Hội đồng công nghệ R&D:<br>- Thời gian: 10:00 AM, Thứ Năm ngày 29/05/2026<br>- Hình thức: Phỏng vấn Video online trực tuyến.<br><br>Đường dẫn tham gia đã được hiển thị trên Dashboard tuyển dụng của bạn.<br><br>Hẹn gặp bạn trong buổi phỏng vấn sắp tới!<br><br>Trân trọng,<br>Cốc Cốc Talent Acquisition Team"
  },
  reject: {
    subject: "Thông báo kết quả ứng tuyển - Cốc Cốc Recruiting",
    body: "Chào [Tên ứng viên],<br><br>Cảm ơn bạn đã dành thời gian nộp hồ sơ và tham gia thi tuyển tại Cốc Cốc.<br><br>Sau khi xem xét kỹ lưỡng, chúng tôi rất tiếc khi hiện tại kỹ năng của bạn chưa hoàn toàn trùng khớp với tiêu chí tuyển dụng cụ thể của vị trí lần này. Tuy nhiên, chúng tôi sẽ lưu giữ thông tin của bạn trong kho dữ liệu nhân tài (Talent Pool) và liên hệ ngay khi có vị trí khác phù hợp hơn.<br><br>Chúc bạn luôn giữ vững đam mê công nghệ và gặt hái nhiều thành công trên con đường sự nghiệp sắp tới.<br><br>Trân trọng,<br>Cốc Cốc Recruitment Team"
  }
};

let currentComposeCandidate = { name: "", email: "" };

window.openEmailComposer = function(candidateName, candidateEmail) {
  currentComposeCandidate.name = candidateName;
  currentComposeCandidate.email = candidateEmail;

  let composer = document.getElementById('email-composer-modal');
  if (!composer) {
    composer = document.createElement('div');
    composer.id = 'email-composer-modal';
    composer.className = 'fixed inset-0 z-[130] flex items-center justify-center bg-black/40 backdrop-blur-xs';
    composer.innerHTML = `
      <div class="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-gray-100 mx-4">
        <div class="flex justify-between items-center mb-4 pb-2 border-b border-gray-100">
          <h3 class="text-base font-bold text-gray-900 flex items-center gap-1.5"><i data-lucide="mail" class="text-green-600" style="width:18px;height:18px"></i> Soạn thư gửi ứng viên</h3>
          <button onclick="closeComposerModal()" class="text-gray-400 hover:text-gray-600"><i data-lucide="x" style="width:18px;height:18px"></i></button>
        </div>
        <div class="space-y-4">
          <div class="grid grid-cols-6 items-center gap-2 text-xs">
            <span class="col-span-1 font-bold text-gray-400">Đến:</span>
            <input type="text" id="composer-to" readonly class="col-span-5 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg focus:outline-none text-slate-700 font-semibold">
          </div>
          <div class="grid grid-cols-6 items-center gap-2 text-xs">
            <span class="col-span-1 font-bold text-gray-400">Mẫu:</span>
            <select id="composer-template-select" onchange="updateComposerTemplate(this)" class="col-span-5 border border-slate-200 px-3 py-1.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400">
              <option value="">-- Chọn email mẫu tuyển dụng --</option>
              <option value="confirm_cv">Xác nhận đã nhận CV</option>
              <option value="invite_test">Thư mời làm bài test coding</option>
              <option value="invite_interview">Thư mời phỏng vấn Vòng 2</option>
              <option value="reject">Thư từ chối lịch sự</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-gray-400 mb-1">Tiêu đề email:</label>
            <input type="text" id="composer-subject" placeholder="Tiêu đề thư" class="w-full px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-xs">
          </div>
          <div>
            <label class="block text-xs font-bold text-gray-400 mb-1">Nội dung thư:</label>
            <textarea id="composer-body" rows="8" class="w-full px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-xs font-sans leading-relaxed"></textarea>
          </div>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-2 mt-6">
          <button onclick="sendMailtoClient()" class="py-2.5 px-4 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors">
            <i data-lucide="external-link" style="width:14px;height:14px"></i> Nháp trên Mail Client (mailto)
          </button>
          <div class="flex-1 flex gap-2 sm:justify-end">
            <button onclick="closeComposerModal()" class="py-2.5 px-4 border border-slate-200 hover:bg-slate-50 text-xs font-semibold rounded-xl transition-colors">Hủy</button>
            <button onclick="submitComposedEmail()" class="py-2.5 px-5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-green-600/10 flex items-center gap-1">
              <i data-lucide="send" style="width:14px;height:14px"></i> Gửi qua Server
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(composer);
  }

  document.getElementById('composer-to').value = `${candidateName} <${candidateEmail}>`;
  document.getElementById('composer-template-select').value = "";
  document.getElementById('composer-subject').value = "";
  document.getElementById('composer-body').value = "";
  
  composer.style.display = 'flex';
  lucide.createIcons();
}

window.updateComposerTemplate = function(selectEl) {
  const tempKey = selectEl.value;
  const subjInput = document.getElementById('composer-subject');
  const bodyInput = document.getElementById('composer-body');
  
  if (!tempKey || !EMAIL_TEMPLATES[tempKey]) {
    subjInput.value = "";
    bodyInput.value = "";
    return;
  }

  const template = EMAIL_TEMPLATES[tempKey];
  let customSubject = template.subject;
  let customBody = template.body
    .replace("[Tên ứng viên]", currentComposeCandidate.name)
    .replace("[Tên vị trí]", state.candidate.role)
    .replace("[Hạn chót]", "30/05/2026");

  subjInput.value = customSubject;
  bodyInput.value = customBody.replace(/<br>/g, "\n");
}

window.submitComposedEmail = function() {
  const subject = document.getElementById('composer-subject').value.trim();
  const rawBody = document.getElementById('composer-body').value.trim();

  if (!subject || !rawBody) {
    alert("Vui lòng điền đầy đủ tiêu đề và nội dung thư.");
    return;
  }

  const formattedBody = rawBody.replace(/\n/g, "<br>");

  // Simulate sending email to target candidate
  // If candidate email is the active user candidate, we push it to state.emails so user sees it in their simulated Inbox!
  const selfEmail = `${state.candidate.name.toLowerCase().replace(/\s+/g, '')}@gmail.com`;
  
  if (currentComposeCandidate.email.toLowerCase().includes("minh") || currentComposeCandidate.email.toLowerCase() === selfEmail) {
    sendEmailSimulation(subject, formattedBody, "Cốc Cốc Talent Acquisition");
  }

  alert(`Thư điện tử đã được gửi tự động tới ứng viên ${currentComposeCandidate.name} qua hệ thống email Cốc Cốc.`);
  
  closeComposerModal();
  triggerConfetti();
}

window.sendMailtoClient = function() {
  const subject = document.getElementById('composer-subject').value.trim();
  const body = document.getElementById('composer-body').value.trim();

  if (!subject || !body) {
    alert("Vui lòng điền tiêu đề và nội dung thư trước khi mở Mail Client.");
    return;
  }

  const mailtoUrl = `mailto:${currentComposeCandidate.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.open(mailtoUrl, '_blank');
}

window.closeComposerModal = function() {
  const modal = document.getElementById('email-composer-modal');
  if (modal) modal.style.display = 'none';
}

// --- AUTHENTICATION REGISTRATION AND LOGOUT SYSTEM ---
window.switchAuthTab = function(tab) {
  const tabSignin = document.getElementById('tab-signin');
  const tabSignup = document.getElementById('tab-signup');
  const formSignin = document.getElementById('form-signin');
  const formSignup = document.getElementById('form-signup');
  const errDiv = document.getElementById('auth-error');

  if (!tabSignin || !tabSignup || !formSignin || !formSignup) return;

  errDiv.classList.add('hidden');

  if (tab === 'signin') {
    tabSignin.classList.add('text-green-500', 'border-green-500');
    tabSignin.classList.remove('text-slate-400', 'border-transparent');
    tabSignup.classList.add('text-slate-400', 'border-transparent');
    tabSignup.classList.remove('text-green-500', 'border-green-500');
    formSignin.classList.remove('hidden');
    formSignup.classList.add('hidden');
  } else {
    tabSignup.classList.add('text-green-500', 'border-green-500');
    tabSignup.classList.remove('text-slate-400', 'border-transparent');
    tabSignin.classList.add('text-slate-400', 'border-transparent');
    tabSignin.classList.remove('text-green-500', 'border-green-500');
    formSignup.classList.remove('hidden');
    formSignin.classList.add('hidden');
  }
}

window.autoFillMinh = function() {
  const loginInput = document.getElementById('signin-login');
  const pwdInput = document.getElementById('signin-password');
  
  if (loginInput && pwdInput) {
    loginInput.value = "minh@gmail.com";
    pwdInput.value = "123456";
    
    // Auto-trigger submit
    const form = document.getElementById('form-signin');
    if (form) {
      const event = new Event('submit', { cancelable: true });
      form.dispatchEvent(event);
    }
  }
}

window.handleSignIn = function(e) {
  if (e) e.preventDefault();

  const loginVal = document.getElementById('signin-login').value.trim();
  const pwdVal = document.getElementById('signin-password').value;
  const errDiv = document.getElementById('auth-error');

  if (!loginVal || !pwdVal) {
    showAuthError("Vui lòng điền đầy đủ email/số điện thoại và mật khẩu.");
    return;
  }

  // Very simple simulation checks
  if (pwdVal.length < 6) {
    showAuthError("Mật khẩu phải có độ dài tối thiểu 6 ký tự.");
    return;
  }

  // Success login!
  // If logging in as customized accounts, update names, else restore Minh defaults.
  if (loginVal.includes('@') && !loginVal.toLowerCase().includes("minh")) {
    // Extract a name from email prefix
    const namePart = loginVal.split('@')[0];
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    state.candidate.name = formattedName;
    state.candidate.appliedJobs = [];
    state.candidate.progress = 1; // start over
    state.candidate.status = "Tài khoản mới tạo - Chưa nộp hồ sơ";
    state.candidate.points = 50;  // 50 signup points
  } else {
    // Keep default Minh credentials
    state.candidate.name = "Minh";
    state.candidate.appliedJobs = ["AI Engineer"];
    state.candidate.progress = 3;
    state.candidate.status = "Đang chờ kết quả vòng 2";
    state.candidate.points = 240;
  }

  completeAuthSuccess();
}

window.handleSignUp = function(e) {
  if (e) e.preventDefault();

  const nameVal = document.getElementById('signup-name').value.trim();
  const phoneVal = document.getElementById('signup-phone').value.trim();
  const emailVal = document.getElementById('signup-email').value.trim();
  const pwdVal = document.getElementById('signup-password').value;
  const confirmVal = document.getElementById('signup-confirm').value;

  if (!nameVal || !phoneVal || !emailVal || !pwdVal || !confirmVal) {
    showAuthError("Vui lòng nhập đầy đủ các trường thông tin đăng ký.");
    return;
  }

  // Validate Name length
  if (nameVal.length < 2) {
    showAuthError("Họ và tên tối thiểu phải từ 2 ký tự.");
    return;
  }

  // Validate Phone format (10 digit Vietnamese number)
  const phonePattern = /^0\d{9}$/;
  if (!phonePattern.test(phoneVal)) {
    showAuthError("Số điện thoại không hợp lệ. Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.");
    return;
  }

  // Validate Email
  if (!emailVal.includes('@') || !emailVal.endsWith('.com')) {
    showAuthError("Địa chỉ email (Gmail) không đúng định dạng.");
    return;
  }

  // Validate Password length
  if (pwdVal.length < 6) {
    showAuthError("Mật khẩu bảo mật phải có tối thiểu 6 ký tự.");
    return;
  }

  // Check matching passwords
  if (pwdVal !== confirmVal) {
    showAuthError("Xác nhận mật khẩu không trùng khớp.");
    return;
  }

  // Success Sign Up!
  state.candidate.name = nameVal;
  state.candidate.role = "AI Engineer";
  state.candidate.points = 50; // Give signup bonus points!
  state.candidate.progress = 1; // Stage 1: New account
  state.candidate.status = "Tài khoản mới tạo - Chưa nộp hồ sơ";
  state.candidate.appliedJobs = [];

  // Simulate welcome email customized to user
  state.emails = [
    {
      id: "welcome-email",
      sender: "Cốc Cốc HR Recruiting Team",
      senderEmail: "recruit@coccoc.com",
      subject: `Chào mừng ${nameVal} đến với Cốc Cốc AI Recruit 🚀`,
      date: new Date().toLocaleDateString('vi-VN'),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      unread: true,
      body: `Chào ${nameVal},<br><br>Chúc mừng bạn đã đăng ký tài khoản tuyển dụng thành công trên hệ thống <b>Cốc Cốc AI Recruit Portal</b>.<br><br><b>Thông tin đăng ký của bạn:</b><br>- Họ và tên: ${nameVal}<br>- Số điện thoại: ${phoneVal}<br>- Gmail đăng nhập: ${emailVal}<br><br>Hệ thống đã tặng riêng cho bạn <b>+50 điểm thưởng (pts)</b> làm quà chào mừng! Hãy tích lũy thêm điểm bằng cách hoàn thành các thử thách trên Dashboard và nộp hồ sơ CV của bạn.<br><br>Hãy bắt đầu hành trình bằng việc vào trang chủ ứng tuyển vị trí <b>AI Engineer</b>.<br><br>Trân trọng,<br><b>Cốc Cốc HR Talent Acquisition Team</b>`
    }
  ];
  state.activeEmailId = "welcome-email";

  // Sync registrant information directly to Google Sheets
  syncNewCandidateToSheet(nameVal, phoneVal, emailVal);

  completeAuthSuccess();
  alert(`Chúc mừng ${nameVal}! Tài khoản tuyển dụng đã được tạo thành công. Bạn đã nhận được +50 điểm thưởng đăng ký.`);
}

function showAuthError(msg) {
  const errDiv = document.getElementById('auth-error');
  if (errDiv) {
    errDiv.textContent = msg;
    errDiv.classList.remove('hidden');
  }
}

function completeAuthSuccess() {
  const authContainer = document.getElementById('auth-container');
  const appContainer = document.getElementById('app-container');
  
  if (authContainer && appContainer) {
    authContainer.classList.add('hidden');
    appContainer.classList.remove('hidden');
    
    // Update visual layouts
    updateCandidateUI();
    
    // Jump to home page by default
    const homeBtn = document.querySelector('[data-view="home"]');
    if (homeBtn) homeBtn.click();
    
    triggerConfetti();
  }
}

window.handleLogOut = function() {
  const authContainer = document.getElementById('auth-container');
  const appContainer = document.getElementById('app-container');
  
  if (authContainer && appContainer) {
    // Clear forms inputs
    document.getElementById('signin-login').value = "";
    document.getElementById('signin-password').value = "";
    document.getElementById('signup-name').value = "";
    document.getElementById('signup-phone').value = "";
    document.getElementById('signup-email').value = "";
    document.getElementById('signup-password').value = "";
    document.getElementById('signup-confirm').value = "";

    // Show Auth hide App
    appContainer.classList.add('hidden');
    authContainer.classList.remove('hidden');
    
    // Toggle tab back to sign in
    switchAuthTab('signin');
  }
}

// --- GOOGLE SHEETS INTEGRATION ENGINE ---
function initGoogleSheetsUI() {
  const inputEl = document.getElementById('sheet-webhook-url');
  if (inputEl) {
    inputEl.value = state.webhookUrl;
  }
  updateSheetSyncStatusUI();
  renderSheetLogs();
}

window.saveSheetWebhook = function() {
  const inputEl = document.getElementById('sheet-webhook-url');
  if (!inputEl) return;

  const url = inputEl.value.trim();
  
  if (url && !url.startsWith('https://')) {
    alert("URL Webhook không hợp lệ. Vui lòng nhập link HTTPS từ Google Apps Script.");
    return;
  }

  state.webhookUrl = url;
  localStorage.setItem('coccoc_webhook_url', url);
  
  updateSheetSyncStatusUI();
  alert("Cấu hình đồng bộ Google Sheet đã được lưu thành công.");
}

function updateSheetSyncStatusUI() {
  const statusEl = document.getElementById('sheet-sync-status');
  if (!statusEl) return;

  if (state.webhookUrl) {
    statusEl.innerHTML = `<span class="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Đang đồng bộ`;
    statusEl.className = "px-2.5 py-1 bg-green-50 text-green-700 text-[10px] font-bold rounded-full border border-green-200 flex items-center gap-1";
  } else {
    statusEl.innerHTML = `<span class="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> Chưa kết nối`;
    statusEl.className = "px-2.5 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded-full border border-amber-200 flex items-center gap-1";
  }
}

function renderSheetLogs() {
  const tbody = document.getElementById('sheet-sync-logs');
  if (!tbody) return;

  if (state.sheetLogs.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="p-4 text-center text-slate-400 italic">Chưa có dữ liệu đồng bộ trong phiên này.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = '';
  // Show newest first
  const reversedLogs = [...state.sheetLogs].reverse();
  reversedLogs.forEach(log => {
    const isSuccess = log.status.toLowerCase().includes('success') || log.status.toLowerCase().includes('đồng bộ');
    const statusClass = isSuccess ? 'text-green-600 bg-green-50 font-bold' : 'text-slate-500 bg-slate-100';
    const row = document.createElement('tr');
    row.className = "border-b border-slate-100 hover:bg-slate-50/50";
    row.innerHTML = `
      <td class="p-2.5 text-slate-400 font-medium">${log.date}</td>
      <td class="p-2.5 font-bold text-slate-800">${log.name}</td>
      <td class="p-2.5 text-slate-600">${log.email}</td>
      <td class="p-2.5 text-slate-600">${log.phone}</td>
      <td class="p-2.5"><span class="px-2 py-0.5 rounded text-[10px] ${statusClass}">${log.status}</span></td>
    `;
    tbody.appendChild(row);
  });
}

function syncNewCandidateToSheet(name, phone, email) {
  const timestamp = new Date().toLocaleTimeString('vi-VN') + " " + new Date().toLocaleDateString('vi-VN');
  
  if (state.webhookUrl) {
    // Attempt standard POST request to Google Apps Script
    // We use mode: 'no-cors' so that the POST goes through even if they haven't configured Apps Script CORS correctly
    fetch(state.webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        phone: phone,
        email: email
      })
    })
    .then(() => {
      console.log("Candidate data posted successfully to Google Sheet Webhook.");
    })
    .catch((err) => {
      console.warn("Failed to POST to Google Sheet:", err);
    });

    // Record success in log
    state.sheetLogs.push({
      date: timestamp,
      name: name,
      email: email,
      phone: phone,
      status: "Success (Đồng bộ)"
    });
  } else {
    // Record locally-saved log if not connected
    state.sheetLogs.push({
      date: timestamp,
      name: name,
      email: email,
      phone: phone,
      status: "Lưu cục bộ (Chưa có Webhook)"
    });
  }

  // Persist logs
  localStorage.setItem('coccoc_sheet_logs', JSON.stringify(state.sheetLogs));
  
  // Re-render logs in UI if open
  renderSheetLogs();
}

window.showAppsScriptModal = function() {
  let modal = document.getElementById('apps-script-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'apps-script-modal';
    modal.className = 'fixed inset-0 z-[140] flex items-center justify-center bg-black/50 backdrop-blur-xs';
    modal.innerHTML = `
      <div class="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-lg w-full shadow-2xl mx-4 text-slate-300">
        <div class="flex justify-between items-center mb-4 pb-2 border-b border-white/5">
          <h3 class="text-sm font-bold text-white flex items-center gap-1.5"><i data-lucide="code" class="text-green-400" style="width:16px;height:16px"></i> Mã nguồn Google Apps Script</h3>
          <button onclick="closeAppsScriptModal()" class="text-gray-400 hover:text-white"><i data-lucide="x" style="width:16px;height:16px"></i></button>
        </div>
        <p class="text-xs text-slate-400 mb-3">Copy đoạn mã JS dưới đây và dán vào cửa sổ **Apps Script** trong Google Sheet của bạn:</p>
        <pre class="bg-black/40 border border-white/5 rounded-xl p-3.5 text-[10px] font-mono overflow-x-auto text-green-300 max-h-[240px] select-all leading-relaxed" id="apps-script-code-block"></pre>
        <div class="flex justify-between items-center mt-5">
          <span class="text-[10px] text-slate-500">Mẹo: Click 3 lần vào code để bôi đen toàn bộ</span>
          <div class="flex gap-2">
            <button onclick="closeAppsScriptModal()" class="px-4 py-2 border border-white/10 hover:bg-slate-800 text-xs font-bold rounded-xl text-white transition-colors">Đóng</button>
            <button onclick="copyAppsScriptCode()" class="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-green-600/10 flex items-center gap-1">
              <i data-lucide="copy" style="width:12px;height:12px"></i> Copy mã code
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  // Populate code snippet
  const code = `function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Tạo tiêu đề cột ở dòng đầu tiên nếu bảng tính trống
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Thời gian đăng ký", "Họ và tên", "Số điện thoại", "Gmail"]);
    }
    
    // Ghi dữ liệu ứng viên mới vào dòng tiếp theo
    sheet.appendRow([
      new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      data.name,
      data.phone,
      data.email
    ]);
    
    // Trả về phản hồi JSON hỗ trợ Cross-Origin
    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader("Access-Control-Allow-Origin", "*");
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader("Access-Control-Allow-Origin", "*");
  }
}`;

  document.getElementById('apps-script-code-block').textContent = code;
  modal.style.display = 'flex';
  lucide.createIcons();
}

window.copyAppsScriptCode = function() {
  const codeText = document.getElementById('apps-script-code-block').textContent;
  navigator.clipboard.writeText(codeText)
    .then(() => {
      alert("Đã sao chép mã nguồn Apps Script vào bộ nhớ tạm!");
    })
    .catch((err) => {
      console.error("Failed to copy code:", err);
    });
}

window.closeAppsScriptModal = function() {
  const modal = document.getElementById('apps-script-modal');
  if (modal) modal.style.display = 'none';
}


// =========================================================================
// --- ROOKIE ONBOARDING & BUDDY QUICK CHAT ENGINE ---
// =========================================================================

window.handleAcceptOffer = function() {
  state.candidate.isRookie = true;
  state.candidate.status = "Tân binh - Đang làm thủ tục Onboarding";
  state.candidate.points += 200; // Big bonus for accepting offer!

  // Unlock Rookie Star badge
  unlockBadge('rookie-star');

  // Simulate welcome onboarding email
  sendEmailSimulation(
    "Chào mừng Tân binh gia nhập Cốc Cốc R&D Team! 🚀",
    `Chào mừng <b>${state.candidate.name}</b>!<br><br>Chúc mừng bạn đã chính thức xác nhận thư mời nhận việc (Offer Letter) và gia nhập hàng ngũ Cốc Cốc-ers với vai trò <b>AI Engineer (Recommendation System)</b>.<br><br>Tài khoản tuyển dụng của bạn đã được chuyển sang chế độ <b>Tân binh (Rookie)</b>. Cổng thông tin Onboarding đã được kích hoạt trực tiếp trên Dashboard của bạn.<br><br><b>Các bước chuẩn bị tiếp theo:</b><br>1. Vào <b>Dashboard</b> để hoàn thành Checklist hội nhập (Handbook, HR Form, Roadmap).<br>2. Tham gia <b>Quiz Văn hóa Tân binh</b> để nhận thêm điểm thưởng và tìm hiểu các quy chế.<br>3. Liên hệ ngay với <b>Buddy Trần Tuấn Anh (Tech Lead)</b> qua khung chat nhanh trên Dashboard để trao đổi về lịch trình ngày đầu đi làm.<br><br><b>Thời gian và Địa điểm ngày đầu tiên:</b><br>- Thời gian: 09:30 AM, ngày 15/06/2026<br>- Địa điểm: Văn phòng Cốc Cốc Hà Nội, Tầng 6 tòa nhà HITC, 239 Xuân Thủy, Cầu Giấy.<br><br>Chào đón bạn đến với ngôi nhà chung Cốc Cốc!<br><br>Trân trọng,<br><b>HR Department - Cốc Cốc Corp</b>`
  );

  updateCandidateUI();
  triggerConfetti();

  alert("Tuyệt vời! Chào mừng Tân binh " + state.candidate.name + " đã chính thức nhận lời gia nhập Cốc Cốc R&D Team. Hãy bắt đầu hoàn thành các thủ tục nhập cuộc ngay trên Dashboard của bạn.");
}

window.handleRejectOffer = function() {
  const confirmReject = confirm("Bạn có chắc chắn muốn từ chối Thư mời nhận việc (Offer Letter) rất tiềm năng này từ Cốc Cốc không?");
  if (confirmReject) {
    state.candidate.progress = 4;
    state.candidate.status = "Đã từ chối Offer";
    
    sendEmailSimulation(
      "Xác nhận phản hồi đề xuất nhận việc - Cốc Cốc",
      `Chào ${state.candidate.name},<br><br>Chúng tôi đã nhận được phản hồi từ chối đề xuất làm việc của bạn cho vị trí AI Engineer tại Cốc Cốc R&D.<br><br>Rất tiếc vì chưa có cơ hội đồng hành cùng bạn trong giai đoạn này. Chướng ngại thử thách luôn là cơ hội để phát triển. Chúc bạn nhiều thành công trên chặng đường sự nghiệp sắp tới.<br><br>Trân trọng,<br>Cốc Cốc TA Team`
    );
    
    updateCandidateUI();
    alert("Đã ghi nhận phản hồi từ chối offer của bạn. Cảm ơn bạn đã tham gia quy trình thi tuyển tại Cốc Cốc.");
  }
}

window.updateOnboardingProgress = function(checkbox) {
  const checkboxes = document.querySelectorAll('.onboarding-task-checkbox');
  checkboxes.forEach((cb, idx) => {
    state.rookie.onboardingTasks[idx] = cb.checked;
  });

  const checkedCount = state.rookie.onboardingTasks.filter(Boolean).length;
  const totalCount = state.rookie.onboardingTasks.length;
  const percent = totalCount > 0 ? (checkedCount / totalCount) * 100 : 0;

  const onboardingBar = document.getElementById('onboarding-progress-bar');
  if (onboardingBar) onboardingBar.style.width = percent + '%';

  const onboardingBadge = document.getElementById('onboarding-progress-badge');
  if (onboardingBadge) onboardingBadge.textContent = Math.round(percent) + '% Hoàn thành';

  // Add small points for checking things
  if (checkbox && checkbox.checked) {
    state.candidate.points += 15;
    updateCandidateUI();
    triggerConfetti();
  } else {
    updateCandidateUI();
  }
}

window.openHRDataForm = function() {
  const modal = document.getElementById('hr-data-modal');
  if (modal) {
    modal.classList.remove('hidden');
    // Pre-populate if already saved
    document.getElementById('rookie-bank-acc').value = state.rookie.bankAccount;
    document.getElementById('rookie-shirt-size').value = state.rookie.shirtSize;
    document.getElementById('rookie-emergency').value = state.rookie.emergencyContact;
  }
}

window.closeHRDataForm = function() {
  const modal = document.getElementById('hr-data-modal');
  if (modal) modal.classList.add('hidden');
}

window.submitHRDataForm = function() {
  const bank = document.getElementById('rookie-bank-acc').value.trim();
  const shirt = document.getElementById('rookie-shirt-size').value;
  const emergency = document.getElementById('rookie-emergency').value.trim();

  if (!bank || !emergency) {
    alert("Vui lòng điền đầy đủ thông tin số tài khoản và người liên hệ khẩn cấp.");
    return;
  }

  state.rookie.bankAccount = bank;
  state.rookie.shirtSize = shirt;
  state.rookie.emergencyContact = emergency;

  // Mark task 2 as completed
  state.rookie.onboardingTasks[1] = true;
  state.candidate.points += 30; // Bonus points for completing HR form

  closeHRDataForm();
  updateOnboardingProgress(); // sync progress and checkboxes

  alert("Đã lưu thông tin nhân sự thành công! Checklist 'Form thông tin nhân sự hội nhập' đã được đánh dấu hoàn thành (+30 pts).");
}

// Rookie Quiz Questions
const ROOKIE_QUIZ = [
  {
    q: "Trang phục đi làm hàng ngày tại văn phòng Cốc Cốc như thế nào?",
    options: ["Mặc đồng phục vest lịch lãm bắt buộc", "Tự do, thoải mái và lịch sự (quần jeans, áo thun, giày thể thao)", "Phải mặc quần tây tối màu và sơ mi trắng đóng thùng"],
    answer: 1
  },
  {
    q: "Chế độ làm việc linh hoạt Hybrid tại Cốc Cốc yêu cầu check-in muộn nhất trước mấy giờ sáng?",
    options: ["8:30 AM", "9:00 AM", "9:30 AM"],
    answer: 2
  },
  {
    q: "Khi cần hỗ trợ về thiết bị máy móc làm việc, thẻ xe hoặc trà sữa pantry, tân binh nên liên hệ ai đầu tiên?",
    options: ["Buddy hướng dẫn hoặc phòng Hành chính Nhân sự (HR/Admin)", "Tổng giám đốc công ty Cốc Cốc", "Đội ngũ kỹ thuật bảo vệ tòa nhà"],
    answer: 0
  }
];

let rookieQuizStep = 0;
let rookieQuizAnswers = [];

window.startRookieCultureQuiz = function() {
  rookieQuizStep = 0;
  rookieQuizAnswers = [];
  const modal = document.getElementById('rookie-quiz-modal');
  if (modal) {
    modal.classList.remove('hidden');
    renderRookieQuizQuestion();
  }
}

function renderRookieQuizQuestion() {
  const modal = document.getElementById('rookie-quiz-modal');
  if (!modal) return;

  if (rookieQuizStep >= ROOKIE_QUIZ.length) {
    calculateRookieQuizResults();
    return;
  }

  const q = ROOKIE_QUIZ[rookieQuizStep];
  modal.innerHTML = `
    <div class="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-gray-100 mx-4">
      <div class="flex justify-between items-center mb-4">
        <span class="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded">Quiz Tân Binh ${rookieQuizStep + 1}/${ROOKIE_QUIZ.length}</span>
        <button onclick="closeRookieQuizModal()" class="text-gray-400 hover:text-gray-600"><i data-lucide="x" style="width:16px;height:16px"></i></button>
      </div>
      <h3 class="text-base font-bold text-gray-900 mb-4 leading-relaxed">${q.q}</h3>
      <div class="space-y-3">
        ${q.options.map((opt, idx) => `
          <button onclick="selectRookieQuizAnswer(${idx})" class="w-full text-left p-3.5 bg-gray-50 hover:bg-green-50 border border-gray-100 hover:border-green-300 rounded-xl text-xs transition-all text-gray-700 font-bold leading-relaxed">
            ${opt}
          </button>
        `).join('')}
      </div>
    </div>
  `;
  lucide.createIcons();
}

window.selectRookieQuizAnswer = function(idx) {
  rookieQuizAnswers.push(idx);
  rookieQuizStep++;
  renderRookieQuizQuestion();
}

window.closeRookieQuizModal = function() {
  const modal = document.getElementById('rookie-quiz-modal');
  if (modal) modal.classList.add('hidden');
}

function calculateRookieQuizResults() {
  const modal = document.getElementById('rookie-quiz-modal');
  if (!modal) return;

  let correctCount = 0;
  ROOKIE_QUIZ.forEach((q, idx) => {
    if (rookieQuizAnswers[idx] === q.answer) correctCount++;
  });

  const passed = correctCount === ROOKIE_QUIZ.length;
  
  if (passed) {
    state.rookie.cultureQuizPassed = true;
    state.candidate.points += 100;
    unlockBadge('culture-champ');
    
    modal.innerHTML = `
      <div class="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-gray-100 text-center mx-4 animate-in">
        <div class="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
          🎓
        </div>
        <h3 class="text-lg font-bold text-gray-900 mb-1">Xuất Sắc! Điểm Tuyệt Đối</h3>
        <p class="text-xs text-gray-500 mb-4">Bạn đã trả lời đúng <strong>${correctCount}/${ROOKIE_QUIZ.length}</strong> câu hỏi và hiểu rõ văn hoá Cốc Cốc.</p>
        
        <div class="bg-gray-50 rounded-xl p-4 mb-6 text-xs text-slate-500">
          <p class="text-[10px] text-gray-400 font-bold">Điểm thưởng nhận được</p>
          <p class="text-xl font-black text-green-700 mt-1">+100 pts</p>
          <p class="mt-2 text-slate-400">Mở khóa huy hiệu: <strong class="text-green-600">🎓 Culture Champ</strong></p>
        </div>

        <button onclick="closeRookieQuizModal()" class="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
          Hoàn tất & Quay lại Dashboard
        </button>
      </div>
    `;
    triggerConfetti();
  } else {
    modal.innerHTML = `
      <div class="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-gray-100 text-center mx-4">
        <div class="w-16 h-16 bg-red-50 text-red-650 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
          ⚠️
        </div>
        <h3 class="text-lg font-bold text-gray-900 mb-1">Kết Quả: Chưa Đạt</h3>
        <p class="text-xs text-gray-500 mb-4">Bạn trả lời đúng <strong>${correctCount}/${ROOKIE_QUIZ.length}</strong> câu hỏi. Hãy tìm hiểu kỹ hơn và thử lại nhé.</p>
        
        <button onclick="startRookieCultureQuiz()" class="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold transition-all shadow-md mb-2">
          Làm lại Quiz
        </button>
        <button onclick="closeRookieQuizModal()" class="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-500 rounded-xl transition-colors">
          Để sau
        </button>
      </div>
    `;
  }
  updateCandidateUI();
}

// Buddy Chat replies logic
const BUDDY_KNOWLEDGE = [
  { keywords: ["mang gì", "mang theo gì", "chuẩn bị gì", "hồ sơ", "giấy tờ", "cccd"], response: "Ngày đầu tiên đi làm em chỉ cần mang theo Căn cước công dân bản gốc để bảo vệ HITC làm thẻ ra vào, và mặc đồ thoải mái nhé. Laptop công ty (Macbook Pro 16 inch M3 Pro) anh đã nhận bàn giao hộ em từ phòng IT rồi, để sẵn trên bàn làm việc của em nha!" },
  { keywords: ["ăn trưa", "ăn gì", "ăn trưa ở đâu", "cơm trưa", "quán ngon"], response: "Văn phòng Cốc Cốc HITC nằm ở khu Cầu Giấy, quanh đây vô vàn quán ngon em ơi. Mọi người hay gọi đồ chung trên Grab rồi ăn ở Pantry tầng 6, hoặc rủ nhau ra ngõ 233 ăn bún chả, cơm niêu. Trưa ngày đầu tiên anh dẫn em đi ăn bún chả nhé!" },
  { keywords: ["trang phục", "mặc gì", "ăn mặc", "dresscode", "quần áo"], response: "Môi trường Cốc Cốc cực kỳ thoải mái và năng động, không ép buộc mặc vest hay đồ công sở đâu em. Em cứ mặc áo thun, quần jeans và giày thể thao cho dễ di chuyển là chuẩn nhất rồi." },
  { keywords: ["mấy giờ", "thời gian", "checkin", "đến lúc nào", "giờ làm"], response: "Ngày đầu tiên onboarding em cứ có mặt ở sảnh tầng 6 lúc 09:30 AM nha. Từ ngày thứ hai thì thời gian làm việc linh hoạt, chỉ cần check-in vân tay trước 09:30 AM là ok." },
  { keywords: ["hybrid", "wfh", "làm việc ở nhà", "làm nhà"], response: "Team AI của mình đang áp dụng làm hybrid: 3 ngày lên VP (Thứ 2, 4, 6) và 2 ngày tự chọn làm việc ở nhà (WFH). Khi nào chính thức nhận việc, anh sẽ hướng dẫn em đăng ký lịch WFH trên hệ thống nhân sự." }
];

window.sendQuickBuddyQuestion = function(questionText) {
  // Add User Message to messages list
  state.rookie.buddyMessages.push({ sender: "user", text: questionText, time: new Date().toLocaleTimeString() });
  updateCandidateUI();

  // Trigger Buddy response typing
  triggerBuddyReply(questionText);
}

window.handleBuddyChatSubmit = function(e) {
  if (e) e.preventDefault();

  const input = document.getElementById('buddy-chat-input');
  if (!input) return;

  const msgText = input.value.trim();
  if (!msgText) return;

  // Add User message
  state.rookie.buddyMessages.push({ sender: "user", text: msgText, time: new Date().toLocaleTimeString() });
  input.value = '';
  updateCandidateUI();

  // Trigger response
  triggerBuddyReply(msgText);
}

function triggerBuddyReply(userMsg) {
  const chatContainer = document.getElementById('buddy-chat-messages');
  if (!chatContainer) return;

  // Show typing dot bubble
  const botLoadingId = 'buddy-loading-' + Date.now();
  const botLoadingDiv = document.createElement('div');
  botLoadingDiv.id = botLoadingId;
  botLoadingDiv.className = 'chat-bubble-bot p-3 max-w-[85%] flex items-center justify-start';
  botLoadingDiv.innerHTML = `
    <div class="typing-dots">
      <span></span><span></span><span></span>
    </div>
  `;
  chatContainer.appendChild(botLoadingDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;

  setTimeout(() => {
    // Remove loading bubble
    const loading = document.getElementById(botLoadingId);
    if (loading) loading.remove();

    // Check keywords
    const lowerMsg = userMsg.toLowerCase();
    let replyText = "Anh nghe rõ rồi. Em cứ yên tâm hoàn thành các checklist onboarding đi nhé. Ngày đầu tiên 15/06 em có mặt ở văn phòng Hà Nội lúc 09:30 AM, đến nơi gọi điện số 098.224.xxxx anh ra đón em ở sảnh tầng 6 nha!";
    
    for (const item of BUDDY_KNOWLEDGE) {
      const match = item.keywords.some(k => lowerMsg.includes(k));
      if (match) {
        replyText = item.response;
        break;
      }
    }

    state.rookie.buddyMessages.push({ sender: "buddy", text: replyText, time: new Date().toLocaleTimeString() });
    updateCandidateUI();

  }, 1000);
}

// --- HR CANDIDATE DETAILS DRAWER & AI INTEGRATION PREDICTOR ---
let currentDrawerCandidate = { name: "", email: "", matchScore: 0, role: "" };

window.openHRInsightsDrawer = function(name, email, matchScore, role) {
  currentDrawerCandidate = { name, email, matchScore, role };

  const drawer = document.getElementById('hr-insights-drawer');
  if (!drawer) return;

  // Populate basic info
  document.getElementById('hr-drawer-name').textContent = name;
  document.getElementById('hr-drawer-email').textContent = email;
  document.getElementById('hr-drawer-match-score').textContent = matchScore + "% Match";
  document.getElementById('hr-drawer-stage').textContent = name === state.candidate.name ? "Ứng viên Vòng " + state.candidate.progress : "Ứng viên Vòng 5";

  // Check stats details
  const codeStatusEl = document.getElementById('hr-drawer-code-status');
  const interviewStatusEl = document.getElementById('hr-drawer-interview-status');
  const pointsEl = document.getElementById('hr-drawer-points');

  if (name === state.candidate.name) {
    codeStatusEl.textContent = state.badges['code-master'].unlocked ? "Đạt (100%)" : "Chưa làm";
    interviewStatusEl.textContent = state.badges['offer-winner'].unlocked ? "Xuất sắc" : "Chờ PV";
    pointsEl.textContent = state.candidate.points + " pts";
  } else {
    codeStatusEl.textContent = "Đạt (100%)";
    interviewStatusEl.textContent = "Khá tốt";
    pointsEl.textContent = "850 pts";
  }

  // Populate report
  const reportContainer = document.getElementById('hr-drawer-integration-report');
  
  // Decide whether candidate has accepted offer (meaning they are rookie)
  const isRookieCandidate = (name === state.candidate.name && state.candidate.isRookie);

  if (isRookieCandidate) {
    // Generate AI Predictor report
    generateAIIntegrationReport();
  } else {
    // Show placeholder
    reportContainer.innerHTML = `
      <div class="border-t border-gray-150 pt-4">
        <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-1.5">
          <i data-lucide="cpu" class="text-green-600" style="width:18px;height:18px"></i> Dự báo mức độ hòa nhập sớm (AI Predictor)
        </h3>
        <div class="p-6 bg-slate-900 text-slate-350 rounded-3xl text-center italic text-xs leading-relaxed border border-white/5">
          Chưa có báo cáo dự báo hòa nhập. Báo cáo này sẽ được tự động kích hoạt ngay khi ứng viên nhấp "Accept Offer" để bắt đầu thủ tục Onboarding.
        </div>
      </div>
    `;
  }

  // Trigger open
  setTimeout(() => {
    drawer.classList.add('open');
    drawer.querySelector('.drawer-content').classList.add('open');
  }, 10);

  lucide.createIcons();
}

window.closeHRInsightsDrawer = function() {
  const drawer = document.getElementById('hr-insights-drawer');
  if (!drawer) return;

  drawer.querySelector('.drawer-content').classList.remove('open');
  drawer.classList.remove('open');
}

window.triggerHRComposerFromDrawer = function() {
  closeHRInsightsDrawer();
  setTimeout(() => {
    openEmailComposer(currentDrawerCandidate.name, currentDrawerCandidate.email);
  }, 350);
}

function generateAIIntegrationReport() {
  const reportContainer = document.getElementById('hr-drawer-integration-report');
  if (!reportContainer) return;

  // Let's compute dynamic integration index based on state variables
  let index = 75; // Base line
  
  // Code challenge: if solved, +10%
  if (state.badges['code-master'].unlocked) index += 10;
  
  // Culture Quiz: if solved, +5%
  if (state.rookie.cultureQuizPassed) index += 5;

  // Chats count with Buddy:
  const buddyChatsCount = state.rookie.buddyMessages.filter(m => m.sender === 'user').length;
  if (buddyChatsCount >= 3) index += 5;
  else if (buddyChatsCount > 0) index += 2;

  // Onboarding Tasks completed:
  const tasksCompleted = state.rookie.onboardingTasks.filter(Boolean).length;
  index += tasksCompleted * 2.5; // Up to 10%

  index = Math.min(98, index);

  let riskLevel = "Thấp (Low)";
  let riskBadgeColor = "bg-green-155 text-green-800";
  let riskIconColor = "text-green-500";
  
  if (index < 70) {
    riskLevel = "Cao (High)";
    riskBadgeColor = "bg-red-100 text-red-800";
    riskIconColor = "text-red-500";
  } else if (index < 85) {
    riskLevel = "Trung bình (Medium)";
    riskBadgeColor = "bg-amber-100 text-amber-850";
    riskIconColor = "text-amber-500";
  }

  // Cultural alignment: Quiz success = high, plus chat engagement
  let cultureScore = state.rookie.cultureQuizPassed ? 95 : 70;
  // Tech Adaptability: Coding test passed = high
  let adaptScore = state.badges['code-master'].unlocked ? 92 : 80;
  // Proactivity: Chat assistant count and buddy chats
  let proactivityScore = Math.min(95, 60 + (state.chatCount * 5) + (buddyChatsCount * 10));

  // AI Recommendation text block based on score
  let aiRecommendation = "";
  if (riskLevel.includes("Thấp")) {
    aiRecommendation = `Ứng viên có sự hòa hợp văn hóa cực cao, phản xạ giao tiếp tự tin và chủ động thực hiện sớm các thủ tục nhân sự. Kỹ năng lập trình đạt điểm tối đa trên test cases.
    <br><strong class="text-green-700">Khuyến nghị cho HR:</strong> Duy trì tiến độ đón tiếp tiêu chuẩn. Buddy nên giao việc ghép cặp (pair programming) trong tuần đầu tiên để tối đa tốc độ chuyển giao kỹ thuật.`;
  } else if (riskLevel.includes("Trung bình")) {
    aiRecommendation = `Ứng viên có năng lực chuyên môn tốt nhưng mức độ chủ động làm quen văn hóa còn ở mức trung bình (chưa hoàn thành quiz văn hóa hoặc tương tác ít với Buddy).
    <br><strong class="text-amber-850">Khuyến nghị cho HR:</strong> Nhờ Buddy Trần Tuấn Anh chủ động inbox nhắc nhở và hỏi han thêm. Lên lịch hẹn ăn trưa chung cùng Team AI vào ngày đầu tiên để ứng viên không cảm thấy bỡ ngỡ.`;
  } else {
    aiRecommendation = `Chỉ số tương tác onboarding ban đầu rất thấp. Ứng viên chưa tải handbook và không nhắn tin trao đổi với Buddy. Có rủi ro khó hòa nhập hoặc thay đổi quyết định vào phút chót.
    <br><strong class="text-red-700">Khuyến nghị cho HR:</strong> HR cần gọi điện trực tiếp thăm hỏi tình hình chuẩn bị của ứng viên, kiểm tra xem họ có gặp khó khăn gì về hệ thống/tài liệu không để kịp thời tháo gỡ.`;
  }

  reportContainer.innerHTML = `
    <div class="border-t border-gray-150 pt-4 space-y-5 animate-in">
      <h3 class="font-bold text-gray-900 flex items-center gap-1.5">
        <i data-lucide="cpu" class="text-green-600" style="width:18px;height:18px"></i> Dự báo hòa nhập bằng AI (Early Predictor)
      </h3>
      
      <!-- General score layout -->
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-150 p-4 rounded-2xl text-center">
          <p class="text-[10px] text-gray-400 font-bold uppercase">Chỉ số hòa nhập (AI Index)</p>
          <p class="text-2xl font-black text-green-700 mt-1">${index}%</p>
        </div>
        <div class="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center">
          <p class="text-[10px] text-gray-400 font-bold uppercase">Mức độ rủi ro rời bỏ</p>
          <span class="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold ${riskBadgeColor}">${riskLevel}</span>
        </div>
      </div>

      <!-- Dimension sliders -->
      <div class="space-y-3.5">
        <div>
          <div class="flex justify-between text-xs mb-1">
            <span class="font-bold text-slate-700">Sự hòa hợp văn hóa (Cultural Fit)</span>
            <span class="font-black text-green-700">${cultureScore}%</span>
          </div>
          <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div class="h-full bg-green-600" style="width: ${cultureScore}%"></div>
          </div>
        </div>

        <div>
          <div class="flex justify-between text-xs mb-1">
            <span class="font-bold text-slate-700">Thích nghi chuyên môn (Adaptability)</span>
            <span class="font-black text-green-700">${adaptScore}%</span>
          </div>
          <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div class="h-full bg-green-600" style="width: ${adaptScore}%"></div>
          </div>
        </div>

        <div>
          <div class="flex justify-between text-xs mb-1">
            <span class="font-bold text-slate-700">Tính chủ động tương tác (Proactivity)</span>
            <span class="font-black text-green-700">${proactivityScore}%</span>
          </div>
          <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div class="h-full bg-green-600" style="width: ${proactivityScore}%"></div>
          </div>
        </div>
      </div>

      <!-- AI Warning Recommendation -->
      <div class="p-4 bg-green-50/50 border border-green-150 rounded-2xl text-xs text-slate-700 leading-relaxed">
        <span class="font-black text-green-800">Dự đoán hành vi & Đề xuất hành động:</span>
        <p class="mt-1">${aiRecommendation}</p>
      </div>

      <!-- HR action checklist -->
      <div class="border border-slate-100 rounded-2xl p-4 bg-slate-50">
        <h4 class="text-xs font-bold text-slate-800 mb-3">Kế hoạch hỗ trợ nhập cuộc (HR Action Plan)</h4>
        <div class="space-y-2 text-xs text-slate-650">
          <label class="flex items-center gap-2">
            <input type="checkbox" checked disabled class="rounded text-green-600 border-slate-300 w-3.5 h-3.5">
            <span class="line-through text-slate-400">1. Gửi Email tự động chào đón và liên kết Buddy (Đã xong)</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" class="rounded text-green-600 border-slate-300 w-3.5 h-3.5">
            <span>2. Chuẩn bị Welcome Kit (Áo thun size ${state.rookie.shirtSize}, sổ tay, bình nước Cốc Cốc)</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" class="rounded text-green-600 border-slate-300 w-3.5 h-3.5">
            <span>3. Buddy đặt lịch ăn trưa chào đón ngày đầu tiên 15/06</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" class="rounded text-green-600 border-slate-300 w-3.5 h-3.5">
            <span>4. Thiết lập lịch 1-on-1 kiểm tra tiến độ cuối tuần đầu tiên</span>
          </label>
        </div>
      </div>
    </div>
  `;
}


