/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-03
 * 后台公共脚本：鉴权拦截、导航渲染、通用 CRUD 表格、分页、搜索
 */
const YYT_ADMIN_API = 'http://localhost:3000/api/admin';

// ========== 鉴权拦截：页面加载时校验 token ==========
function yytAdminGuard() {
  const token = localStorage.getItem('yytToken');
  const user = JSON.parse(localStorage.getItem('yytUser') || 'null');
  if (!token || !user) {
    location.href = '../login.html?redirect=' + encodeURIComponent(location.pathname);
    return false;
  }
  if (user.role !== 'admin') {
    document.body.innerHTML = '<div style="padding:80px;text-align:center;color:#fff"><h1>403 无管理权限</h1><p>请使用管理员账号登录</p><a href="../index.html" style="color:#ff5c38">返回首页</a></div>';
    return false;
  }
  return true;
}

// ========== 后台导航 ==========
function yytAdminLayout(active) {
  const user = JSON.parse(localStorage.getItem('yytUser') || 'null');
  const navs = [
    { file: 'index.html', name: '仪表盘', icon: '&#xe609;' },
    { file: 'video.html', name: '视频管理', icon: '&#xe605;' },
    { file: 'category.html', name: '分类管理', icon: '&#xe611;' },
    { file: 'user.html', name: '用户管理', icon: '&#xe61f;' },
    { file: 'comment.html', name: '评论管理', icon: '&#xe781;' }
  ];
  return `
  <header class="yyt-header" style="left:0">
    <a href="../index.html" class="yyt-logo" style="width:auto"><span class="yyt-logo-mark">腾</span>腾讯视频</a>
    <div style="margin-left:30px;font-size:16px;color:#fff;font-weight:600">后台管理</div>
    <div class="yyt-header-right">
      <span style="color:#bbb;font-size:13px">管理员：${user ? user.nickname || user.username : ''}</span>
      <a href="../index.html" class="yyt-btn-ghost" style="padding:6px 16px">返回前台</a>
      <a href="#" id="yyt-admin-logout" class="yyt-btn-login" style="padding:6px 16px">退出登录</a>
    </div>
  </header>
  <aside class="yyt-sidebar" style="top:70px">
    ${navs.map(n => `<a href="${n.file}" class="yyt-side-item${active === n.file ? ' yyt-active' : ''}"><i class="yyt-icon">${n.icon}</i>${n.name}</a>`).join('')}
  </aside>`;
}

// ========== 后台 API 请求 ==========
async function yytAdminFetch(path, options = {}) {
  const token = localStorage.getItem('yytToken');
  const res = await fetch(YYT_ADMIN_API + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
      ...(options.headers || {})
    }
  });
  const r = await res.json();
  if (r.code === 401) { location.href = '../login.html'; }
  return r;
}

// ========== 通用 CRUD 表格渲染 ==========
function yytRenderTable(containerId, columns, rows, actions) {
  const box = document.getElementById(containerId);
  if (!rows.length) { box.innerHTML = '<div class="yyt-empty">暂无数据</div>'; return; }
  box.innerHTML = `
    <div style="overflow-x:auto">
    <table class="yyt-table">
      <thead><tr>${columns.map(c => `<th>${c.title}</th>`).join('')}<th>操作</th></tr></thead>
      <tbody>${rows.map(row => `<tr>
        ${columns.map(c => `<td>${c.render ? c.render(row) : (row[c.key] ?? '-')}</td>`).join('')}
        <td><button class="yyt-mini-btn yyt-edit" data-id="${row[columns[0].key]}">编辑</button>
            <button class="yyt-mini-btn yyt-del" data-id="${row[columns[0].key]}">删除</button></td>
      </tr>`).join('')}</tbody>
    </table></div>`;
  box.querySelectorAll('.yyt-edit').forEach(b => b.onclick = () => actions.edit(b.dataset.id));
  box.querySelectorAll('.yyt-del').forEach(b => b.onclick = () => {
    if (confirm('确定删除这条记录吗？')) actions.del(b.dataset.id);
  });
}

// ========== 分页控件 ==========
function yytRenderPagination(containerId, page, total, size, onChange) {
  const box = document.getElementById(containerId);
  const pages = Math.max(1, Math.ceil(total / size));
  let html = `<button class="yyt-page-btn" ${page <= 1 ? 'disabled' : ''} data-p="${page - 1}">上一页</button>`;
  for (let i = 1; i <= pages; i++) html += `<button class="yyt-page-btn${i === page ? ' yyt-active' : ''}" data-p="${i}">${i}</button>`;
  html += `<button class="yyt-page-btn" ${page >= pages ? 'disabled' : ''} data-p="${page + 1}">下一页</button>`;
  html += `<span style="color:#888;font-size:13px;margin-left:10px">共 ${total} 条 / ${pages} 页</span>`;
  box.innerHTML = html;
  box.querySelectorAll('.yyt-page-btn').forEach(b => b.onclick = () => {
    const p = parseInt(b.dataset.p);
    if (p >= 1 && p <= pages) onChange(p);
  });
}

// ========== 弹窗表单 ==========
function yytOpenForm(title, fields, onSubmit) {
  let overlay = document.getElementById('yyt-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'yyt-modal-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:200;display:grid;place-items:center';
    document.body.appendChild(overlay);
  }
  overlay.innerHTML = `<div style="background:#1c1c20;padding:30px;border-radius:12px;width:520px;max-height:85vh;overflow-y:auto;border:1px solid rgba(255,255,255,.1)">
    <h3 style="color:#fff;margin-bottom:20px">${title}</h3>
    ${fields.map(f => `<div class="yyt-form-group"><label>${f.label}</label>
      ${f.type === 'select'
        ? `<select id="yyt-field-${f.key}" style="width:100%;height:40px;border-radius:6px;background:#252529;color:#fff;border:1px solid rgba(255,255,255,.12);padding:0 10px">
             ${f.options.map(o => `<option value="${o.value}" ${o.value == f.value ? 'selected' : ''}>${o.label}</option>`).join('')}
           </select>`
        : `<input id="yyt-field-${f.key}" type="${f.type || 'text'}" value="${f.value || ''}" placeholder="${f.placeholder || ''}">`}
    </div>`).join('')}
    <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:20px">
      <button class="yyt-btn-ghost" id="yyt-modal-cancel">取消</button>
      <button class="yyt-btn-primary" id="yyt-modal-save">保存</button>
    </div>
  </div>`;
  document.getElementById('yyt-modal-cancel').onclick = () => overlay.remove();
  document.getElementById('yyt-modal-save').onclick = async () => {
    const data = {};
    fields.forEach(f => { data[f.key] = document.getElementById('yyt-field-' + f.key).value; });
    if (await onSubmit(data)) overlay.remove();
  };
}

// ========== 初始化后台页面 ==========
function yytAdminInit(active) {
  if (!yytAdminGuard()) return false;
  document.getElementById('yyt-admin-layout').innerHTML = yytAdminLayout(active);
  document.getElementById('yyt-admin-logout').onclick = (e) => {
    e.preventDefault();
    localStorage.removeItem('yytToken'); localStorage.removeItem('yytUser');
    location.href = '../login.html';
  };
  return true;
}
