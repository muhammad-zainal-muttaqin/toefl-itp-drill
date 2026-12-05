import { curriculum } from './topics.js';
import { items } from './mock-bank.js';

const forms = Object.fromEntries(['A', 'B', 'C'].map(key => [key, items.filter(item => item.set === key)]));
const letters = 'ABCD';
const storeKey = 'ruang-structure-v1';
const main = document.querySelector('main');
const dialog = document.querySelector('#finish-dialog');
const duration = 25 * 60 * 1000;
let data;
try { data = JSON.parse(localStorage.getItem(storeKey)); } catch { data = null; }
data ??= { topics: {}, mock: null, results: {} };
let view = 'home';
let drill = null;
let result = null;
let reviewFilter = 'all';

function persist() {
  try { localStorage.setItem(storeKey, JSON.stringify(data)); } catch { /* Keep the current session usable. */ }
}

function button(label, action, value = '', style = 'secondary', disabled = false) {
  return `<button class="button ${style}" data-action="${action}" data-value="${value}" ${disabled ? 'disabled' : ''}>${label}</button>`;
}

function topicStatus(topic) {
  const status = data.topics[topic.id];
  return status ? `Terbaik ${status.best}/${topic.items.length}` : topic.english;
}

function home() {
  const completed = Object.keys(data.topics).length;
  const count = curriculum.reduce((sum, topic) => sum + topic.items.length, 0);
  return `<section class="hero">
    <div><h1>Drill Grammar<br>TOEFL ITP</h1><p>Latih 12 topik grammar dengan soal berbahasa Inggris dan pembahasan dalam bahasa Indonesia.</p></div>
    <section class="mini"><h2>Simulasi Level 1</h2><p>40 soal · 25 menit<br>Structure and Written Expression</p>
    ${button(data.mock ? 'Lanjutkan simulasi' : 'Pilih paket simulasi', 'mock-menu', '', 'primary')}</section>
  </section>
  <div class="section-head"><h2>Pilih topik</h2><p class="muted">${completed}/12 selesai · ${count} soal drill</p></div>
  <section class="topics" aria-label="Daftar topik">
    ${curriculum.map(topic => `<button class="topic" data-action="drill" data-value="${topic.id}"><span class="number" aria-hidden="true">${topic.id}</span><span><strong>${topic.title}</strong><small>${topicStatus(topic)}</small></span></button>`).join('')}
  </section>`;
}

function mockMenu() {
  return `<section class="narrow"><h1>Simulasi Level 1</h1>
    <p class="intro">Structure and Written Expression · 40 soal · 25 menit. Lengkapi kalimat pada soal 1–15 dan temukan bagian yang salah pada soal 16–40. Kunci dan pembahasan tersedia setelah tes selesai.</p>
    ${data.mock ? `<section class="panel"><h2>Paket ${data.mock.form} sedang berjalan</h2><p class="intro">Waktu terus berjalan saat Anda berpindah halaman.</p>${button('Lanjutkan tes', 'resume', '', 'primary')}</section>` : ''}
    <div class="mock-list">${Object.keys(forms).map(form => `<section class="panel"><h3>Paket ${form}</h3>
      <p class="muted">${data.results[form] ? `Hasil terakhir ${data.results[form].score}/40` : '40 soal'}</p>
      <div class="actions mock-controls">${button(data.mock?.form === form ? 'Lanjutkan' : 'Mulai', 'start-mock', form, 'primary', Boolean(data.mock && data.mock.form !== form))}
      ${data.results[form]?.answers ? button('Hasil', 'view-result', form) : ''}</div></section>`).join('')}</div>
  </section>`;
}

function escapeText(value) {
  const chars = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, char => chars[char]);
}

function sentence(question) {
  if (question.type === 'completion') return escapeText(question.prompt);
  return question.sentenceParts.map((part, index) => escapeText(part) + (index < 4
    ? `<span class="segment"><u>${escapeText(question.options[index])}</u><sup>${letters[index]}</sup></span>` : '')).join('');
}

const has = (record, key) => Object.hasOwn(record, key);

function sessionView(isMock) {
  const state = isMock ? data.mock : drill;
  const questions = isMock ? forms[state.form] : state.items;
  const i = state.index;
  const q = questions[i];
  const checked = !isMock && has(state.answers, i);
  const selected = isMock || checked ? state.answers[i] : state.drafts[i];
  const title = q.type === 'completion' ? 'Structure' : 'Written Expression';
  const directions = q.type === 'completion'
    ? 'Choose the answer that best completes the sentence.'
    : 'Choose the underlined part that must be changed to make the sentence correct.';
  const feedback = checked ? `<div class="feedback ${selected === q.answer ? '' : 'incorrect'}" tabindex="-1" id="feedback">
    <p><strong>${selected === q.answer ? 'Benar' : `Jawaban yang tepat ${letters[q.answer]}`}</strong></p>
    <p>${escapeText(q.explanation)}</p><p><strong>Kalimat yang benar</strong><br><span lang="en">${escapeText(q.correction)}</span></p>
  </div>` : '';
  return `<div class="sessionbar">
    ${button(isMock ? 'Ke daftar paket' : 'Ke daftar topik', isMock ? 'mock-menu' : 'home')}
    <strong>${isMock ? `Simulasi · Paket ${state.form}` : escapeText(state.topic.title)}</strong>
    ${isMock ? '<span class="timer" role="timer" aria-label="Waktu tersisa"></span>' : ''}
  </div>
  <div class="exam">
    <section class="panel">
      <div class="question-head"><h1 id="question-heading" tabindex="-1" lang="en">${title}</h1><span>Soal ${i + 1} dari ${questions.length}</span></div>
      <p class="direction" lang="en">${directions}</p>
      <p class="sentence" lang="en">${sentence(q)}</p>
      <div class="choices" role="group" aria-label="Pilihan jawaban">
        ${q.options.map((choice, j) => `<button data-action="choice" data-value="${j}" lang="en" aria-pressed="${j === selected}" class="choice ${checked && j === q.answer ? 'correct' : checked && j === selected ? 'incorrect' : j === selected ? 'active' : ''}" ${checked ? 'disabled' : ''}><span class="letter">${letters[j]}</span>${escapeText(choice)}</button>`).join('')}
      </div>
      ${feedback}
      ${!isMock && !checked ? button('Periksa jawaban', 'check', '', 'primary', selected === undefined) : ''}
      <div class="actions split">
        ${button('Sebelumnya', 'jump', i - 1, 'secondary', i === 0)}
        ${i + 1 < questions.length ? button('Berikutnya', 'jump', i + 1) : button(isMock ? 'Kumpulkan' : 'Lihat hasil', 'finish', '', 'primary')}
      </div>
    </section>
    <aside class="panel">
      <h3>Lembar jawaban</h3>
      <p class="legend">${Object.keys(state.answers).length}/${questions.length} ${isMock ? 'dijawab' : 'diperiksa'}</p>
      <div class="palette">${questions.map((_, j) => {
        const answered = has(state.answers, j);
        const marked = isMock && state.flags.includes(j);
        return `<button data-action="jump" data-value="${j}" class="${answered ? 'done' : ''} ${marked ? 'flagged' : ''}" ${i === j ? 'aria-current="step"' : ''} aria-label="Soal ${j + 1}, ${answered ? 'sudah terisi' : 'belum terisi'}${marked ? ', ditandai' : ''}">${j + 1}</button>`;
      }).join('')}</div>
      ${isMock ? `<div class="actions">${button(state.flags.includes(i) ? 'Hapus tanda soal' : 'Tandai soal ini','flag')}${button('Kumpulkan', 'finish')}</div>`
        : `<details class="guide"><summary>Ringkasan aturan</summary><p>${escapeText(state.topic.rule)}</p></details>`}
    </aside>
  </div>`;
}

function resultView() {
  const { questions, summary, heading, mock, expired } = result;
  const incorrect = questions.filter(line => line.selected !== line.question.answer);
  const score = questions.length - incorrect.length;
  const empty = questions.filter(line => line.selected === undefined).length;
  const typeTotal = type => questions.filter(({ question }) => question.type === type).length;
  const typeScore = type => questions.filter(({ question, selected }) => question.type === type && question.answer === selected).length;
  const rows = reviewFilter === 'all' ? questions : incorrect;
  return `<section class="narrow"><h1>${heading}</h1>
  <p class="result-line"><strong>${score}/${questions.length} benar</strong> · ${incorrect.length - empty} salah · ${empty} kosong</p>
  ${expired ? '<p>Waktu habis. Jawaban yang tersimpan sudah dinilai.</p>' : ''}
  <p class="intro">${summary ? 'Skor latihan mentah' : 'Ringkasan drill'} · Structure ${typeScore('completion')}/${typeTotal('completion')} · Written Expression ${typeScore('error')}/${typeTotal('error')}</p>
  <div class="actions result-controls">
    ${button(mock ? 'Pilih paket' : 'Pilih topik', mock ? 'mock-menu' : 'home')}
    ${!mock && incorrect.length ? button('Ulangi soal yang terlewat', 'retry', '', 'primary') : ''}
  </div>
  <section class="panel">
    <div class="sessionbar"><h2>Pembahasan</h2>${button(reviewFilter === 'all' ? 'Tampilkan salah dan kosong' : 'Tampilkan semua','filter')}</div>
    ${rows.length ? rows.map(({ question: q, index, selected }) => `<details class="review">
      <summary>Soal ${index + 1} · ${selected === q.answer ? 'Benar' : selected === undefined ? 'Kosong' : 'Salah'}</summary>
      <p class="sentence" lang="en">${sentence(q)}</p>
      <p>Jawaban Anda ${selected === undefined ? 'kosong' : letters[selected] + '. ' + escapeText(q.options[selected])}</p>
      <p><strong>Kunci ${letters[q.answer]}.</strong> <span lang="en">${escapeText(q.options[q.answer])}</span></p>
      <p>${escapeText(q.type === 'error' && q.rationales ? q.rationales[q.answer] : q.explanation)}</p>
      <p><strong>Kalimat yang benar</strong><br><span lang="en">${escapeText(q.correction)}</span></p>
      ${q.rationales ? `<details class="guide"><summary>Alasan untuk tiap pilihan</summary><ol class="rationales" type="A">${q.rationales.map(reason => `<li>${escapeText(reason)}</li>`).join('')}</ol></details>` : ''}
    </details>`).join('') : '<p>Semua jawaban benar.</p>'}
  </section></section>`;
}

function render(focusSelector) {
  const markup = {
    home, mock: mockMenu, drill: () => sessionView(false), exam: () => sessionView(true), result: resultView
  };
  main.innerHTML = markup[view]();
  document.querySelectorAll('nav [data-view]').forEach(element => {
    const active = element.dataset.view === 'mock'
      ? view === 'mock' || view === 'exam' || (view === 'result' && result.mock)
      : view === 'home' || view === 'drill' || (view === 'result' && !result.mock);
    if (active) element.setAttribute('aria-current', 'page');
    else element.removeAttribute('aria-current');
  });
  updateTimer();
  if (focusSelector) main.querySelector(focusSelector)?.focus({ preventScroll: true });
}

function show(next) {
  view = next;
  render();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function beginDrill(topic, questions = topic.items) {
  drill = { topic, items: questions, answers: {}, drafts: {}, index: 0 };
  show('drill');
}

function finish(isMock, expired = false) {
  const active = isMock ? data.mock : drill;
  if (!active) return;
  const questions = (isMock ? forms[active.form] : active.items).map((question, index) =>
    ({ question, index, selected: active.answers[index] }));
  const score = questions.filter(line => line.selected === line.question.answer).length;
  if (isMock) {
    data.results[active.form] = { score, answers: active.answers, expired };
    data.mock = null;
  } else if (active.items.length === active.topic.items.length) {
    const old = data.topics[active.topic.id]?.best ?? 0;
    data.topics[active.topic.id] = { best: Math.max(old, score) };
  }
  persist();
  result = {
    questions, mock: isMock, expired, summary: isMock,
    heading: isMock ? `Hasil Paket ${active.form}` : `Hasil Drill ${active.topic.title}`,
  };
  reviewFilter = 'all';
  show('result');
}

function updateTimer() {
  if (!data.mock) return;
  const seconds = Math.max(0, Math.ceil((data.mock.deadline - Date.now()) / 1000));
  if (!seconds) {
    if (dialog.open) dialog.close('cancel');
    finish(true, true);
    return;
  }
  const timer = main.querySelector('.timer');
  if (!timer) return;
  const value = [Math.floor(seconds / 60), seconds % 60].map(piece => String(piece).padStart(2, '0')).join(':');
  if (timer.textContent !== value) timer.textContent = value;
  timer.classList.toggle('soon', seconds <= 120);
}

setInterval(updateTimer, 250);
dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'submit') finish(view === 'exam');
});

document.addEventListener('click', event => {
  const target = event.target.closest('button[data-action],button[data-view]');
  if (!target) return;
  if (target.dataset.view) {
    show(target.dataset.view);
    return;
  }
  const { action, value } = target.dataset;
  const isMock = view === 'exam';
  const state = isMock ? data.mock : drill;
  switch (action) {
    case 'home': show('home'); break;
    case 'mock-menu': show('mock'); break;
    case 'drill': beginDrill(curriculum[Number(value) - 1]); break;
    case 'retry': beginDrill(drill.topic, result.questions.filter(line => line.selected !== line.question.answer).map(line => line.question)); break;
    case 'resume': show('exam'); break;
    case 'view-result': {
      const saved = data.results[value];
      result = {
        questions: forms[value].map((question, index) => ({ question, index, selected: saved.answers[index] })),
        mock: true, summary: true, expired: saved.expired, heading: `Hasil Paket ${value}`,
      };
      reviewFilter = 'all';
      show('result');
      break;
    }
    case 'start-mock':
      data.mock ??= { form: value, answers: {}, flags: [], index: 0, deadline: Date.now() + duration };
      persist();
      show('exam');
      break;
    case 'choice':
      (isMock ? state.answers : state.drafts)[state.index] = Number(value);
      if (isMock) persist();
      render(`[data-action="choice"][data-value="${value}"]`);
      break;
    case 'check':
      if (!has(state.drafts, state.index)) break;
      state.answers[state.index] = state.drafts[state.index];
      render('#feedback');
      break;
    case 'jump':
      state.index = Number(value);
      if (isMock) persist();
      render('#question-heading');
      main.querySelector('#question-heading')?.scrollIntoView({ block: 'nearest' });
      break;
    case 'flag':
      state.flags = state.flags.includes(state.index) ? state.flags.filter(i => i !== state.index) : [...state.flags, state.index];
      persist();
      render('[data-action="flag"]');
      break;
    case 'finish': {
      const num = (isMock ? forms[state.form] : state.items).length - Object.keys(state.answers).length;
      if (!isMock && !num) { finish(false); break; }
      dialog.returnValue = '';
      dialog.querySelector('#dialog-description').textContent = num ? `${num} soal belum ${isMock ? 'dijawab' : 'diperiksa'} dan akan dinilai kosong.` : 'Semua soal sudah dijawab.';
      dialog.showModal();
      break;
    }
    case 'filter':
      reviewFilter = reviewFilter === 'all' ? 'incorrect' : 'all';
      render('[data-action="filter"]');
      break;
  }
});

if (data.mock) show('exam');
else render();
