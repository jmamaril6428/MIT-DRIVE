// Students CRUD SPA — MITS02a Activity 4
// Julius Cesar O. Mamaril · MIT-25-1-SAS-0137
'use strict';

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

const state = {
  students: [],
  loading: false,
  search: '',
  editingId: null,
  pendingDeleteId: null,
};

function apiBase(){ return $('#apiBase').value.trim().replace(/\/+$/,''); }

// ---------- API layer ----------
async function api(path='', opts={}){
  const url = apiBase() + path;
  const ctrl = new AbortController();
  const t = setTimeout(()=>ctrl.abort(), 10000);
  try{
    const res = await fetch(url, { signal: ctrl.signal, headers:{'Content-Type':'application/json'}, ...opts });
    const text = await res.text();
    const body = text ? (()=>{ try{return JSON.parse(text);}catch{return text;} })() : null;
    if(!res.ok){
      const msg = (body && (body.message || body.error)) || `HTTP ${res.status}`;
      const err = new Error(msg); err.status = res.status; err.body = body; throw err;
    }
    return body;
  } finally { clearTimeout(t); }
}
const listStudents   = ()      => api('');
const getStudent     = (id)    => api('/'+id);
const createStudent  = (data)  => api('',    { method:'POST',   body: JSON.stringify(data) });
const updateStudent  = (id,d)  => api('/'+id,{ method:'PUT',    body: JSON.stringify(d) });
const deleteStudent  = (id)    => api('/'+id,{ method:'DELETE' });

// ---------- alerts ----------
function alert(kind, msg){
  const host = $('#alertHost');
  const el = document.createElement('div');
  el.className = 'alert ' + kind;
  el.innerHTML = `<span>${msg}</span><button aria-label="dismiss">✕</button>`;
  el.querySelector('button').onclick = () => el.remove();
  host.prepend(el);
  setTimeout(()=>el.remove(), 4500);
}

// ---------- rendering ----------
function initials(s){ return ((s.first_name?.[0]||'')+(s.last_name?.[0]||'')).toUpperCase() || '?'; }
function esc(s){ return String(s??'').replace(/[&<>\"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;','\'':'&#39;' }[c])); }

function render(){
  const host = $('#listHost');
  const q = state.search.toLowerCase();
  const items = state.students.filter(s =>
    !q || (s.first_name||'').toLowerCase().includes(q) || (s.last_name||'').toLowerCase().includes(q)
  );
  $('#count').textContent = `${items.length} of ${state.students.length} student${state.students.length===1?'':'s'}`;
  if(state.loading){
    host.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
    return;
  }
  if(!items.length){
    host.innerHTML = `<div class="empty"><p>No students yet.</p><button class="btn btn-primary" id="emptyAdd">+ Add the first student</button></div>`;
    $('#emptyAdd')?.addEventListener('click', ()=>openForm());
    return;
  }
  host.innerHTML = items.map(s => `
    <div class="card" data-id="${s.id}">
      <div class="row">
        <div class="avatar">${esc(initials(s))}</div>
        <div>
          <div class="name">${esc(s.first_name)} ${esc(s.last_name)}</div>
          <div class="meta">ID #${s.id} · Age ${esc(s.age)}</div>
        </div>
      </div>
      <div class="card-actions">
        <button class="btn btn-ghost" data-act="view">View</button>
        <button class="btn btn-ghost" data-act="edit">Edit</button>
        <button class="btn btn-danger" data-act="del">Delete</button>
      </div>
    </div>`).join('');
  $$('.card').forEach(c => {
    const id = +c.dataset.id;
    c.querySelector('[data-act=view]').onclick = () => openDetail(id);
    c.querySelector('[data-act=edit]').onclick = () => openForm(id);
    c.querySelector('[data-act=del]').onclick  = () => openConfirm(id);
  });
}

// ---------- list / refresh ----------
async function refresh(){
  state.loading = true; render();
  try{
    const data = await listStudents();
    state.students = Array.isArray(data) ? data : (data?.data?.students || []);
  }catch(e){
    alert('err', 'Failed to load students: ' + e.message);
    state.students = [];
  }finally{
    state.loading = false; render();
  }
}

// ---------- detail ----------
async function openDetail(id){
  const body = $('#detailBody');
  body.innerHTML = '<p class="muted">Loading…</p>';
  openModal('#detailModal');
  try{
    const s = await getStudent(id);
    body.innerHTML = `
      <div class="row" style="gap:14px;margin-bottom:12px">
        <div class="avatar" style="width:56px;height:56px;font-size:20px">${esc(initials(s))}</div>
        <div><div class="name" style="font-size:18px">${esc(s.first_name)} ${esc(s.last_name)}</div><div class="meta">Student ID #${s.id}</div></div>
      </div>
      <dl><dt>First name</dt><dd>${esc(s.first_name)}</dd>
          <dt>Last name</dt><dd>${esc(s.last_name)}</dd>
          <dt>Age</dt><dd>${esc(s.age)}</dd></dl>`;
  }catch(e){
    if(e.status===404) body.innerHTML = '<p class="err">Student not found (404).</p>';
    else body.innerHTML = '<p class="err">'+esc(e.message)+'</p>';
  }
}

// ---------- form (add/edit) ----------
function openForm(id=null){
  state.editingId = id;
  $('#formTitle').textContent = id ? 'Edit Student' : 'Add Student';
  $('#fId').value=''; $('#fFirst').value=''; $('#fLast').value=''; $('#fAge').value='';
  $$('.err').forEach(e=>e.textContent='');
  if(id){
    const s = state.students.find(x=>x.id===id);
    if(s){ $('#fId').value=s.id; $('#fFirst').value=s.first_name||''; $('#fLast').value=s.last_name||''; $('#fAge').value=s.age||''; }
  }
  openModal('#formModal');
  setTimeout(()=>$('#fFirst').focus(), 50);
}

function validate(){
  let ok = true;
  const f = $('#fFirst').value.trim();
  const l = $('#fLast').value.trim();
  const a = $('#fAge').value.trim();
  const set = (k,m)=>{ $(`[data-err=\"${k}\"]`).textContent = m; if(m) ok=false; };
  set('first', f ? '' : 'First name is required');
  set('last',  l ? '' : 'Last name is required');
  const n = Number(a);
  if(!a) set('age','Age is required'); else if(!Number.isFinite(n)||n<1||n>120) set('age','Age must be between 1 and 120'); else set('age','');
  return ok ? { first_name:f, last_name:l, age:n } : null;
}

$('#studentForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const payload = validate();
  if(!payload) return;
  const btn = $('#saveBtn');
  const orig = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>Saving…';
  try{
    if(state.editingId){
      await updateStudent(state.editingId, payload);
      alert('ok','Student updated.');
    }else{
      await createStudent(payload);
      alert('ok','Student created.');
    }
    closeModals();
    await refresh();
  }catch(e){
    alert('err', 'Save failed: ' + e.message);
  }finally{
    btn.disabled = false; btn.innerHTML = orig;
  }
});

// ---------- delete confirm ----------
function openConfirm(id){
  state.pendingDeleteId = id;
  const s = state.students.find(x=>x.id===id);
  $('#confirmText').textContent = s ? `This will permanently remove ${s.first_name} ${s.last_name} (ID #${s.id}).` : 'This action cannot be undone.';
  openModal('#confirmModal');
}
$('#confirmDelBtn').addEventListener('click', async () => {
  const id = state.pendingDeleteId; if(!id) return;
  const btn = $('#confirmDelBtn'); const orig = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>Deleting…';
  // optimistic update
  const backup = state.students.slice();
  state.students = state.students.filter(x=>x.id!==id); render();
  try{
    await deleteStudent(id);
    alert('ok','Student deleted.');
    closeModals();
  }catch(e){
    state.students = backup; render();
    alert('err','Delete failed: '+e.message);
  }finally{
    btn.disabled = false; btn.innerHTML = orig;
  }
});

// ---------- modals ----------
function openModal(sel){ $(sel).hidden = false; }
function closeModals(){ $$('.modal').forEach(m=>m.hidden=true); }
$$('.modal').forEach(m=>{
  m.addEventListener('click', e => { if(e.target===m) closeModals(); });
  m.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click', closeModals));
});
document.addEventListener('keydown', e => { if(e.key==='Escape') closeModals(); });

// ---------- top controls ----------
$('#refreshBtn').addEventListener('click', refresh);
$('#addBtn').addEventListener('click', ()=>openForm());
$('#searchInput').addEventListener('input', e => { state.search = e.target.value; render(); });
$('#apiBase').addEventListener('change', refresh);

// boot
refresh();
