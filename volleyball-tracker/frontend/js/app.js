const API = 'http://localhost:8080/api';
let currentMonth = new Date().getMonth() + 1;
let currentYear  = new Date().getFullYear();
let players = [];

// ── Utility ────────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const monthName = m => new Date(2000, m - 1).toLocaleString('default', { month: 'long' });

async function api(path, method = 'GET', body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(API + path, opts);
  if (!res.ok) throw new Error(await res.text());
  return res.status === 204 ? null : res.json();
}

// ── Toast ───────────────────────────────────────────────────────────────────
function toast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2800);
}

// ── Players ─────────────────────────────────────────────────────────────────
async function loadPlayers() {
  players = await api('/players');
  renderPlayerList();
  await loadAttendance();
}

function renderPlayerList() {
  const list = $('player-list');
  if (!players.length) { list.innerHTML = '<p class="empty">No players yet. Add one!</p>'; return; }
  list.innerHTML = players.map(p => `
    <div class="player-card" id="pc-${p.id}">
      <div class="player-avatar">${p.name.charAt(0).toUpperCase()}</div>
      <div class="player-info">
        <span class="player-name">${p.name}</span>
        <span class="player-pos">${p.position || 'Player'}</span>
      </div>
      <button class="btn-icon btn-danger" onclick="deletePlayer(${p.id})" title="Delete">✕</button>
    </div>`).join('');
}

async function addPlayer() {
  const name = $('player-name').value.trim();
  const pos  = $('player-position').value.trim();
  if (!name) { toast('Enter player name', 'error'); return; }
  await api('/players', 'POST', { name, position: pos });
  $('player-name').value = '';
  $('player-position').value = '';
  toast(`${name} added!`);
  await loadPlayers();
}

async function deletePlayer(id) {
  if (!confirm('Remove this player?')) return;
  await api(`/players/${id}`, 'DELETE');
  toast('Player removed', 'error');
  await loadPlayers();
}

// ── Attendance ───────────────────────────────────────────────────────────────
async function loadAttendance() {
  if (!players.length) { $('attendance-section').innerHTML = '<p class="empty">Add players first.</p>'; return; }
  const today = new Date().toISOString().split('T')[0];
  $('att-date').value = today;
  await renderAttendanceTable();
}

async function renderAttendanceTable() {
  const date = $('att-date')?.value;
  if (!date) return;
  let records = [];
  try { records = await api(`/attendance/date/${date}`); } catch(e) {}
  const presentIds = new Set(records.filter(r => r.status === 'PRESENT').map(r => r.playerId));
  const html = `
    <div class="att-header">
      <h3>📅 Attendance — ${new Date(date+'T00:00:00').toDateString()}</h3>
      <button class="btn btn-save" onclick="saveAttendance()">💾 Save</button>
    </div>
    <div class="att-grid">
      ${players.map(p => `
        <label class="att-card ${presentIds.has(p.id) ? 'present' : 'absent'}" id="att-${p.id}">
          <input type="checkbox" class="att-check" data-id="${p.id}"
            ${presentIds.has(p.id) ? 'checked' : ''}
            onchange="toggleCard(this)">
          <div class="att-avatar">${p.name.charAt(0).toUpperCase()}</div>
          <span class="att-name">${p.name}</span>
          <span class="att-status">${presentIds.has(p.id) ? '✅ Present' : '❌ Absent'}</span>
        </label>`).join('')}
    </div>`;
  $('attendance-section').innerHTML = html;
}

function toggleCard(cb) {
  const card = document.getElementById(`att-${cb.dataset.id}`);
  if (cb.checked) {
    card.classList.replace('absent','present');
    card.querySelector('.att-status').textContent = '✅ Present';
  } else {
    card.classList.replace('present','absent');
    card.querySelector('.att-status').textContent = '❌ Absent';
  }
}

async function saveAttendance() {
  const date = $('att-date').value;
  const checks = document.querySelectorAll('.att-check');
  const records = Array.from(checks).map(cb => ({
    playerId: parseInt(cb.dataset.id),
    date,
    status: cb.checked ? 'PRESENT' : 'ABSENT'
  }));
  await api('/attendance/bulk', 'POST', records);
  toast('Attendance saved!');
}

// ── Monthly Report ────────────────────────────────────────────────────────────
async function loadReport() {
  $('report-month-label').textContent = `${monthName(currentMonth)} ${currentYear}`;
  let report = [];
  try { report = await api(`/attendance/report?month=${currentMonth}&year=${currentYear}`); } catch(e) {}
  const tbody = $('report-body');
  if (!report.length) { tbody.innerHTML = '<tr><td colspan="5" class="empty">No data for this month.</td></tr>'; return; }
  tbody.innerHTML = report.map(r => {
    const p = getPunishment(r.absentDays);
    return `<tr>
      <td><strong>${r.playerName}</strong></td>
      <td class="text-center">${r.totalDays}</td>
      <td class="text-center text-green">${r.presentDays}</td>
      <td class="text-center text-red">${r.absentDays}</td>
      <td>${p ? `<span class="punishment-badge" style="background:${p.color}">${p.icon} ${p.label}</span>` : '<span class="ok-badge">✅ No Punishment</span>'}</td>
    </tr>`;
  }).join('');
}

function prevMonth() {
  currentMonth--;
  if (currentMonth < 1) { currentMonth = 12; currentYear--; }
  loadReport();
}
function nextMonth() {
  currentMonth++;
  if (currentMonth > 12) { currentMonth = 1; currentYear++; }
  loadReport();
}

// ── Punishment Table ──────────────────────────────────────────────────────────
function renderPunishmentTable() {
  const grid = $('punishment-grid');
  grid.innerHTML = Object.entries(PUNISHMENT_LEVELS).map(([days, p]) => `
    <div class="p-level-card" style="border-left: 4px solid ${p.color}">
      <span class="p-day">${days} day${days > 1 ? 's' : ''}</span>
      <span class="p-icon">${p.icon}</span>
      <span class="p-label">${p.label}</span>
    </div>`).join('');
}

// ── Tabs ───────────────────────────────────────────────────────────────────────
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
  $(`tab-${tab}`).classList.add('active');
  if (tab === 'report') loadReport();
  if (tab === 'punishments') renderPunishmentTable();
}

// ── Init ───────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  await loadPlayers();
  $('att-date')?.addEventListener('change', renderAttendanceTable);
  document.querySelector('[data-tab="players"]').classList.add('active');
  $('tab-players').classList.add('active');
});
