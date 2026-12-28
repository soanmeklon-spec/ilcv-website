// ============================================================================
// India Large Career Vacancy (ILCV) - Shared Layout, Themes & Helper Functions
// Used across: index.html, news.html, forex.html, indian-trading.html, etc.
// ============================================================================

const API_BASE = 'https://ilcv-backend.onrender.com';
const STORAGE_KEY_THEME = 'ilcv_theme_mode_v1';
const STORAGE_KEY_SOCIAL = 'ilcv_social_v3';

function showToast(msg) {
  let box = document.getElementById('toastBox');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toastBox';
    box.className = 'fixed bottom-5 right-5 z-[100] hidden bg-slate-900 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-xl border border-slate-700 max-w-xs';
    document.body.appendChild(box);
  }
  box.textContent = msg;
  box.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => box.classList.add('hidden'), 2800);
}

// ---- 4 Theme Modes (Default: Paper View / Kindle Paperwhite) ----
function setThemeMode(mode) {
  const validModes = ['light', 'dark', 'coral', 'paper'];
  const chosen = validModes.includes(mode) ? mode : 'paper';
  document.body.classList.remove('theme-dark', 'theme-coral', 'theme-paper');
  if (chosen !== 'light') document.body.classList.add('theme-' + chosen);
  localStorage.setItem(STORAGE_KEY_THEME, chosen);
  validModes.forEach(m => {
    const btn = document.getElementById('themeBtn-' + m);
    if (btn) btn.classList.toggle('theme-btn-active', m === chosen);
  });
}

function applySavedTheme() {
  const saved = localStorage.getItem(STORAGE_KEY_THEME) || 'paper';
  setThemeMode(saved);
}

// ---- Slide-out Multi-Page Side Menu ----
function openSideMenu() {
  document.getElementById('sideMenuOverlay')?.classList.remove('hidden');
  document.getElementById('sideMenuDrawer')?.classList.remove('-translate-x-full');
}

function closeSideMenu() {
  document.getElementById('sideMenuOverlay')?.classList.add('hidden');
  document.getElementById('sideMenuDrawer')?.classList.add('-translate-x-full');
}

function toggleTradingSubmenu() {
  const sub = document.getElementById('tradingSubmenu');
  const arrow = document.getElementById('tradingMenuArrow');
  if (!sub) return;
  sub.classList.toggle('hidden');
  if (arrow) arrow.style.transform = sub.classList.contains('hidden') ? '' : 'rotate(180deg)';
}

function injectSharedThemeStyles() {
  if (document.getElementById('ilcvSharedStyles')) return;
  const style = document.createElement('style');
  style.id = 'ilcvSharedStyles';
  style.textContent = `
    body, header, #sideMenuDrawer, .bg-white, .news-card, .job-card, input, select, textarea {
      transition: background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
    }
    @keyframes pulseDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(1.25); } }
    .pulse-dot { animation: pulseDot 1.6s ease-in-out infinite; }
    body.theme-dark { background-color: #0f172a; color: #f1f5f9; }
    body.theme-dark header { background-color: rgba(15, 23, 42, 0.95) !important; border-color: #1e293b !important; }
    body.theme-dark #sideMenuDrawer, body.theme-dark .bg-white, body.theme-dark .news-card, body.theme-dark .job-card {
      background-color: #1e293b !important; color: #f1f5f9 !important; border-color: #334155 !important;
    }
    body.theme-dark .text-slate-900, body.theme-dark .text-slate-800 { color: #f8fafc !important; }
    body.theme-dark .text-slate-700, body.theme-dark .text-slate-600 { color: #cbd5e1 !important; }
    body.theme-dark .bg-slate-50, body.theme-dark .bg-slate-100 { background-color: #0f172a !important; border-color: #334155 !important; }

    body.theme-coral { background-color: #14171d; color: #f3f4f6; }
    body.theme-coral header { background-color: rgba(20, 23, 29, 0.95) !important; border-color: #272b34 !important; }
    body.theme-coral #sideMenuDrawer, body.theme-coral .bg-white, body.theme-coral .news-card, body.theme-coral .job-card {
      background-color: #1d2129 !important; color: #f3f4f6 !important; border-color: #2f3542 !important;
    }
    body.theme-coral .text-slate-900, body.theme-coral .text-slate-800 { color: #f9fafb !important; }
    body.theme-coral .text-slate-700, body.theme-coral .text-slate-600 { color: #d1d5db !important; }

    body.theme-paper {
      font-family: Georgia, "Times New Roman", serif !important;
      background-color: #f4efe4 !important;
      color: #2b2722 !important;
      letter-spacing: 0.012em;
    }
    body.theme-paper header { background-color: rgba(239, 232, 217, 0.96) !important; border-color: #d6cbb5 !important; }
    body.theme-paper #sideMenuDrawer, body.theme-paper .bg-white, body.theme-paper .news-card, body.theme-paper .job-card {
      background-color: #faf6ed !important; color: #2b2722 !important; border-color: #d9cfb8 !important; box-shadow: none !important;
    }
    body.theme-paper .text-slate-900, body.theme-paper .text-slate-800 { color: #1f1b16 !important; }
    body.theme-paper .text-slate-700, body.theme-paper .text-slate-600 { color: #4a4237 !important; }
    body.theme-paper .bg-slate-50, body.theme-paper .bg-slate-100 { background-color: #efe8d8 !important; border-color: #d6cbb5 !important; }
    .theme-btn-active { border-color: #2563eb !important; background-color: rgba(37, 99, 235, 0.12) !important; font-weight: 700 !important; }
  `;
  document.head.appendChild(style);
}

function renderSharedLayout(activePage = 'home') {
  injectSharedThemeStyles();
  const headerSlot = document.getElementById('sharedHeader');
  if (headerSlot) {
    headerSlot.innerHTML = `
      <div id="sideMenuOverlay" onclick="closeSideMenu()" class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 hidden"></div>
      <aside id="sideMenuDrawer" class="fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-white z-50 shadow-2xl transform -translate-x-full transition-transform duration-300 flex flex-col">
        <div class="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-lg bg-[#0b192c] border border-amber-400/60 flex items-center justify-center shrink-0">
              <span class="text-amber-400 font-extrabold text-xs">ILCV</span>
            </div>
            <div>
              <div class="text-sm font-bold leading-tight">ILCV Menu</div>
              <div class="text-[11px] text-amber-300/90">All-India Job Portal</div>
            </div>
          </div>
          <button onclick="closeSideMenu()" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300">✕</button>
        </div>
        <nav class="p-3 space-y-1.5 flex-1 overflow-y-auto text-sm">
          <div class="px-2 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">Main Pages</div>
          <a href="index.html" class="w-full px-3.5 py-2.5 rounded-xl flex items-center gap-3 font-semibold ${activePage === 'home' ? 'bg-blue-50 text-blue-700' : 'hover:bg-blue-50 text-slate-800'}"><span>💼</span> Jobs (All-India Feed)</a>
          <a href="news.html" class="w-full px-3.5 py-2.5 rounded-xl flex items-center gap-3 font-semibold ${activePage === 'news' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-indigo-50 text-slate-800'}"><span>📰</span> Job News & ePapers</a>
          <div>
            <button onclick="toggleTradingSubmenu()" class="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-emerald-50 text-slate-800 font-semibold flex items-center justify-between">
              <span class="flex items-center gap-3"><span>📈</span> Trading News & Charts</span>
              <span id="tradingMenuArrow" class="text-xs text-slate-400 transition-transform">▾</span>
            </button>
            <div id="tradingSubmenu" class="${activePage === 'forex' || activePage === 'indian' ? '' : 'hidden'} pl-7 pr-2 py-1 space-y-1">
              <a href="forex.html" class="block px-3 py-2 rounded-lg text-xs font-semibold ${activePage === 'forex' ? 'bg-emerald-100 text-emerald-800' : 'hover:bg-emerald-50 text-slate-700'}">💱 Forex Trading News</a>
              <a href="indian-trading.html" class="block px-3 py-2 rounded-lg text-xs font-semibold ${activePage === 'indian' ? 'bg-blue-100 text-blue-800' : 'hover:bg-blue-50 text-slate-700'}">🇮🇳 Indian Trading News</a>
            </div>
          </div>
          <div class="border-t border-slate-100 my-2"></div>
          <div class="px-2 py-2">
            <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">Display Mode</div>
            <div class="grid grid-cols-2 gap-1.5 text-xs">
              <button id="themeBtn-light" onclick="setThemeMode('light')" class="px-2.5 py-2 rounded-xl border border-slate-200 flex items-center gap-1.5"><span>☀️</span> Light</button>
              <button id="themeBtn-dark" onclick="setThemeMode('dark')" class="px-2.5 py-2 rounded-xl border border-slate-200 flex items-center gap-1.5"><span>🌙</span> Dark</button>
              <button id="themeBtn-coral" onclick="setThemeMode('coral')" class="px-2.5 py-2 rounded-xl border border-slate-200 flex items-center gap-1.5"><span>〰️</span> Contrast</button>
              <button id="themeBtn-paper" onclick="setThemeMode('paper')" class="px-2.5 py-2 rounded-xl border border-slate-200 flex items-center gap-1.5"><span>📖</span> Paper View</button>
            </div>
          </div>
        </nav>
      </aside>
      <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <button onclick="openSideMenu()" aria-label="Open menu" class="p-2 rounded-xl hover:bg-slate-100 text-slate-700 shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <a href="index.html" class="flex items-center gap-2.5 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-[#07162c] border border-amber-400/70 flex items-center justify-center shrink-0">
                <span class="text-amber-400 font-extrabold text-xs">ILCV</span>
              </div>
              <div class="truncate">
                <div class="font-extrabold text-slate-900 text-sm sm:text-base leading-tight truncate">India Large Career Vacancy</div>
                <div class="text-[10px] sm:text-[11px] font-semibold tracking-wider text-blue-700 uppercase">All-India Verified Jobs</div>
              </div>
            </a>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <a href="index.html" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold">💼 Jobs</a>
            <a href="news.html" class="hidden sm:inline-flex px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold">📰 News</a>
            <a href="indian-trading.html" class="hidden sm:inline-flex px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold">📈 Markets</a>
          </div>
        </div>
      </header>
    `;
  }

  const footerSlot = document.getElementById('sharedFooter');
  if (footerSlot) {
    footerSlot.innerHTML = `
      <footer class="bg-slate-900 text-slate-300 mt-auto border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div class="text-center sm:text-left">
            <div class="font-extrabold text-white text-sm">India Large Career Vacancy (ILCV)</div>
            <div class="text-slate-400 mt-0.5">© 2026 India Large Career Vacancy • All-India Verified Jobs</div>
          </div>
          <div class="flex flex-wrap gap-3 font-semibold">
            <a href="index.html" class="hover:text-amber-300">Jobs</a>
            <a href="news.html" class="hover:text-amber-300">Job News</a>
            <a href="forex.html" class="hover:text-amber-300">Forex</a>
            <a href="indian-trading.html" class="hover:text-amber-300">Indian Market</a>
          </div>
        </div>
      </footer>
    `;
  }
  applySavedTheme();
}