/**
 * Main Application Logic & View Controller
 */

function initBonorngApp() {

  // Initialize State
  let currentTab = 'dashboard';
  let activeTaskCategory = 'ប្រជុំ';
  let weeklyChartInstance = null;
  let qualityChartInstance = null;

  // Cache DOM Elements
  const liveClockEl = document.getElementById('liveClock');
  const greetingEl = document.getElementById('greetingText');
  const userDisplayNameEl = document.getElementById('userDisplayName');
  const userRoleEl = document.getElementById('userRole');
  const userAvatarEl = document.getElementById('userAvatar');
  const schoolTitleEl = document.getElementById('schoolTitle');
  const academicYearEl = document.getElementById('academicYear');

  // Load and apply profile data
  function renderProfile() {
    const p = window.appStore.data.profile;
    if (p) {
      if (!p.schoolName || p.schoolName.includes('ស៊ីសុវត្ថិ') || p.schoolName.includes('បឹងត្របែក')) {
        p.schoolName = 'វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី';
        window.appStore.save();
      }
      if (!p.role || p.role === 'គ្រូបង្រៀន') {
        p.role = 'គ្រូបង្រៀនគណិតវិទ្យា · វិទ្យាល័យព្រះយុគន្ធរ NGS';
        window.appStore.save();
      }
    }
    if (userDisplayNameEl) userDisplayNameEl.textContent = p.name ? `លោកគ្រូ ${p.name.replace(/^លោកគ្រូ\s*/, '')}` : 'លោកគ្រូ នួន បូណង';
    if (userRoleEl) userRoleEl.textContent = p.role || 'គ្រូបង្រៀនគណិតវិទ្យា · វិទ្យាល័យព្រះយុគន្ធរ NGS';
    if (schoolTitleEl) schoolTitleEl.textContent = p.schoolName || 'វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី';
    if (academicYearEl) academicYearEl.textContent = `ឆ្នាំសិក្សា ${p.academicYear || '២០២៦-២០២៧'}`;
    
    const bannerName = document.getElementById('bannerTeacherName');
    if (bannerName) bannerName.textContent = p.username || 'Bonorng11';
    
    const bannerSubject = document.getElementById('bannerSubject');
    if (bannerSubject) bannerSubject.textContent = p.subject || 'គណិតវិទ្យា';

    const streakCount = document.getElementById('streakCount');
    if (streakCount) streakCount.textContent = p.streak || 0;

    const avatarUrl = p.avatar || 'teacher-profile.jpg';
    if (userAvatarEl) userAvatarEl.src = avatarUrl;
    const headerAvatarEl = document.getElementById('headerAvatar');
    if (headerAvatarEl) headerAvatarEl.src = avatarUrl;
    const bannerAvatarEl = document.getElementById('bannerAvatar');
    if (bannerAvatarEl) bannerAvatarEl.src = avatarUrl;
    const settingAvatarEl = document.getElementById('settingAvatarPreview');
    if (settingAvatarEl) settingAvatarEl.src = avatarUrl;

    const headerTeacherName = document.getElementById('headerTeacherName');
    if (headerTeacherName) headerTeacherName.textContent = p.name ? `លោកគ្រូ ${p.name.replace(/^លោកគ្រូ\s*/, '')}` : 'លោកគ្រូ នួន បូណង';
    const headerTeacherRole = document.getElementById('headerTeacherRole');
    if (headerTeacherRole) headerTeacherRole.textContent = p.role || 'គ្រូបង្រៀនគណិតវិទ្យា NGS';
  }

  // Live Clock & Dynamic Greeting
  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'ល្ងាច' : 'ព្រឹក';
    const displayHours = (hours % 12 || 12).toString().padStart(2, '0');
    
    const khmerNumbers = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];
    const toKhmerNum = (numStr) => numStr.toString().split('').map(d => khmerNumbers[parseInt(d)] || d).join('');
    
    if (liveClockEl) {
      liveClockEl.textContent = `ម៉ោង ${toKhmerNum(displayHours)}:${toKhmerNum(minutes)} ${ampm}`;
    }

    if (greetingEl) {
      const p = window.appStore.data.profile || {};
      const teacherName = p.name ? `លោកគ្រូ ${p.name.replace(/^លោកគ្រូ\s*/, '')}` : 'លោកគ្រូ នួន បូណង';
      if (hours < 12) {
        greetingEl.innerHTML = `អរុណសួស្តី ${teacherName}!`;
      } else if (hours < 17) {
        greetingEl.innerHTML = `ទិវាសួស្តី ${teacherName}!`;
      } else {
        greetingEl.innerHTML = `សាយ័ណ្ហសួស្តី ${teacherName}!`;
      }
    }
  }

  setInterval(updateClock, 1000);
  updateClock();
  renderProfile();

  // Navigation & App Drawer Logic
  const navButtons = document.querySelectorAll('.nav-link');
  const tabContents = document.querySelectorAll('.tab-content');
  const sidebarEl = document.getElementById('tasklySidebar');
  const backdropEl = document.getElementById('mobileSidebarBackdrop');
  const headerTitleEl = document.getElementById('headerSectionTitle');
  const btnBackHomeEl = document.getElementById('btnBackToHome');

  const SECTION_TITLES = {
    dashboard: 'ផ្ទាំងដើម (Home)',
    lessonplans: 'កិច្ចតែងការបង្រៀន',
    questionbank: 'ធនាគារសំណួរ',
    slides: 'ស្លាយបង្រៀន PPTX',
    schedule: 'កាលវិភាគបង្រៀន',
    attendance: 'វត្តមានសិស្ស',
    grades: 'ពិន្ទុ & របាយការណ៍',
    mathgames: 'ល្បែងសិក្សាគណិត',
    tools: 'ឧបករណ៍បង្រៀន',
    portfolio: 'ស្នាដៃ & គម្រោង',
    settings: 'ការកំណត់ប្រព័ន្ធ'
  };

  function setMobileDrawer(open) {
    if (!sidebarEl) return;
    if (open) {
      sidebarEl.classList.remove('-translate-x-full');
      if (backdropEl) backdropEl.classList.remove('hidden');
    } else {
      sidebarEl.classList.add('-translate-x-full');
      if (backdropEl) backdropEl.classList.add('hidden');
    }
  }

  const btnDrawerOpen = document.getElementById('btnMobileSidebarOpen');
  const btnDrawerClose = document.getElementById('btnMobileSidebarClose');
  const btnBottomMore = document.getElementById('btnMobileBottomMore');
  const btnSidebarCollapse = document.getElementById('btnSidebarCollapse');
  if (btnDrawerOpen) btnDrawerOpen.addEventListener('click', () => setMobileDrawer(true));
  if (btnBottomMore) btnBottomMore.addEventListener('click', () => setMobileDrawer(true));
  if (btnDrawerClose) btnDrawerClose.addEventListener('click', () => setMobileDrawer(false));
  if (backdropEl) backdropEl.addEventListener('click', () => setMobileDrawer(false));
  if (btnSidebarCollapse && sidebarEl) {
    btnSidebarCollapse.addEventListener('click', () => {
      sidebarEl.classList.toggle('md:hidden');
      const icon = btnSidebarCollapse.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-angles-left');
        icon.classList.toggle('fa-angles-right');
      }
    });
  }

  // Wire Far-Left Cobalt Icon Rail
  const railButtons = document.querySelectorAll('#proIconRail .rail-btn[data-rail]');
  function syncIconRail(tabId) {
    const railMap = {
      dashboard: 'dashboard',
      lessonplans: 'lessonplans',
      slides: 'lessonplans',
      schedule: 'lessonplans',
      attendance: 'attendance',
      grades: 'attendance',
      questionbank: 'questionbank',
      tools: 'tools',
      mathgames: 'tools',
      portfolio: 'dashboard',
      settings: 'dashboard'
    };
    const activeRail = railMap[tabId] || 'dashboard';
    railButtons.forEach(rb => {
      rb.classList.toggle('rail-active', rb.dataset.rail === activeRail);
    });
  }
  railButtons.forEach(rb => {
    rb.addEventListener('click', () => {
      const target = rb.dataset.rail;
      if (target) switchTab(target);
    });
  });

  function switchTab(tabId) {
    currentTab = tabId;
    setMobileDrawer(false);
    if (headerTitleEl) headerTitleEl.textContent = SECTION_TITLES[tabId] || 'NGS App';
    if (btnBackHomeEl) {
      if (tabId === 'dashboard') btnBackHomeEl.classList.add('hidden');
      else btnBackHomeEl.classList.remove('hidden');
    }
    tabContents.forEach(tab => {
      if (tab.id === `tab-${tabId}`) {
        tab.classList.remove('hidden');
      } else {
        tab.classList.add('hidden');
      }
    });

    navButtons.forEach(btn => {
      if (btn.dataset.tab === tabId) {
        btn.classList.add('nav-active');
      } else {
        btn.classList.remove('nav-active');
      }
    });
    syncIconRail(tabId);

    // Re-render tab specific content
    if (tabId === 'dashboard') {
      renderDashboardStats();
      renderTasksList();
      initCharts();
    if (typeof window.renderTasklyTaskList === 'function') {
      window.renderTasklyTaskList('all');
      window.renderMiniCalendar();
      window.renderUpcomingTasksList();
    }
    } else if (tabId === 'grades') {
      renderGradesTable();
    } else if (tabId === 'attendance') {
      renderAttendanceTable();
    } else if (tabId === 'schedule') {
      renderScheduleTable();
    } else if (tabId === 'lessonplans') {
      renderLessonPlans();
    } else if (tabId === 'slides') {
      if (window.teachingSlidesManager) {
        window.teachingSlidesManager.render();
      }
    } else if (tabId === 'portfolio') {
      renderPortfolios();
    } else if (tabId === 'tools') {
      initFullTools();
    } else if (tabId === 'mathgames') {
      if (window.mathGames) {
        window.mathGames.showBlitzStart();
      }
    } else if (tabId === 'questionbank') {
      if (window.questionBank) {
        window.questionBank.init();
      }
    } else if (tabId === 'settings') {
      loadSettingsForm();
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      if (tab) switchTab(tab);
    });
  });

  // Category Chip Selection in Quick Task
  const taskChips = document.querySelectorAll('.task-chip');
  taskChips.forEach(chip => {
    chip.addEventListener('click', () => {
      taskChips.forEach(c => c.classList.remove('bg-purple-600', 'text-white'));
      chip.classList.add('bg-purple-600', 'text-white');
      activeTaskCategory = chip.dataset.category || 'ប្រជុំ';
    });
  });

  // Submit Quick Task
  const btnSubmitTask = document.getElementById('btnSubmitTask');
  const quickTaskInput = document.getElementById('quickTaskInput');
  if (btnSubmitTask && quickTaskInput) {
    btnSubmitTask.addEventListener('click', () => {
      const noteText = quickTaskInput.value.trim();
      const now = new Date();
      const newTask = {
        id: Date.now(),
        type: activeTaskCategory,
        note: noteText || `បានបំពេញកិច្ចការ៖ ${activeTaskCategory}`,
        date: now.toISOString().slice(0, 10),
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        done: true
      };

      window.appStore.data.tasks.unshift(newTask);
      // Increment streak
      window.appStore.data.profile.streak = (window.appStore.data.profile.streak || 0) + 1;
      window.appStore.save();

      quickTaskInput.value = '';
      renderProfile();
      renderTasksList();
      renderDashboardStats();

      // Show toast
      showNotification('ជោគជ័យ', `បានកត់ត្រាកិច្ចការ «${activeTaskCategory}» រួចរាល់!`, 'success');
    });
  }

  // Render Tasks List on Dashboard
  function renderTasksList() {
    const listEl = document.getElementById('dashboardTasksList');
    if (!listEl) return;
    const tasks = window.appStore.data.tasks || [];
    if (tasks.length === 0) {
      listEl.innerHTML = `<p class="text-sm text-gray-500 py-2">មិនទាន់មានកត់ត្រាកិច្ចការនៅឡើយទេ</p>`;
      return;
    }

    listEl.innerHTML = tasks.slice(0, 5).map(t => `
      <div class="flex items-center justify-between p-2.5 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 hover:border-purple-200 transition">
        <div class="flex items-center gap-3">
          <span class="px-2.5 py-1 text-xs rounded-full font-medium bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
            ${t.type}
          </span>
          <span class="text-sm text-gray-800 dark:text-gray-200 font-medium">${t.note}</span>
        </div>
        <div class="text-xs text-gray-400 flex items-center gap-2">
          <span>${t.time}</span>
          <span class="text-green-500 font-bold">✓</span>
        </div>
      </div>
    `).join('');
  }

  // Render Dashboard Stat Counters
  function renderDashboardStats() {
    const d = window.appStore.data;
    const countObs = document.getElementById('countObservations');
    const countPlans = document.getElementById('countLessonPlans');
    const countStudents = document.getElementById('countTotalStudents');
    const countClasses = document.getElementById('countTotalClasses');

    if (countObs) countObs.textContent = d.observations ? d.observations.length : 0;
    if (countPlans) countPlans.textContent = (window.NGS_LESSON_PLANS_DATA ? window.NGS_LESSON_PLANS_DATA.length : (d.lessonPlans ? d.lessonPlans.length : 37));
    if (countStudents) countStudents.textContent = d.students ? d.students.length : 36;
    if (countClasses) {
      const uniqueClasses = new Set((d.schedule || []).map(s => s.class));
      countClasses.textContent = uniqueClasses.size || 3;
    }
  }

  // Charts Initialization (Listening Overview & Quality)
  function initCharts() {
    const weeklyCanvas = document.getElementById('weeklyChart');
    const qualityCanvas = document.getElementById('qualityChart');

    // 1. Tasks Overview: Smooth Purple Curved Line Chart (Pinterest Taskly Style)
    if (weeklyCanvas && typeof Chart !== 'undefined') {
      if (weeklyChartInstance) weeklyChartInstance.destroy();
      const ctx = weeklyCanvas.getContext('2d');

      // Create Soft Cobalt Area Gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, 200);
      gradient.addColorStop(0, 'rgba(37, 99, 235, 0.24)');
      gradient.addColorStop(0.8, 'rgba(37, 99, 235, 0.03)');
      gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');

      weeklyChartInstance = new Chart(weeklyCanvas, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Tasks',
            data: [12, 18, 14, 25, 18, 14, 20],
            borderColor: '#2563EB',
            borderWidth: 3,
            tension: 0.45, // Soft curved bezier
            fill: true,
            backgroundColor: gradient,
            pointBackgroundColor: '#2563EB',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2.5,
            pointRadius: 4.5,
            pointHoverRadius: 7,
            pointHoverBackgroundColor: '#2563EB',
            pointHoverBorderColor: '#ffffff',
            pointHoverBorderWidth: 3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#1E1B4B',
              titleFont: { family: 'Poppins', size: 11, weight: 'bold' },
              bodyFont: { family: 'Poppins', size: 12 },
              padding: 8,
              cornerRadius: 12,
              displayColors: false,
              callbacks: {
                label: function(context) {
                  return `${context.parsed.y} Tasks`;
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 30,
              ticks: {
                stepSize: 10,
                color: '#94A3B8',
                font: { family: 'Poppins', size: 10 }
              },
              grid: {
                color: 'rgba(226, 232, 240, 0.5)',
                drawBorder: false
              }
            },
            x: {
              ticks: {
                color: '#94A3B8',
                font: { family: 'Poppins', size: 11 }
              },
              grid: {
                display: false,
                drawBorder: false
              }
            }
          }
        }
      });
    }

    // 2. Tasks by Priority: 3D Pastel Doughnut Chart (High, Medium, Low)
    if (qualityCanvas && typeof Chart !== 'undefined') {
      if (qualityChartInstance) qualityChartInstance.destroy();
      qualityChartInstance = new Chart(qualityCanvas, {
        type: 'doughnut',
        data: {
          labels: ['High', 'Medium', 'Low'],
          datasets: [{
            data: [8, 10, 6],
            backgroundColor: [
              '#FB7185', // Rose Pink (High)
              '#FBBF24', // Warm Yellow (Medium)
              '#34D399'  // Mint Green (Low)
            ],
            borderWidth: 0,
            hoverOffset: 6,
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '72%',
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#1E1B4B',
              titleFont: { family: 'Poppins', size: 11, weight: 'bold' },
              bodyFont: { family: 'Poppins', size: 12 },
              padding: 8,
              cornerRadius: 10
            }
          }
        }
      });
    }
  }

  // Notification Toast Helper
  function showNotification(title, message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `p-4 mb-2 rounded-xl shadow-lg border text-sm flex items-start gap-3 transition-all duration-300 transform translate-y-2 bg-white dark:bg-slate-800 border-purple-200 dark:border-purple-800`;
    
    let icon = '🔔';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '⚠️';

    toast.innerHTML = `
      <span class="text-xl">${icon}</span>
      <div class="flex-1">
        <h4 class="font-bold text-gray-900 dark:text-white">${title}</h4>
        <p class="text-gray-600 dark:text-gray-300 text-xs mt-0.5">${message}</p>
      </div>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  window.showNotification = showNotification;

  /* ================== LUCKY WHEEL & NUMBER SPINNER MODAL ================== */
  const wheelModal = document.getElementById('wheelModal');
  const btnOpenWheel = document.getElementById('btnOpenWheel');
  const btnCloseWheel = document.getElementById('btnCloseWheel');
  const btnTriggerSpin = document.getElementById('btnTriggerSpin');
  const wheelWinnerBox = document.getElementById('wheelWinnerBox');
  const wheelWinnerText = document.getElementById('wheelWinnerText');
  const wheelWinnerNote = document.getElementById('wheelWinnerNote');
  const wheelHistoryContainer = document.getElementById('wheelHistoryContainer');
  const wheelHistoryList = document.getElementById('wheelHistoryList');
  const wheelRemainingBadge = document.getElementById('wheelRemainingBadge');
  const btnResetWheelPool = document.getElementById('btnResetWheelPool');
  const wheelEliminationMode = document.getElementById('wheelEliminationMode');

  // Tabs & Panels
  const wheelTabNumbers = document.getElementById('wheelTabNumbers');
  const wheelTabStudents = document.getElementById('wheelTabStudents');
  const wheelTabCustom = document.getElementById('wheelTabCustom');
  const wheelPanelNumbers = document.getElementById('wheelPanelNumbers');
  const wheelPanelStudents = document.getElementById('wheelPanelStudents');
  const wheelPanelCustom = document.getElementById('wheelPanelCustom');

  // Number Controls
  const wheelNumMin = document.getElementById('wheelNumMin');
  const wheelNumMax = document.getElementById('wheelNumMax');
  const wheelNumPrefix = document.getElementById('wheelNumPrefix');
  const btnApplyNumRange = document.getElementById('btnApplyNumRange');

  // Student Controls
  const wheelGradeSelect = document.getElementById('wheelGradeSelect');
  const wheelStudentCountBadge = document.getElementById('wheelStudentCountBadge');

  // Custom Controls
  const wheelCustomInput = document.getElementById('wheelCustomInput');
  const btnApplyCustomList = document.getElementById('btnApplyCustomList');

  let wheelMode = 'numbers'; // 'numbers' | 'students' | 'custom'
  let wheelItems = []; // current available pool
  let wheelOriginalPool = []; // full set for reset
  let wheelHistory = []; // array of picked items

  function getNumberList() {
    const minVal = parseInt(wheelNumMin?.value || '1', 10);
    const maxVal = parseInt(wheelNumMax?.value || '36', 10);
    const prefix = wheelNumPrefix?.value || 'num';
    const from = Math.min(minVal, maxVal);
    const to = Math.max(minVal, maxVal);
    const list = [];
    for (let i = from; i <= to; i++) {
      if (prefix === 'num') list.push(`លេខ ${i}`);
      else if (prefix === 'student') list.push(`សិស្សលេខ ${i}`);
      else if (prefix === 'group') list.push(`ក្រុមទី ${i}`);
      else list.push(String(i));
    }
    return list;
  }

  function getStudentList() {
    const grade = wheelGradeSelect?.value || 'all';
    const all = window.appStore?.data?.students || [];
    const cleanGrade = grade.replace(/^ថ្នាក់ទី\s*/, '').trim();
    const filtered = (grade === 'all') 
      ? all 
      : all.filter(s => (s.class === cleanGrade || s.class === grade || s.grade === grade || s.grade === `ថ្នាក់ទី ${cleanGrade}`));
    if (wheelStudentCountBadge) {
      wheelStudentCountBadge.textContent = `សិស្ស ${filtered.length} នាក់`;
    }
    return filtered.map(s => s.name);
  }

  function getCustomList() {
    const raw = wheelCustomInput?.value || '';
    return raw.split('\n').map(s => s.trim()).filter(s => s.length > 0);
  }

  function updateWheelRemaining() {
    if (wheelRemainingBadge) {
      wheelRemainingBadge.textContent = `នៅសល់៖ ${wheelItems.length} / ${wheelOriginalPool.length}`;
    }
  }

  function updateWheelHistoryUI() {
    if (!wheelHistoryContainer || !wheelHistoryList) return;
    if (wheelHistory.length === 0) {
      wheelHistoryContainer.classList.add('hidden');
      wheelHistoryList.innerHTML = '';
    } else {
      wheelHistoryContainer.classList.remove('hidden');
      wheelHistoryList.innerHTML = wheelHistory.map((item, idx) => `
        <span class="inline-block px-2 py-0.5 mr-1.5 rounded-lg bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 font-bold text-[11px]">
          #${idx + 1}: ${item}
        </span>
      `).join('');
    }
  }

  function resetWheelPool(fullReset = true) {
    if (wheelMode === 'numbers') {
      wheelOriginalPool = getNumberList();
    } else if (wheelMode === 'students') {
      wheelOriginalPool = getStudentList();
    } else {
      wheelOriginalPool = getCustomList();
    }

    if (fullReset) {
      wheelItems = [...wheelOriginalPool];
      wheelHistory = [];
      updateWheelHistoryUI();
    }

    if (wheelWinnerBox) wheelWinnerBox.classList.add('hidden');
    updateWheelRemaining();
    window.classroomTools.drawWheel('wheelCanvas', wheelItems);
  }

  function setWheelMode(mode) {
    wheelMode = mode;

    // Update Tab Styles
    const tabs = [
      { id: 'numbers', btn: wheelTabNumbers, panel: wheelPanelNumbers },
      { id: 'students', btn: wheelTabStudents, panel: wheelPanelStudents },
      { id: 'custom', btn: wheelTabCustom, panel: wheelPanelCustom }
    ];

    tabs.forEach(t => {
      if (t.id === mode) {
        t.btn?.classList.add('bg-white', 'dark:bg-slate-800', 'text-purple-700', 'dark:text-purple-300', 'shadow-sm');
        t.btn?.classList.remove('text-slate-600', 'dark:text-slate-400');
        t.panel?.classList.remove('hidden');
      } else {
        t.btn?.classList.remove('bg-white', 'dark:bg-slate-800', 'text-purple-700', 'dark:text-purple-300', 'shadow-sm');
        t.btn?.classList.add('text-slate-600', 'dark:text-slate-400');
        t.panel?.classList.add('hidden');
      }
    });

    resetWheelPool(true);
  }

  function openWheelModal() {
    if (!wheelModal) return;
    wheelModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');

    // Default to numbers 1 to 36
    if (wheelItems.length === 0) {
      resetWheelPool(true);
    } else {
      window.classroomTools.drawWheel('wheelCanvas', wheelItems);
    }
    if (wheelWinnerBox) wheelWinnerBox.classList.add('hidden');
  }

  function closeWheelModal() {
    if (!wheelModal) return;
    wheelModal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  // Attach Open / Close
  if (btnOpenWheel) btnOpenWheel.addEventListener('click', openWheelModal);
  if (btnCloseWheel) btnCloseWheel.addEventListener('click', closeWheelModal);

  // Mode Tabs
  if (wheelTabNumbers) wheelTabNumbers.addEventListener('click', () => setWheelMode('numbers'));
  if (wheelTabStudents) wheelTabStudents.addEventListener('click', () => setWheelMode('students'));
  if (wheelTabCustom) wheelTabCustom.addEventListener('click', () => setWheelMode('custom'));

  // Quick Preset Buttons (1-36, 1-40, 1-50, 1-99, 1-6)
  document.querySelectorAll('.wheel-preset-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const minVal = parseInt(btn.getAttribute('data-min') || '1', 10);
      const maxVal = parseInt(btn.getAttribute('data-max') || '36', 10);
      if (wheelNumMin) wheelNumMin.value = minVal;
      if (wheelNumMax) wheelNumMax.value = maxVal;

      // Highlight active preset button
      document.querySelectorAll('.wheel-preset-btn').forEach(b => {
        b.className = "wheel-preset-btn px-2.5 py-1 rounded-xl text-xs font-bold transition bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-purple-50";
      });
      if (maxVal === 99) {
        btn.className = "wheel-preset-btn px-2.5 py-1 rounded-xl text-xs font-bold transition bg-amber-500 text-white shadow-sm";
      } else {
        btn.className = "wheel-preset-btn px-2.5 py-1 rounded-xl text-xs font-bold transition bg-purple-600 text-white shadow-sm";
      }

      resetWheelPool(true);
    });
  });

  // Apply range changes
  if (btnApplyNumRange) btnApplyNumRange.addEventListener('click', () => resetWheelPool(true));
  if (wheelNumPrefix) wheelNumPrefix.addEventListener('change', () => resetWheelPool(true));

  // Student Grade dropdown
  if (wheelGradeSelect) wheelGradeSelect.addEventListener('change', () => resetWheelPool(true));

  // Custom List load
  if (btnApplyCustomList) btnApplyCustomList.addEventListener('click', () => resetWheelPool(true));

  // Reset Pool button
  if (btnResetWheelPool) btnResetWheelPool.addEventListener('click', () => {
    resetWheelPool(true);
    if (typeof showToast === 'function') {
      showToast('បានកំណត់បញ្ជីឡើងវិញពេញលេញ!', 'success');
    }
  });

  // Trigger Spin
  if (btnTriggerSpin) {
    btnTriggerSpin.addEventListener('click', () => {
      if (wheelItems.length === 0) {
        window.showStandardDialog({
          title: 'បញ្ជីទទេ!',
          text: 'លេខ ឬឈ្មោះទាំងអស់ត្រូវបានហៅអស់ហើយ! សូមចុចប៊ូតុង Reset ដើម្បីបង្វិលឡើងវិញ។',
          icon: 'warning',
          confirmText: 'កំណត់ឡើងវិញ (Reset)',
          onConfirm: () => resetWheelPool(true)
        });
        return;
      }

      if (window.classroomTools.wheelSpinning) return;

      if (wheelWinnerBox) wheelWinnerBox.classList.add('hidden');
      btnTriggerSpin.disabled = true;
      btnTriggerSpin.classList.add('opacity-75', 'cursor-not-allowed');

      window.classroomTools.spinWheel('wheelCanvas', wheelItems, (winner, idx) => {
        btnTriggerSpin.disabled = false;
        btnTriggerSpin.classList.remove('opacity-75', 'cursor-not-allowed');

        if (wheelWinnerBox && wheelWinnerText) {
          wheelWinnerText.textContent = winner;
          if (wheelWinnerNote) {
            const isElim = wheelEliminationMode && wheelEliminationMode.checked;
            wheelWinnerNote.textContent = isElim ? `(បានដកចេញពីកងវិល មិនហៅជាន់ទៀតឡើយ)` : `(ស្ថិតក្នុងកងវិលនៅឡើយ)`;
          }
          wheelWinnerBox.classList.remove('hidden');
        }

        // Add to history
        wheelHistory.push(winner);
        updateWheelHistoryUI();

        // Check Elimination mode
        if (wheelEliminationMode && wheelEliminationMode.checked) {
          wheelItems.splice(idx, 1);
          updateWheelRemaining();
          // Redraw with remaining items after short delay
          setTimeout(() => {
            window.classroomTools.drawWheel('wheelCanvas', wheelItems);
          }, 1200);
        }
      });
    });
  }

  // Keyboard shortcut: Esc closes wheelModal, Space triggers spin
  window.addEventListener('keydown', (e) => {
    if (!wheelModal || wheelModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      closeWheelModal();
    } else if (e.key === ' ' && document.activeElement !== wheelCustomInput && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      btnTriggerSpin?.click();
    }
  });

  /* ================== CLASSROOM TIMER MODAL ================== */
  const timerModal = document.getElementById('timerModal');
  const btnOpenTimer = document.getElementById('btnOpenTimer');
  const btnCloseTimer = document.getElementById('btnCloseTimer');
  const timerDisplay = document.getElementById('timerDisplay');
  const btnTimerStart = document.getElementById('btnTimerStart');
  const btnTimerPause = document.getElementById('btnTimerPause');
  const btnTimerReset = document.getElementById('btnTimerReset');

  function openTimerModal() {
    if (!timerModal) return;
    timerModal.classList.remove('hidden');
  }

  if (btnOpenTimer) btnOpenTimer.addEventListener('click', openTimerModal);
  if (btnCloseTimer) btnCloseTimer.addEventListener('click', () => timerModal.classList.add('hidden'));

  if (btnTimerStart) {
    btnTimerStart.addEventListener('click', () => {
      window.classroomTools.startTimer(
        (formatted) => { if (timerDisplay) timerDisplay.textContent = formatted; },
        () => {
          showNotification('ដល់ម៉ោងហើយ!', 'ពេលវេលាដែលបានកំណត់ត្រូវបានបញ្ចប់!', 'success');
        }
      );
    });
  }

  if (btnTimerPause) {
    btnTimerPause.addEventListener('click', () => {
      window.classroomTools.pauseTimer();
    });
  }

  if (btnTimerReset) {
    btnTimerReset.addEventListener('click', () => {
      window.classroomTools.resetTimer(300, (formatted) => {
        if (timerDisplay) timerDisplay.textContent = formatted;
      });
    });
  }

  // Quick preset timer buttons (1m, 3m, 5m, 10m)
  document.querySelectorAll('.timer-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sec = parseInt(btn.dataset.seconds) || 300;
      window.classroomTools.resetTimer(sec, (formatted) => {
        if (timerDisplay) timerDisplay.textContent = formatted;
      });
    });
  });

  /* ================== GRADES MANAGEMENT VIEW ================== */
  let currentGradesFilterClass = 'all';
  function renderGradesTable(filterClass = currentGradesFilterClass) {
    currentGradesFilterClass = filterClass;
    const tableBody = document.getElementById('gradesTableBody');
    if (!tableBody) return;

    let allStudents = window.appStore.data.students || [];
    let studentsToRank = allStudents;
    if (filterClass !== 'all') {
      studentsToRank = allStudents.filter(s => s.class === filterClass);
    }

    const rankedStudents = window.gradeManager.getRankedStudents(studentsToRank);
    tableBody.innerHTML = rankedStudents.map((s, idx) => `
      <tr class="border-b border-gray-100 dark:border-slate-700 hover:bg-purple-50/50 dark:hover:bg-slate-800/50 transition">
        <td class="p-3 text-center font-bold text-gray-500">${idx + 1}</td>
        <td class="p-3 font-mono text-xs text-purple-600 dark:text-purple-400 font-semibold">${s.id}</td>
        <td class="p-3 font-medium text-gray-900 dark:text-white">${s.name}</td>
        <td class="p-3 text-center text-xs text-gray-500">${s.sex || '—'}</td>
        <td class="p-3 text-center font-medium">${s.class}</td>
        <td class="p-3 text-center"><input type="number" class="w-14 text-center border rounded py-1 px-1 text-sm bg-white dark:bg-slate-800 grade-input" data-id="${s.id}" data-field="q1" value="${s.q1}"></td>
        <td class="p-3 text-center"><input type="number" class="w-14 text-center border rounded py-1 px-1 text-sm bg-white dark:bg-slate-800 grade-input" data-id="${s.id}" data-field="q2" value="${s.q2}"></td>
        <td class="p-3 text-center"><input type="number" class="w-14 text-center border rounded py-1 px-1 text-sm bg-white dark:bg-slate-800 grade-input" data-id="${s.id}" data-field="midterm" value="${s.midterm}"></td>
        <td class="p-3 text-center"><input type="number" class="w-14 text-center border rounded py-1 px-1 text-sm bg-white dark:bg-slate-800 grade-input" data-id="${s.id}" data-field="final" value="${s.final}"></td>
        <td class="p-3 text-center font-bold text-purple-700 dark:text-purple-300">${s.score100}</td>
        <td class="p-3 text-center">
          <span class="px-2 py-0.5 rounded text-xs font-bold ${
            s.letterGrade === 'A' ? 'bg-green-100 text-green-700' :
            s.letterGrade === 'B' ? 'bg-blue-100 text-blue-700' :
            s.letterGrade === 'C' ? 'bg-yellow-100 text-yellow-700' :
            s.letterGrade === 'D' ? 'bg-orange-100 text-orange-700' :
            'bg-red-100 text-red-700'
          }">${s.letterGrade} (${s.khmerGrade})</span>
        </td>
        <td class="p-3 text-center font-extrabold text-gray-700 dark:text-gray-200">#${s.rank}</td>
        <td class="p-3 text-center">
          <button class="text-red-500 hover:text-red-700 btn-delete-student text-xs px-2 py-1 rounded hover:bg-red-50" data-id="${s.id}">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');

    // Attach listeners for grades class filter buttons
    document.querySelectorAll('.grades-class-btn').forEach(btn => {
      btn.onclick = () => {
        const cls = btn.dataset.class;
        document.querySelectorAll('.grades-class-btn').forEach(b => {
          if (b.dataset.class === cls) {
            b.className = 'grades-class-btn px-3 py-1 rounded-xl font-bold transition bg-purple-600 text-white shadow-xs';
          } else {
            b.className = 'grades-class-btn px-2.5 py-1 rounded-xl font-bold transition bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-purple-50';
          }
        });
        renderGradesTable(cls);
      };
    });

    // Attach listeners for live grade editing
    document.querySelectorAll('.grade-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const id = e.target.dataset.id;
        const field = e.target.dataset.field;
        const val = parseFloat(e.target.value) || 0;
        const student = window.appStore.data.students.find(s => s.id === id);
        if (student) {
          student[field] = val;
          window.appStore.save();
          renderGradesTable();
        }
      });
    });

    // Delete student button
    document.querySelectorAll('.btn-delete-student').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        window.showStandardDialog({
          title: 'បញ្ជាក់ការលុបសិស្ស',
          text: `តើលោកគ្រូពិតជាចង់លុបសិស្សអត្តលេខ ${id} នេះមែនទេ?`,
          icon: 'warning',
          showCancel: true,
          confirmText: 'លុបចេញ',
          cancelText: 'បោះបង់',
          onConfirm: () => {
            window.appStore.data.students = window.appStore.data.students.filter(s => s.id !== id);
            window.appStore.save();
            renderGradesTable();
            showNotification('លុបរួចរាល់', `បានលុបសិស្សអត្តលេខ ${id}`, 'info');
          }
        });
      });
    });
  }

  // Export CSV button
  const btnExportGradesCSV = document.getElementById('btnExportGradesCSV');
  if (btnExportGradesCSV) {
    btnExportGradesCSV.addEventListener('click', () => {
      const ranked = window.gradeManager.getRankedStudents();
      window.gradeManager.exportCSV(ranked);
    });
  }

  // Add new student button & modal
  const btnOpenAddStudent = document.getElementById('btnOpenAddStudent');
  const addStudentModal = document.getElementById('addStudentModal');
  const btnCloseAddStudent = document.getElementById('btnCloseAddStudent');
  const btnSaveStudent = document.getElementById('btnSaveStudent');

  if (btnOpenAddStudent && addStudentModal) {
    btnOpenAddStudent.addEventListener('click', () => addStudentModal.classList.remove('hidden'));
    btnCloseAddStudent.addEventListener('click', () => addStudentModal.classList.add('hidden'));
    
    btnSaveStudent.addEventListener('click', () => {
      const name = document.getElementById('newStudentName').value.trim();
      const sex = document.getElementById('newStudentSex').value;
      const sClass = document.getElementById('newStudentClass').value;
      if (!name) {
        window.showStandardDialog({
          title: 'ខ្វះទិន្នន័យ',
          text: 'សូមបញ្ចូលឈ្មោះសិស្ស!',
          icon: 'warning'
        });
        return;
      }
      const newId = `NGS-${(window.appStore.data.students.length + 1).toString().padStart(3, '0')}`;
      window.appStore.data.students.push({
        id: newId,
        name: name,
        sex: sex,
        class: sClass,
        q1: 15,
        q2: 15,
        midterm: 40,
        final: 42,
        note: 'ទើបបញ្ចូល'
      });
      window.appStore.save();
      document.getElementById('newStudentName').value = '';
      addStudentModal.classList.add('hidden');
      renderGradesTable();
      if (window.groupGen && window.groupGen.selectedClass === sClass) {
        window.groupGen.loadClassStudents(sClass);
      }
      showNotification('ជោគជ័យ', `បានបន្ថែមសិស្ស «${name}» ជោគជ័យ!`, 'success');
    });
  }

  /* ================== ATTENDANCE VIEW ================== */
  let currentAttendanceFilterClass = 'all';
  function renderAttendanceTable(filterClass = currentAttendanceFilterClass) {
    currentAttendanceFilterClass = filterClass;
    const container = document.getElementById('attendanceListContainer');
    if (!container) return;
    let all = window.appStore.data.students || [];
    let students = (filterClass === 'all') ? all : all.filter(s => s.class === filterClass);
    const today = new Date().toISOString().slice(0, 10);
    const dateAttendance = (window.appStore.data.attendance && window.appStore.data.attendance[today]) || {};

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-3.5">
        ${students.map((s, idx) => {
          const status = dateAttendance[s.id] || 'P'; // P = Present, A = Absent, L = Leave
          return `
            <div class="p-4 bg-white dark:bg-slate-800 rounded-xl border border-[#E4EBF5] dark:border-slate-700 flex items-center justify-between gap-2 shadow-2xs hover:border-blue-300 transition">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-extrabold flex items-center justify-center shrink-0">${idx + 1}</span>
                <div class="min-w-0">
                  <h4 class="font-bold text-base text-slate-800 dark:text-white truncate">${s.name}</h4>
                  <span class="text-xs text-slate-400 font-mono">${s.id} · ${s.class}${s.sex ? ' · ' + s.sex : ''}</span>
                </div>
              </div>
              <div class="flex gap-1.5 shrink-0">
                <button class="px-2.5 py-1.5 text-xs rounded-lg font-bold transition ${status === 'P' ? 'bg-green-600 text-white shadow-xs' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'} btn-att" data-id="${s.id}" data-status="P">វត្តមាន</button>
                <button class="px-2.5 py-1.5 text-xs rounded-lg font-bold transition ${status === 'L' ? 'bg-amber-500 text-white shadow-xs' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'} btn-att" data-id="${s.id}" data-status="L">ច្បាប់</button>
                <button class="px-2.5 py-1.5 text-xs rounded-lg font-bold transition ${status === 'A' ? 'bg-red-600 text-white shadow-xs' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'} btn-att" data-id="${s.id}" data-status="A">អវត្ត</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Attach listeners for attendance class filter buttons
    document.querySelectorAll('.attendance-class-btn').forEach(btn => {
      btn.onclick = () => {
        const cls = btn.dataset.class;
        document.querySelectorAll('.attendance-class-btn').forEach(b => {
          if (b.dataset.class === cls) {
            b.className = 'attendance-class-btn px-3 py-1 rounded-xl font-bold transition bg-purple-600 text-white shadow-xs';
          } else {
            b.className = 'attendance-class-btn px-2.5 py-1 rounded-xl font-bold transition bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-purple-50';
          }
        });
        renderAttendanceTable(cls);
      };
    });

    // Click handler for attendance buttons
    document.querySelectorAll('.btn-att').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const status = btn.dataset.status;
        if (!window.appStore.data.attendance) window.appStore.data.attendance = {};
        if (!window.appStore.data.attendance[today]) window.appStore.data.attendance[today] = {};
        window.appStore.data.attendance[today][id] = status;
        window.appStore.save();
        renderAttendanceTable();
      });
    });
  }

  // Mark all present button
  const btnMarkAllPresent = document.getElementById('btnMarkAllPresent');
  if (btnMarkAllPresent) {
    btnMarkAllPresent.addEventListener('click', () => {
      const today = new Date().toISOString().slice(0, 10);
      if (!window.appStore.data.attendance) window.appStore.data.attendance = {};
      window.appStore.data.attendance[today] = {};
      (window.appStore.data.students || []).forEach(s => {
        window.appStore.data.attendance[today][s.id] = 'P';
      });
      window.appStore.save();
      renderAttendanceTable();
      showNotification('ស្រង់វត្តមាន', 'បានកត់ត្រាវត្តមានសិស្សទាំងអស់រួចរាល់!', 'success');
    });
  }

  /* ================== SCHEDULE (TIMETABLE) VIEW ================== */
  function renderScheduleTable() {
    const listEl = document.getElementById('scheduleList');
    if (!listEl) return;
    const schedule = window.appStore.data.schedule || [];

    const days = ['ចន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហស្បតិ៍', 'សុក្រ', 'សៅរ៍'];
    listEl.innerHTML = days.map(day => {
      const items = schedule.filter(s => s.day === day);
      return `
        <div class="card-soft p-4 mb-4">
          <div class="flex items-center justify-between pb-3 mb-3 border-b border-gray-100 dark:border-slate-700">
            <h3 class="font-bold text-base text-purple-700 dark:text-purple-400 flex items-center gap-2">
              <i class="fa-regular fa-calendar-check"></i> ថ្ងៃ${day}
            </h3>
            <span class="text-xs bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 px-2.5 py-1 rounded-full font-medium">
              ${items.length} ម៉ោងបង្រៀន
            </span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            ${items.length === 0 ? `<p class="text-xs text-gray-400 col-span-3 py-2">គ្មានម៉ោងបង្រៀន</p>` : items.map(it => `
              <div class="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700">
                <span class="text-xs text-purple-600 dark:text-purple-400 font-semibold">${it.period}</span>
                <h4 class="font-bold text-gray-800 dark:text-white mt-1">${it.subject} - <span class="text-purple-600">${it.class}</span></h4>
                <p class="text-xs text-gray-500 mt-1 flex items-center gap-1"><i class="fa-solid fa-location-dot text-gray-400"></i> ${it.room}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  /* ================== LESSON PLANS VIEW ================== */
  function renderLessonPlans() {
    if (window.lessonPlansManager) {
      window.lessonPlansManager.render();
      return;
    }
    const listEl = document.getElementById('lessonPlansList');
    if (!listEl) return;
    const plans = window.appStore.data.lessonPlans || [];

    listEl.innerHTML = plans.map(p => `
      <div class="card-soft p-5 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 flex items-center justify-center text-xl shrink-0">
            <i class="fa-solid fa-book-open"></i>
          </div>
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="px-2 py-0.5 rounded text-xs font-bold ${p.status === 'បានផ្ទៀងផ្ទាត់' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}">${p.status}</span>
              <span class="text-xs text-gray-400 font-mono">${p.week} · ${p.date}</span>
            </div>
            <h3 class="font-bold text-gray-900 dark:text-white text-base">${p.title}</h3>
            <p class="text-xs text-gray-500 mt-1">${p.grade} · មុខវិជ្ជា៖ ${p.subject} · ស្តង់ដារ ៥ ជំហាន NGS (ពិន្ទុ៖ <strong class="text-purple-600">${p.score}/50</strong>)</p>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <a href="${p.driveLink}" target="_blank" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-2 transition shadow">
            <i class="fa-solid fa-cloud-arrow-down"></i> បើកឯកសារ Drive
          </a>
        </div>
      </div>
    `).join('');
  }

  // Add Lesson Plan Modal & Button
  const btnOpenAddPlan = document.getElementById('btnOpenAddPlan');
  const addPlanModal = document.getElementById('addPlanModal');
  const btnCloseAddPlan = document.getElementById('btnCloseAddPlan');
  const btnSavePlan = document.getElementById('btnSavePlan');

  if (btnOpenAddPlan && addPlanModal) {
    btnOpenAddPlan.addEventListener('click', () => addPlanModal.classList.remove('hidden'));
    btnCloseAddPlan.addEventListener('click', () => addPlanModal.classList.add('hidden'));

    btnSavePlan.addEventListener('click', () => {
      const title = document.getElementById('newPlanTitle').value.trim();
      const grade = document.getElementById('newPlanGrade').value;
      const week = document.getElementById('newPlanWeek').value.trim();
      const drive = document.getElementById('newPlanDrive').value.trim();

      if (!title) {
        window.showStandardDialog({
          title: 'ខ្វះទិន្នន័យ',
          text: 'សូមបញ្ចូលចំណងជើងកិច្ចតែងការ!',
          icon: 'warning'
        });
        return;
      }

      window.appStore.data.lessonPlans.unshift({
        id: Date.now(),
        title,
        grade,
        subject: window.appStore.data.profile.subject || 'គណិតវិទ្យា',
        week: week || 'សប្ដាហ៍ថ្មី',
        date: new Date().toISOString().slice(0, 10),
        status: 'រង់ចាំការពិនិត្យ',
        stepsCount: 5,
        score: 0,
        driveLink: drive || 'https://drive.google.com/'
      });

      window.appStore.save();
      addPlanModal.classList.add('hidden');
      renderLessonPlans();
      showNotification('ជោគជ័យ', 'បានដាក់កិច្ចតែងការបង្រៀនថ្មីជោគជ័យ!', 'success');
    });
  }

  /* ================== PORTFOLIO & ACHIEVEMENTS ================== */
  function renderPortfolios() {
    const listEl = document.getElementById('portfolioList');
    if (!listEl) return;
    const items = window.appStore.data.portfolios || [];

    listEl.innerHTML = items.map(it => `
      <div class="card-soft p-5 mb-4">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-3 mb-2">
            <span class="px-2.5 py-1 text-xs rounded-full font-bold bg-amber-100 text-amber-800">
              <i class="fa-solid fa-award"></i> ${it.category}
            </span>
            <span class="text-xs text-gray-400 font-mono">${it.year}</span>
          </div>
        </div>
        <h3 class="font-bold text-gray-900 dark:text-white text-base">${it.title}</h3>
        <p class="text-xs text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">${it.description}</p>
      </div>
    `).join('');
  }

  /* ================== SETTINGS & PROFILE VIEW ================== */
  function loadSettingsForm() {
    const p = window.appStore.data.profile;
    document.getElementById('settingTeacherName').value = p.name || '';
    document.getElementById('settingUsername').value = p.username || '';
    document.getElementById('settingRole').value = p.role || '';
    document.getElementById('settingSubject').value = p.subject || '';
    document.getElementById('settingSchool').value = p.schoolName || '';
    document.getElementById('settingYear').value = p.academicYear || '';
    const settingAvatarEl = document.getElementById('settingAvatarPreview');
    if (settingAvatarEl) settingAvatarEl.src = p.avatar || 'teacher-profile.jpg';
  }

  // Upload/Change Avatar from Settings
  const settingAvatarInput = document.getElementById('settingAvatarInput');
  if (settingAvatarInput) {
    settingAvatarInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const p = window.appStore.data.profile;
          p.avatar = event.target.result;
          window.appStore.save();
          renderProfile();
          showNotification('បានផ្លាស់ប្ដូររូបថត', 'រូបថតប្រវត្តិរូបត្រូវបានផ្លាស់ប្ដូរដោយជោគជ័យ!', 'success');
        };
        reader.readAsDataURL(file);
      }
    });
  }

  const btnSaveSettings = document.getElementById('btnSaveSettings');
  if (btnSaveSettings) {
    btnSaveSettings.addEventListener('click', () => {
      const p = window.appStore.data.profile;
      p.name = document.getElementById('settingTeacherName').value.trim();
      p.username = document.getElementById('settingUsername').value.trim();
      p.role = document.getElementById('settingRole').value.trim();
      p.subject = document.getElementById('settingSubject').value.trim();
      p.schoolName = document.getElementById('settingSchool').value.trim();
      p.academicYear = document.getElementById('settingYear').value.trim();

      window.appStore.save();
      renderProfile();
      showNotification('រក្សាទុកជោគជ័យ', 'ព័ត៌មានប្រវត្តិរូប និងការកំណត់ត្រូវបានផ្លាស់ប្ដូរ!', 'success');
    });
  }

  // Backup JSON Download
  const btnBackupJSON = document.getElementById('btnBackupJSON');
  if (btnBackupJSON) {
    btnBackupJSON.addEventListener('click', () => {
      window.appStore.exportJSON();
      showNotification('Backup', 'បានទាញយកឯកសារបម្រុងទុកទិន្នន័យ (JSON) រួចរាល់!', 'success');
    });
  }

  // Restore JSON Upload
  const fileRestoreJSON = document.getElementById('fileRestoreJSON');
  if (fileRestoreJSON) {
    fileRestoreJSON.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const success = window.appStore.importJSON(event.target.result);
        if (success) {
          renderProfile();
          renderDashboardStats();
          renderTasksList();
          showNotification('ស្ដារទិន្នន័យជោគជ័យ', 'ទិន្នន័យទាំងអស់ត្រូវបាននាំចូលរួចរាល់!', 'success');
        } else {
          window.showStandardDialog({
            title: 'ឯកសារមិនត្រឹមត្រូវ',
            text: 'ឯកសារ JSON មិនត្រឹមត្រូវ សូមព្យាយាមម្ដងទៀត!',
            icon: 'error'
          });
        }
      };
      reader.readAsText(file);
    });
  }

  // Theme Toggle
  const btnToggleTheme = document.getElementById('btnToggleTheme');
  if (btnToggleTheme) {
    btnToggleTheme.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      const isDark = document.documentElement.classList.contains('dark');
      localStorage.setItem('BONORNG_THEME', isDark ? 'dark' : 'light');
    });
  }

  // Load saved theme
  if (localStorage.getItem('BONORNG_THEME') === 'dark') {
    document.documentElement.classList.add('dark');
  }

  // Print button
  const btnPrintReport = document.getElementById('btnPrintReport');
  if (btnPrintReport) {
    btnPrintReport.addEventListener('click', () => {
      window.print();
    });
  }

  // Quick Action Buttons on Welcome Banner
  const btnBannerAddPlan = document.getElementById('btnBannerAddPlan');
  if (btnBannerAddPlan) {
    btnBannerAddPlan.addEventListener('click', () => {
      switchTab('lessonplans');
      if (addPlanModal) addPlanModal.classList.remove('hidden');
    });
  }

  const btnBannerPortfolio = document.getElementById('btnBannerPortfolio');
  if (btnBannerPortfolio) {
    btnBannerPortfolio.addEventListener('click', () => {
      switchTab('portfolio');
    });
  }

  // Expose switchTab & workspace context helpers globally
  window.switchTab = switchTab;
  const TAB_ORDER = ['dashboard', 'lessonplans', 'questionbank', 'slides', 'schedule', 'attendance', 'grades', 'mathgames', 'tools', 'portfolio', 'settings'];
  window.stepWorkspaceTab = function(delta) {
    const idx = TAB_ORDER.indexOf(currentTab);
    const nextIdx = (idx + delta + TAB_ORDER.length) % TAB_ORDER.length;
    switchTab(TAB_ORDER[nextIdx]);
  };
  window.openGradeLessonPlans = function(grade) {
    switchTab('lessonplans');
    if (window.lessonPlansManager && typeof window.lessonPlansManager.setGrade === 'function') {
      window.lessonPlansManager.setGrade(grade);
    }
  };
  window.selectWorkspaceClass = function(cls, cardEl) {
    document.querySelectorAll('.sidebar-project-card[data-proj-class]').forEach(c => {
      c.classList.toggle('project-active', c.dataset.projClass === cls);
    });
    const wheelSel = document.getElementById('wheelGradeSelect');
    if (wheelSel) wheelSel.value = cls;
    const grpSel = document.getElementById('groupClassSelect');
    if (grpSel) grpSel.value = cls;
    if (window.groupGen && typeof window.groupGen.loadClassStudents === 'function') {
      window.groupGen.loadClassStudents(cls);
    }
  };
  window.openClassGroupSplit = function(cls) {
    window.selectWorkspaceClass(cls);
    const modal = document.getElementById('groupGenModal');
    if (modal) {
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      if (window.groupGen && typeof window.groupGen.drawWheel === 'function') {
        window.groupGen.drawWheel();
      }
    }
  };
  window.openClassAttendance = function(cls) {
    window.selectWorkspaceClass(cls);
    switchTab('attendance');
    document.querySelectorAll('.attendance-class-btn').forEach(b => {
      if (b.dataset.class === cls) {
        b.className = 'attendance-class-btn px-3 py-1 rounded-xl font-bold transition bg-purple-600 text-white shadow-xs';
      } else {
        b.className = 'attendance-class-btn px-2.5 py-1 rounded-xl font-bold transition bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-purple-50';
      }
    });
    renderAttendanceTable(cls);
  };

  // Wire header quick search bar
  const headerSearch = document.getElementById('tasklyHeaderSearch');
  if (headerSearch) {
    headerSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = headerSearch.value.trim();
        if (!q) return;
        switchTab('lessonplans');
        if (window.lessonPlansManager && typeof window.lessonPlansManager.setSearchQuery === 'function') {
          window.lessonPlansManager.setSearchQuery(q);
        }
      }
    });
  }

  // Initial tab render (supports URL query ?tab=... or #hash)
  const urlParams = new URLSearchParams(window.location.search);
  const hashTab = window.location.hash.replace('#', '');
  const initialTab = urlParams.get('tab') || (hashTab && document.getElementById('tab-' + hashTab) ? hashTab : null) || 'dashboard';
  switchTab(initialTab);


  // ==========================================
  // TASKLY PASTEL DASHBOARD CONTROLLER
  // ==========================================
  let currentTaskFilter = 'all';
  let calCurrentDate = new Date(); // default current date

  // Initial Khmer NGS teaching tasks
  const defaultTasklyTasks = [
    {
      id: 'task-1',
      title: 'រៀបចំកិច្ចតែងការ៖ ផលបូកតួនៃស្វ៊ីតផ្សេងៗ (ថ្នាក់ទី១១)',
      category: 'ថ្នាក់ទី ១១',
      catClass: 'pill-cat-lavender',
      date: 'សប្តាហ៍នេះ',
      priority: 'សំខាន់',
      priorityClass: 'pill-priority-high',
      done: false
    },
    {
      id: 'task-2',
      title: 'ត្រួតពិនិត្យកិច្ចតែងការ៖ លីមីតនៃអនុគមន៍ (ថ្នាក់ទី១២)',
      category: 'ថ្នាក់ទី ១២',
      catClass: 'pill-cat-mint',
      date: 'សប្តាហ៍នេះ',
      priority: 'មធ្យម',
      priorityClass: 'pill-priority-medium',
      done: true
    },
    {
      id: 'task-3',
      title: 'រៀបចំលំហូរបង្រៀន 5E និងសន្លឹកកិច្ចការ PISA',
      category: 'ថ្នាក់ទី ១១',
      catClass: 'pill-cat-sky',
      date: 'សុក្រ',
      priority: 'មធ្យម',
      priorityClass: 'pill-priority-medium',
      done: false
    },
    {
      id: 'task-4',
      title: 'បញ្ចូលពិន្ទុប្រឡងប្រចាំខែ និងពិនិត្យវត្តមានសិស្ស',
      category: 'រដ្ឋបាលថ្នាក់',
      catClass: 'pill-cat-lavender',
      date: 'ចន្ទ',
      priority: 'ទូទៅ',
      priorityClass: 'pill-priority-low',
      done: false
    },
    {
      id: 'task-5',
      title: 'ប្រជុំក្រុមបច្ចេកទេសគណិតវិទ្យា NGS',
      category: 'ប្រជុំ',
      catClass: 'pill-cat-sky',
      date: 'ព្រហស្បតិ៍',
      priority: 'ទូទៅ',
      priorityClass: 'pill-priority-low',
      done: true
    },
    {
      id: 'task-6',
      title: 'កិច្ចតែងការ៖ ចំនួនកុំផ្លិចទម្រង់ពីជគណិត (ថ្នាក់ទី១២)',
      category: 'ថ្នាក់ទី ១២',
      catClass: 'pill-cat-amber',
      date: 'ពុធ',
      priority: 'សំខាន់',
      priorityClass: 'pill-priority-high',
      done: false
    }
  ];

  function getStoredTasklyTasks() {
    if (!window.appStore.data.tasklyTasks || window.appStore.data.tasklyTasks.length === 0) {
      window.appStore.data.tasklyTasks = defaultTasklyTasks;
      window.appStore.save();
    }
    return window.appStore.data.tasklyTasks;
  }

  // Render Taskly Task Rows in #tasklyTaskList
  window.renderTasklyTaskList = function(filter = currentTaskFilter) {
    currentTaskFilter = filter;
    const container = document.getElementById('tasklyTaskList');
    if (!container) return;

    let tasks = getStoredTasklyTasks();

    if (filter === 'todo') {
      tasks = tasks.filter(t => !t.done);
    } else if (filter === 'done') {
      tasks = tasks.filter(t => t.done);
    } else if (filter === 'inprogress') {
      tasks = tasks.filter(t => !t.done && (t.priority === 'High' || t.priority === 'Medium'));
    } else if (filter === 'g12') {
      tasks = tasks.filter(t => t.grade === 'g12' || (t.category && t.category.includes('១២')));
    } else if (filter === 'g11') {
      tasks = tasks.filter(t => t.grade === 'g11' || (t.category && t.category.includes('១១')));
    } else if (filter === 'g8') {
      tasks = tasks.filter(t => t.grade === 'g8' || (t.category && t.category.includes('៨')));
    }

    if (tasks.length === 0) {
      container.innerHTML = `
        <div class="py-8 text-center text-slate-400">
          <i class="fa-solid fa-list-check text-2xl mb-2 text-slate-300"></i>
          <p class="text-xs">មិនមានកិច្ចការក្នុងក្រុមនេះទេ</p>
        </div>
      `;
      return;
    }

    container.innerHTML = tasks.map(t => `
      <div class="py-3 px-2 flex items-center justify-between gap-3 hover:bg-[#F5F7FC] dark:hover:bg-slate-800/60 rounded-2xl transition group">
        <!-- Checkbox & Title -->
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <div class="taskly-checkbox ${t.done ? 'checked' : ''}" onclick="window.toggleTasklyTask('${t.id}')">
            ${t.done ? '<i class="fa-solid fa-check text-[10px]"></i>' : ''}
          </div>
          <span class="text-xs md:text-sm font-semibold truncate text-slate-800 dark:text-slate-100 ${t.done ? 'line-through text-slate-400 dark:text-slate-500' : ''}">
            ${t.title}
          </span>
        </div>

        <!-- Meta Pills & Menu -->
        <div class="flex items-center gap-3 shrink-0">
          <!-- Category Pill -->
          <span class="hidden sm:inline-block ${t.catClass || 'pill-cat-lavender'}">
            ${t.category}
          </span>

          <!-- Due Date -->
          <span class="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <i class="fa-regular fa-calendar text-[11px]"></i>
            <span>${t.date}</span>
          </span>

          <!-- Priority Pill -->
          <span class="${t.priorityClass || 'pill-priority-medium'}">
            ${t.priority}
          </span>

          <!-- Action Dots -->
          <button onclick="window.deleteTasklyTask('${t.id}')" title="លុបកិច្ចការ" class="text-slate-300 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition">
            <i class="fa-solid fa-trash-can text-xs"></i>
          </button>
        </div>
      </div>
    `).join('');

    updateTasklyMetrics();
  };

  // Toggle Task Completion
  window.toggleTasklyTask = function(taskId) {
    const tasks = getStoredTasklyTasks();
    const target = tasks.find(t => t.id === taskId);
    if (target) {
      target.done = !target.done;
      window.appStore.save();
      window.renderTasklyTaskList(currentTaskFilter);
      showNotification('កិច្ចការ', target.done ? `បានបញ្ចប់ «${target.title.slice(0, 20)}...»` : 'បានដាក់ជាមិនទាន់បញ្ចប់', 'info');
    }
  };

  // Delete Task
  window.deleteTasklyTask = function(taskId) {
    let tasks = getStoredTasklyTasks();
    window.appStore.data.tasklyTasks = tasks.filter(t => t.id !== taskId);
    window.appStore.save();
    window.renderTasklyTaskList(currentTaskFilter);
  };

  // Add New Task from inline input or button
  window.addNewTasklyTask = function(title) {
    if (!title || !title.trim()) return;
    const tasks = getStoredTasklyTasks();
    const newTask = {
      id: 'task-' + Date.now(),
      title: title.trim(),
      category: 'ថ្នាក់ទី ១២',
      catClass: 'pill-cat-amber',
      date: 'May ' + (new Date().getDate()),
      priority: 'High',
      priorityClass: 'pill-priority-high',
      done: false
    };
    tasks.unshift(newTask);
    window.appStore.save();
    window.renderTasklyTaskList(currentTaskFilter);
    showNotification('ជោគជ័យ', 'បានបង្កើតកិច្ចការថ្មីរួចរាល់!', 'success');
  };

  // Update Top 4 Metric Cards & Progress Widget
  function updateTasklyMetrics() {
    const totalPlans = (window.NGS_LESSON_PLANS_DATA && window.NGS_LESSON_PLANS_DATA.length) || 201;
    const completedPlans = 185;
    const inProgressPlans = 12;
    const overduePlans = 4;

    const elTotal = document.getElementById('tasklyTotalTasks');
    const elCompleted = document.getElementById('tasklyCompletedTasks');
    const elInProgress = document.getElementById('tasklyInProgressTasks');
    const elOverdue = document.getElementById('tasklyOverdueTasks');
    
    if (elTotal) elTotal.textContent = totalPlans;
    if (elCompleted) elCompleted.textContent = completedPlans;
    if (elInProgress) elInProgress.textContent = inProgressPlans;
    if (elOverdue) elOverdue.textContent = overduePlans;

    // Progress widget (85% completed)
    const percent = Math.round((completedPlans / totalPlans) * 100);
    const elPercentNum = document.getElementById('progressPercentNum');
    const elProgressBar = document.getElementById('progressBarFill');
    const elProgressText = document.getElementById('progressCompletedText');

    if (elPercentNum) elPercentNum.textContent = percent + '%';
    if (elProgressBar) elProgressBar.style.width = percent + '%';
    if (elProgressText) elProgressText.textContent = `${completedPlans} នៃ ${totalPlans} កិច្ចតែងការបានបញ្ចប់ (${percent}%)`;
  }

  // Render Interactive Mini Calendar Widget
  window.renderMiniCalendar = function() {
    const grid = document.getElementById('miniCalendarGrid');
    const monthDisplay = document.getElementById('calMonthDisplay');
    if (!grid) return;

    const year = calCurrentDate.getFullYear();
    const month = calCurrentDate.getMonth();

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    if (monthDisplay) {
      monthDisplay.textContent = `${monthNames[month]} ${year}`;
    }

    // First day of month (0=Sun, 1=Mon, ..., 6=Sat)
    const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7; // Align to Mon-Sun
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    let daysHtml = '';

    // Prev month days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      daysHtml += `<div class="cal-day cal-day-muted">${prevMonthDays - i}</div>`;
    }

    // Current month days
    const today = new Date();
    const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
    // Default highlight 16 to match the Pinterest visual if not today
    const highlightDay = isCurrentMonth ? today.getDate() : 16;

    for (let day = 1; day <= totalDays; day++) {
      const isActive = day === highlightDay;
      daysHtml += `<div class="cal-day ${isActive ? 'cal-day-active' : ''}" onclick="selectCalDay(${day})">${day}</div>`;
    }

    // Next month trailing days to complete grid (up to 35 or 42 cells)
    const totalRendered = firstDayIndex + totalDays;
    const remaining = totalRendered <= 35 ? (35 - totalRendered) : (42 - totalRendered);
    for (let nextDay = 1; nextDay <= remaining; nextDay++) {
      daysHtml += `<div class="cal-day cal-day-muted">${nextDay}</div>`;
    }

    grid.innerHTML = daysHtml;
  };

  window.selectCalDay = function(day) {
    document.querySelectorAll('.cal-day').forEach(el => el.classList.remove('cal-day-active'));
    event.target.classList.add('cal-day-active');
  };

  // Calendar Navigation
  const btnPrev = document.getElementById('btnCalPrev');
  const btnNext = document.getElementById('btnCalNext');
  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      calCurrentDate.setMonth(calCurrentDate.getMonth() - 1);
      window.renderMiniCalendar();
    });
  }
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      calCurrentDate.setMonth(calCurrentDate.getMonth() + 1);
      window.renderMiniCalendar();
    });
  }

  // Render Upcoming Tasks List
  window.renderUpcomingTasksList = function() {
    const container = document.getElementById('upcomingTasksList');
    if (!container) return;

    const upcoming = [
      {
        icon: 'fa-solid fa-shapes',
        iconBg: 'bg-[#FEECEE] text-[#EF4444]',
        title: 'កិច្ចតែងការថ្នាក់ទី ១១ (មេរៀនទី ៤-៦)',
        sub: 'អនុមានរួម & ស្វ៊ីត',
        priority: 'សំខាន់',
        pillClass: 'pill-priority-high',
        tab: 'lessonplans'
      },
      {
        icon: 'fa-solid fa-chalkboard-user',
        iconBg: 'bg-[#E6F4FE] text-[#0284C7]',
        title: 'ស្លាយបង្រៀន PPTX គណិតវិទ្យា',
        sub: '១២ មេរៀនត្រៀមបង្រៀន',
        priority: 'មធ្យម',
        pillClass: 'pill-priority-medium',
        tab: 'slides'
      },
      {
        icon: 'fa-solid fa-book-open-reader',
        iconBg: 'bg-[#E8F8F2] text-[#10B981]',
        title: 'ធនាគារសំណួរ 5,470 សំណួរ',
        sub: 'វិញ្ញាសាថ្នាក់ទី ៧-១២',
        priority: 'ទូទៅ',
        pillClass: 'pill-priority-low',
        tab: 'questionbank'
      }
    ];

    container.innerHTML = upcoming.map(item => `
      <div class="flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-[#F5F7FC] dark:hover:bg-slate-800 transition cursor-pointer" onclick="window.switchTab('${item.tab}')">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-2xl ${item.iconBg} flex items-center justify-center text-sm shrink-0 shadow-xs">
            <i class="${item.icon}"></i>
          </div>
          <div class="min-w-0">
            <h4 class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${item.title}</h4>
            <p class="text-xs text-slate-500 truncate">${item.sub}</p>
          </div>
        </div>
        <span class="${item.pillClass} shrink-0">${item.priority}</span>
      </div>
    `).join('');
  };

  // Wire up Taskly Filter Tabs (All, To Do, In Progress, Done)
  const taskTabButtons = document.querySelectorAll('.task-filter-tab');
  taskTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      taskTabButtons.forEach(b => {
        b.classList.remove('border-[#2E52AD]', 'text-[#2E52AD]');
        b.classList.add('border-transparent', 'text-slate-400');
      });
      btn.classList.add('border-[#2E52AD]', 'text-[#2E52AD]');
      btn.classList.remove('border-transparent', 'text-slate-400');
      const filter = btn.dataset.filter || 'all';
      window.renderTasklyTaskList(filter);
    });
  });

  // Wire up + New Task Buttons
  const btnNewTask = document.getElementById('btnTasklyNewTask');
  if (btnNewTask) {
    btnNewTask.addEventListener('click', () => {
      const taskInput = document.getElementById('quickTaskInput');
      if (taskInput) {
        taskInput.focus();
        taskInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // Hook Quick Task Input on Enter key & Add button
  const inputQuick = document.getElementById('quickTaskInput');
  const btnSubmit = document.getElementById('btnSubmitTask');
  if (inputQuick) {
    inputQuick.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        window.addNewTasklyTask(inputQuick.value);
        inputQuick.value = '';
      }
    });
  }
  if (btnSubmit && inputQuick) {
    btnSubmit.addEventListener('click', () => {
      window.addNewTasklyTask(inputQuick.value);
      inputQuick.value = '';
    });
  }

  // Initial render of Taskly pastel components
  if (typeof window.renderTasklyTaskList === 'function') {
    window.renderTasklyTaskList('all');
    window.renderMiniCalendar();
    window.renderUpcomingTasksList();
  }

}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBonorngApp);
} else {
  initBonorngApp();
}