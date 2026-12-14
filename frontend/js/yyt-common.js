/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-03
 * 公共脚本：API 封装、鉴权、轮播图、tab 选项卡、滚动监听、本地存储、Canvas 粒子动画
 */
const YYT_API_BASE = 'http://localhost:3000/api';

// ========== API 请求封装 ==========连接方式：HTTP + RESTful API + JSON
async function yytFetch(path, options = {}) {
  const token = localStorage.getItem('yytToken');
  const res = await fetch(YYT_API_BASE + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),// 登录态随请求带上
      ...(options.headers || {})
    }
  });
  const result = await res.json();
  if (result.code === 401) { /* 统一拦截跳登录 */
    localStorage.removeItem('yytToken');
    if (!location.pathname.endsWith('login.html')) {
      location.href = 'login.html?redirect=' + encodeURIComponent(location.pathname + location.search);
    }
  }
  return result;
}

// ========== 登录态 ==========
function yytGetUser() {
  try { return JSON.parse(localStorage.getItem('yytUser') || 'null'); } catch { return null; }
}
function yytIsLogin() { return !!localStorage.getItem('yytToken') && !!yytGetUser(); }
function yytRenderAuth() {
  const box = document.getElementById('yyt-auth-area');
  if (!box) return;
  const user = yytGetUser();
  box.innerHTML = user
    ? `<a href="profile.html" class="yyt-user-chip"><span class="yyt-avatar">${(user.nickname || user.username)[0]}</span>${user.nickname || user.username}</a>
       <a href="#" class="yyt-header-link" id="yyt-logout">退出</a>`
    : `<a href="login.html" class="yyt-btn-login">登录</a>`;
  const logout = document.getElementById('yyt-logout');
  if (logout) logout.onclick = (e) => {
    e.preventDefault();
    localStorage.removeItem('yytToken'); localStorage.removeItem('yytUser');
    yytRenderAuth(); location.reload();
  };
}

// ========== 效果1：轮播图（自动播放 + 点击指示点/缩略图） ==========
function yytInitBanner(slides, thumbsId) {
  const wrap = document.getElementById('yyt-banner');
  if (!wrap || !slides.length) return;
  const slideEls = slides.map((s, i) => {
    const el = document.createElement('div');
    el.className = 'yyt-banner-slide' + (i === 0 ? ' yyt-active' : '');
    // 横版轮播图：主视觉图铺满 banner，左侧渐变遮罩承载文案
    const playHref = s.video_id ? 'play.html?id=' + s.video_id : 'search.html?kw=' + encodeURIComponent(s.title);
    el.innerHTML = `
      <div class="yyt-banner-bg" style="background-image:url('${s.cover}')"></div>
      <div class="yyt-banner-copy">
        <span class="yyt-banner-tag">${s.category_name || '精选推荐'}</span>
        <h1>${s.title}</h1><p>${s.description || '精彩内容，立即观看'}</p>
        <a href="${playHref}" class="yyt-btn-play">${s.video_id ? '▶ 立即播放' : '▶ 查看相关'}</a>
      </div>`;
    // 轮播封面整图可点击跳转播放（点击封面/标题，但不拦截按钮与左右箭头）
    el.addEventListener('click', (e) => {
      if (e.target.closest('.yyt-btn-play') || e.target.closest('.yyt-banner-arrow')) return;
      location.href = playHref;
    });
    wrap.appendChild(el);
    return el;
  });
  const dots = document.createElement('div');
  dots.className = 'yyt-banner-dots';
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 'yyt-dot' + (i === 0 ? ' yyt-active' : '');
    b.onclick = () => yytGo(i);
    dots.appendChild(b);
  });
  wrap.appendChild(dots);

  // 左右切换按钮
  const prev = document.createElement('button');
  prev.className = 'yyt-banner-arrow yyt-prev'; prev.innerHTML = '&#8249;';
  const next = document.createElement('button');
  next.className = 'yyt-banner-arrow yyt-next'; next.innerHTML = '&#8250;';
  wrap.appendChild(prev); wrap.appendChild(next);

  let current = 0, timer = null;
  function yytGo(index) {
    current = (index + slides.length) % slides.length;
    slideEls.forEach((el, i) => el.classList.toggle('yyt-active', i === current));
    [...dots.children].forEach((el, i) => el.classList.toggle('yyt-active', i === current));
    const thumbs = document.querySelectorAll('#' + thumbsId + ' .yyt-banner-thumb');
    thumbs.forEach((el, i) => el.classList.toggle('yyt-active', i === current));
  }
  function yytPlay() { yytStop(); timer = setInterval(() => yytGo(current + 1), 3000); }
  function yytStop() { clearInterval(timer); timer = null; }
  wrap.addEventListener('mouseenter', yytStop);
  wrap.addEventListener('mouseleave', yytPlay);
  prev.onclick = () => { yytGo(current - 1); yytPlay(); };
  next.onclick = () => { yytGo(current + 1); yytPlay(); };
  const thumbs = document.querySelectorAll('#' + thumbsId + ' .yyt-banner-thumb');
  thumbs.forEach((el, i) => el.onclick = () => { yytGo(i); yytStop(); yytPlay(); });
  yytPlay();
}

// ========== 效果2：tab 选项卡（分类切换） ==========
function yytInitTabs(containerId, onSelect) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.addEventListener('click', (e) => {
    const tab = e.target.closest('.yyt-tab');
    if (!tab) return;
    box.querySelectorAll('.yyt-tab').forEach(t => t.classList.remove('yyt-active'));
    tab.classList.add('yyt-active');
    onSelect(tab.dataset.value || '', tab);
  });
}

// ========== 效果3：滚动监听（导航吸顶阴影 + 返回顶部） ==========
function yytInitScroll() {
  const header = document.querySelector('.yyt-header');
  const backTop = document.getElementById('yyt-back-top');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (header) header.style.boxShadow = y > 20 ? '0 4px 20px rgba(0,0,0,.5)' : 'none';
    if (backTop) backTop.style.opacity = y > 300 ? '1' : '0';
  }, { passive: true });
  if (backTop) backTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== 效果4：本地存储（搜索历史） ==========
function yytSaveHistory(kw) {
  if (!kw || !kw.trim()) return;
  let history = JSON.parse(localStorage.getItem('yytSearchHistory') || '[]');
  history = [kw.trim(), ...history.filter(h => h !== kw.trim())].slice(0, 8);
  localStorage.setItem('yytSearchHistory', JSON.stringify(history));
}
function yytGetHistory() {
  return JSON.parse(localStorage.getItem('yytSearchHistory') || '[]');
}

// ========== 效果4扩展：观看历史（本地存储） ==========
function yytSaveWatch(video) {
  if (!video || !video.video_id) return;
  let list = JSON.parse(localStorage.getItem('yytWatchHistory') || '[]');
  // 同一视频只留最新一条，置顶，最多保留20条
  list = [{
    id: video.video_id,
    title: video.title,
    cover: video.cover || '',
    category: video.category_name || '',
    time: Date.now()
  }, ...list.filter(x => String(x.id) !== String(video.video_id))].slice(0, 20);
  localStorage.setItem('yytWatchHistory', JSON.stringify(list));
}
function yytGetWatchHistory() {
  return JSON.parse(localStorage.getItem('yytWatchHistory') || '[]');
}
function yytClearWatchHistory() {
  localStorage.removeItem('yytWatchHistory');
}

// ========== 效果5：搜索过滤（列表页关键词实时过滤） ==========
function yytInitFilter(inputId, itemSelector) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.addEventListener('input', () => {
    const kw = input.value.trim().toLowerCase();
    document.querySelectorAll(itemSelector).forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(kw) ? '' : 'none';
    });
  });
}

// ========== 效果6：表单校验（登录/注册） ==========
function yytValidateField(input, rule, errorId) {
  const err = document.getElementById(errorId);
  const value = input.value.trim();
  let msg = '';
  if (!value) msg = '此项不能为空';
  else if (rule && !rule.test(value)) msg = rule.message || '格式不正确';
  input.classList.toggle('yyt-invalid', !!msg);
  if (err) err.textContent = msg;
  return !msg;
}

// ========== 动画：Canvas 粒子背景 ==========
function yytInitCanvas() {
  const canvas = document.getElementById('yyt-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  function yytResize() {
    w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight;
  }
  yytResize(); window.addEventListener('resize', yytResize);
  for (let i = 0; i < 60; i++) {
    particles.push({ x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: Math.random() * 1.5 + .5 });
  }
  function yytDraw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ff5c38';
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    });
    requestAnimationFrame(yytDraw);
  }
  yytDraw();
}

// ========== 卡片渲染 ==========
function yytCardHtml(v) {
  const badge = v.hot ? '<span class="yyt-card-badge">热播</span>' :
    (v.year >= 2026 ? '<span class="yyt-card-badge">上新</span>' : '');
  return `<a class="yyt-card yyt-fade-in" href="detail.html?id=${v.video_id}">
    <div class="yyt-card-cover">
      <img src="${v.cover || 'images/1.jpg'}" alt="${v.title}" loading="lazy">
      ${badge}<span class="yyt-card-duration">${v.duration || ''}</span>
    </div>
    <div class="yyt-card-title">${v.title}</div>
    <div class="yyt-card-sub">${v.category_name || ''} · ${(v.views || 0).toLocaleString()}次播放</div>
  </a>`;
}

// ========== 顶部图标工具条（会员/游戏/快捷访问/历史/创作/应用）==========
function yytInitHeaderTools() {
  const header = document.querySelector('.yyt-header');
  if (!header || document.getElementById('yyt-header-tools')) return;
  const box = document.createElement('div');
  box.id = 'yyt-header-tools';
  box.className = 'yyt-header-tools';
  box.innerHTML = `
    <a href="vip.html" class="yyt-header-tool yyt-tool-vip"><i class="yyt-icon-extra yyt-ico-huiyuan"></i>会员</a>
    <a href="explore.html?tab=game" class="yyt-header-tool"><i class="yyt-icon-extra yyt-ico-youxi"></i>游戏</a>
    <a href="explore.html?tab=shortcut" class="yyt-header-tool"><i class="yyt-icon-extra yyt-ico-kuaijie"></i>快捷访问</a>
    <a href="explore.html?tab=history" class="yyt-header-tool"><i class="yyt-icon-extra yyt-ico-lishi"></i>历史</a>
    <a href="explore.html?tab=creator" class="yyt-header-tool"><i class="yyt-icon-extra yyt-ico-chuangzuo"></i>创作</a>
    <a href="explore.html?tab=app" class="yyt-header-tool"><i class="yyt-icon-extra yyt-ico-yingyong"></i>应用</a>`;
  const right = header.querySelector('.yyt-header-right');
  if (right) header.insertBefore(box, right);
  else header.appendChild(box);
}

// ========== 页面初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
  yytRenderAuth();
  yytInitHeaderTools();
  yytInitScroll();
  yytInitCanvas();
});
