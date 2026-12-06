import { curriculum } from './topics.js';
import { lessons } from './lessons.js';
import { items } from './mock-bank.js';
import { units, newPracticeOrders, displayQuestion } from './reinforcement.js';
import { getUnitProgress, saveUnitProgress, unitStorageFailed } from './unit-progress.js';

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
let lessonTopic = null;
let drill = null;
let result = null;
let reviewFilter = 'all';
let dialogIntent = null;

function persist() {
  try { localStorage.setItem(storeKey, JSON.stringify(data)); } catch { /* Keep the current session usable. */ }
}

function button(label, action, value = '', style = 'secondary', disabled = false) {
  return `<button class="button ${style}" data-action="${action}" data-value="${value}" ${disabled ? 'disabled' : ''}>${label}</button>`;
}

function topicStatus(topic) {
  const reinforced = topic.items.filter(question => getUnitProgress(question.id).submitted).length;
  if (reinforced) return `Penguatan ${reinforced}/${topic.items.length} selesai`;
  const status = data.topics[topic.id];
  return status ? `Terbaik ${status.best}/${topic.items.length}` : topic.english;
}

function home() {
  const count = Object.keys(units).length;
  const practiceCount = Object.values(units).reduce((sum, unit) => sum + unit.questions.length, 0);
  return `<section class="hero">
    <div><h1>Drill Grammar<br>TOEFL ITP</h1><p>Kerjakan soal utama, baca materi yang muncul setelahnya, lalu uji pemahaman dengan soal penguatan.</p></div>
    <section class="mini"><h2>Simulasi Level 1</h2><p>40 soal · 25 menit<br>Structure and Written Expression</p>
    ${button(data.mock ? 'Lanjutkan simulasi' : 'Pilih paket simulasi', 'mock-menu', '', 'primary')}</section>
  </section>
  <div class="section-head"><h2>Materi dan drill per topik</h2><p class="muted">${count} soal utama · ${practiceCount} soal penguatan</p></div>
  <section class="topics" aria-label="Daftar topik">
    ${curriculum.map(topic => `<button class="topic" data-action="lesson" data-value="${topic.id}"><span class="number" aria-hidden="true">${topic.id}</span><span><strong>${topic.title}</strong><small>${topicStatus(topic)}</small></span></button>`).join('')}
  </section>`;
}

function lessonView() {
  const { id, title, english, items: questions } = lessonTopic;
  const { goal, sections, example, trap } = lessons[id - 1];
  const [exampleSentence, ...steps] = example;
  const resume = drill?.topic.id === id;
  const started = questions.some(q => getUnitProgress(q.id).selected !== undefined);
  const drillButton = button(resume ? 'Kembali ke drill' : started ? 'Lanjutkan drill' : `Mulai drill · ${questions.length} soal utama`,
    resume ? 'return-drill' : 'drill', id, 'primary');
  return `<section class="lesson">
    <div class="sessionbar">${button('Semua topik', 'home')}</div>
    <header class="lesson-header">
      <div><h1>${escapeText(title)}</h1><p class="lesson-english" lang="en">${escapeText(english)}</p></div>
      <p class="lesson-goal">${explanationText(goal)}</p>
      ${drillButton}
    </header>
    <div class="lesson-grid">
      <article class="lesson-body" aria-label="Materi">
        ${sections.map(([heading, explanation, sample]) => `<section class="lesson-rule">
          <h2>${escapeText(heading)}</h2><p>${explanationText(explanation)}</p>
          <p class="lesson-example" lang="en">${escapeText(sample)}</p>
        </section>`).join('')}
        <section class="worked">
          <h2>Contoh soal dan cara membacanya</h2>
          <p class="sentence" lang="en">${escapeText(exampleSentence)}</p>
          <ol>${steps.map(step => `<li>${explanationText(step)}</li>`).join('')}</ol>
        </section>
        <section class="lesson-trap"><h2>Kesalahan yang sering muncul</h2><p>${explanationText(trap)}</p></section>
        <div class="actions lesson-bottom">${drillButton}</div>
      </article>
      <aside class="lesson-index" aria-label="Daftar materi">
        <h2>Topik lain</h2>
        <ul>${curriculum.map(topic => `<li><button data-action="lesson" data-value="${topic.id}" ${topic.id === id ? 'aria-current="page"' : ''}>
          <span aria-hidden="true">${topic.id}.</span> ${escapeText(topic.title)}</button></li>`).join('')}</ul>
      </aside>
    </div>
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

function explanationText(value) {
  return value.split('*').map((part, index) =>
    index % 2 ? `<i lang="en">${escapeText(part)}</i>` : escapeText(part)
  ).join('');
}

function sentence(question) {
  if (question.type === 'completion') return escapeText(question.prompt);
  return question.sentenceParts.map((part, index) => escapeText(part) + (index < 4
    ? `<span class="segment"><u>${escapeText(question.options[index])}</u><sup>${letters[index]}</sup></span>` : '')).join('');
}

function questionExplanation(question, selected) {
  const explanations = question.rationales.map((reason, index) => {
    const key = index === question.answer;
    const label = key ? 'Kunci' : question.type === 'error' ? 'Bagian ini sudah benar' : 'Pilihan ini keliru';
    return `<li class="${key ? 'key' : ''}">
      <strong>${letters[index]}. <span lang="en">${escapeText(question.options[index])}</span></strong>
      <span class="option-status">${label}${index === selected ? ' · Pilihan Anda' : ''}</span>
      <p>${explanationText(reason)}</p>
    </li>`;
  }).join('');
  return `<div class="explanation">
    ${question.analysis ? `<div><h3>${question.type === 'error' ? 'Letak kesalahan' : 'Petunjuk dalam kalimat'}</h3><p>${explanationText(question.analysis)}</p></div>` : ''}
    <div class="correction"><h3>Kalimat yang benar</h3><p lang="en">${escapeText(question.correction)}</p></div>
    <div><h3>Alasan setiap pilihan</h3><ol class="option-review" role="list">${explanations}</ol></div>
  </div>`;
}

function questionControls(question, selected, action, checked = false) {
  const paired = question.type === 'completion' && question.prompt.split('___').length > 2;
  const directions = paired ? 'Choose the pair that best completes the two blanks, in order.' : question.type === 'completion'
    ? 'Choose the answer that best completes the sentence.'
    : 'Choose the underlined part that must be changed to make the sentence correct.';
  return `<p class="direction" lang="en">${directions}</p>
    <p class="sentence" lang="en">${sentence(question)}</p>
    <div class="choices" role="group" aria-label="Pilihan jawaban">
      ${question.options.map((choice, i) => {
        const state = checked && i === question.answer ? 'correct' : i === selected ? (checked ? 'incorrect' : 'active') : '';
        return `<button data-action="${action}" data-value="${i}" lang="en" aria-pressed="${i === selected}" class="choice ${state}" ${checked ? 'disabled' : ''}><span class="letter">${letters[i]}</span>${escapeText(choice)}</button>`;
      }).join('')}
    </div>`;
}

function reinforcementView(unit, progress) {
  const { questions } = unit;
  const index = progress.index;
  const original = questions[index];
  const question = displayQuestion(original, progress.orders?.[original.id]);
  const selected = progress.practice[original.id];
  const answered = Object.keys(progress.practice).length;
  const score = questions.filter(item => {
    const displayed = displayQuestion(item, progress.orders?.[item.id]);
    return progress.practice[item.id] === displayed.answer;
  }).length;
  return `<section class="unit-practice" aria-labelledby="practice-heading">
    <div class="question-head"><h2 id="practice-heading" tabindex="-1">Soal penguatan</h2><span>${progress.submitted ? `${score}/${questions.length} benar` : `${answered}/${questions.length} dijawab`}</span></div>
    <div class="palette practice-palette">
      ${questions.map((item, i) => `<button data-action="practice-jump" data-value="${i}" class="${Object.hasOwn(progress.practice, item.id) ? 'done' : ''}" ${index === i ? 'aria-current="step"' : ''} aria-label="Penguatan ${i + 1}, ${Object.hasOwn(progress.practice, item.id) ? 'sudah dijawab' : 'belum dijawab'}">${i + 1}</button>`).join('')}
    </div>
    <h3 id="practice-question" tabindex="-1">${index + 1} dari ${questions.length} · <span lang="en">${question.type === 'completion' ? 'Structure' : 'Written Expression'}</span></h3>
    ${questionControls(question, selected, 'practice-choice', progress.submitted)}
    ${progress.submitted ? `<div class="feedback ${selected === question.answer ? '' : 'incorrect'}">
      <h3>${selected === question.answer ? 'Benar' : selected === undefined ? 'Dilewati' : `Jawaban yang tepat · ${letters[question.answer]}`}</h3>
      ${questionExplanation(question, selected)}
    </div>` : ''}
    <div class="actions">
      ${button('Penguatan sebelumnya', 'practice-jump', index - 1, 'secondary', index === 0)}
      ${index + 1 < questions.length ? button('Penguatan berikutnya', 'practice-jump', index + 1) : ''}
      ${!progress.submitted ? button('Kumpulkan penguatan', 'practice-submit', '', 'primary', !answered) : ''}
    </div>
  </section>`;
}

function drillView() {
  const { topic, index } = drill;
  const q = topic.items[index];
  const progress = getUnitProgress(q.id);
  const lesson = units[q.id];
  const checkedCount = topic.items.filter(item => getUnitProgress(item.id).checked).length;
  return `<div class="sessionbar">
    ${button('Ke daftar topik', 'home')}
    <strong>${escapeText(topic.title)}</strong>
    ${button('Reset jawaban soal ini', 'unit-reset', '', 'secondary', progress.selected === undefined)}
  </div>
  <div class="exam">
    <section class="panel">
      <div class="question-head"><h1 id="question-heading" tabindex="-1">Soal ${index + 1} dari ${topic.items.length}</h1><span lang="en">${q.type === 'completion' ? 'Structure' : 'Written Expression'}</span></div>
      ${questionControls(q, progress.selected, 'drill-choice', progress.checked)}
      ${progress.checked ? `<section class="feedback ${progress.selected === q.answer ? '' : 'incorrect'}" tabindex="-1" id="feedback" aria-labelledby="feedback-heading">
        <h2 id="feedback-heading">${progress.selected === q.answer ? 'Benar' : `Jawaban yang tepat · ${letters[q.answer]}`}</h2>
        <div class="unit-material"><h3>${escapeText(lesson.title)}</h3><p>${explanationText(lesson.rule)}</p>
          ${button('Ke soal penguatan', 'go-practice')}
        </div>
        ${questionExplanation(q, progress.selected)}
      </section>
      ${reinforcementView(lesson, progress)}` : button('Periksa jawaban', 'check', '', 'primary', progress.selected === undefined)}
      <div class="actions split">
        ${button('Soal utama sebelumnya', 'jump', index - 1, 'secondary', index === 0)}
        ${index + 1 < topic.items.length ? button('Soal utama berikutnya', 'jump', index + 1) : button('Lihat hasil topik', 'finish', '', 'primary')}
      </div>
    </section>
    <aside class="panel">
      <h2 class="aside-heading">Soal utama</h2>
      <p class="legend">${checkedCount}/${topic.items.length} diperiksa</p>
      <div class="palette">${topic.items.map((item, i) => {
        const state = getUnitProgress(item.id);
        const status = state.submitted ? 'penguatan selesai' : state.checked ? 'sudah diperiksa' : state.selected !== undefined ? 'jawaban tersimpan' : 'belum dijawab';
        return `<button data-action="jump" data-value="${i}" class="${state.checked ? 'done' : ''}" ${index === i ? 'aria-current="step"' : ''} aria-label="Soal utama ${i + 1}, ${status}">${i + 1}</button>`;
      }).join('')}</div>
      ${button('Buka materi topik', 'lesson', topic.id)}
      ${unitStorageFailed() ? '<p class="legend" role="status">Browser tidak dapat menyimpan jawaban. Biarkan halaman terbuka agar jawaban sesi ini tetap ada.</p>' : ''}
    </aside>
  </div>`;
}

function examView() {
  const state = data.mock;
  const questions = forms[state.form];
  const i = state.index;
  const q = questions[i];
  const title = q.type === 'completion' ? 'Structure' : 'Written Expression';
  return `<div class="sessionbar">
    ${button('Ke daftar paket', 'mock-menu')}
    <strong>Simulasi · Paket ${state.form}</strong>
    <span class="timer" role="timer" aria-label="Waktu tersisa"></span>
  </div>
  <div class="exam">
    <section class="panel">
      <div class="question-head"><h1 id="question-heading" tabindex="-1" lang="en">${title}</h1><span>Soal ${i + 1} dari ${questions.length}</span></div>
      ${questionControls(q, state.answers[i], 'choice')}
      <div class="actions split">
        ${button('Sebelumnya', 'jump', i - 1, 'secondary', i === 0)}
        ${i + 1 < questions.length ? button('Berikutnya', 'jump', i + 1) : button('Kumpulkan', 'finish', '', 'primary')}
      </div>
    </section>
    <aside class="panel">
      <h3>Lembar jawaban</h3>
      <p class="legend">${Object.keys(state.answers).length}/${questions.length} dijawab</p>
      <div class="palette">${questions.map((_, j) => {
        const answered = Object.hasOwn(state.answers, j);
        const marked = state.flags.includes(j);
        return `<button data-action="jump" data-value="${j}" class="${answered ? 'done' : ''} ${marked ? 'flagged' : ''}" ${i === j ? 'aria-current="step"' : ''} aria-label="Soal ${j + 1}, ${answered ? 'sudah terisi' : 'belum terisi'}${marked ? ', ditandai' : ''}">${j + 1}</button>`;
      }).join('')}</div>
      <div class="actions">${button(state.flags.includes(i) ? 'Hapus tanda soal' : 'Tandai soal ini','flag')}${button('Kumpulkan', 'finish')}</div>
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
  const practiced = mock ? 0 : questions.filter(({ question }) => getUnitProgress(question.id).submitted).length;
  return `<section class="narrow"><h1>${heading}</h1>
  <p class="result-line"><strong>${score}/${questions.length} benar</strong> · ${incorrect.length - empty} salah · ${empty} kosong</p>
  ${expired ? '<p>Waktu habis. Jawaban yang tersimpan sudah dinilai.</p>' : ''}
  <p class="intro">${summary ? 'Skor latihan mentah' : 'Ringkasan drill'} · Structure ${typeScore('completion')}/${typeTotal('completion')} · Written Expression ${typeScore('error')}/${typeTotal('error')}${mock ? '' : ` · Penguatan selesai ${practiced}/${questions.length} unit`}</p>
  <div class="actions result-controls">
    ${button(mock ? 'Pilih paket' : 'Pilih topik', mock ? 'mock-menu' : 'home')}
    ${!mock ? button('Baca materi topik', 'lesson', drill.topic.id) : ''}
    ${!mock && incorrect.length ? button('Buka soal yang perlu ditinjau', 'jump-review', incorrect[0].index, 'primary') : ''}
    ${!mock ? button('Kembali ke drill', 'return-drill') : ''}
  </div>
  <section class="panel">
    <div class="sessionbar"><h2>Pembahasan</h2>${button(reviewFilter === 'all' ? 'Lihat soal yang salah atau kosong' : 'Tampilkan semua','filter')}</div>
    ${rows.length ? rows.map(({ question: q, index, selected }) => `<details class="review">
      <summary>Soal ${index + 1} · ${selected === q.answer ? 'Benar' : selected === undefined ? 'Kosong' : 'Salah'}</summary>
      <p class="sentence" lang="en">${sentence(q)}</p>
      <p>Jawaban Anda ${selected === undefined ? 'kosong' : letters[selected] + '. ' + escapeText(q.options[selected])}</p>
      <p><strong>Kunci ${letters[q.answer]}.</strong> <span lang="en">${escapeText(q.options[q.answer])}</span></p>
      ${questionExplanation(q, selected)}
    </details>`).join('') : '<p>Semua jawaban benar.</p>'}
  </section></section>`;
}

function render(focusSelector) {
  const markup = {
    home, lesson: lessonView, mock: mockMenu, drill: drillView, exam: examView, result: resultView
  };
  main.innerHTML = markup[view]();
  document.querySelectorAll('nav [data-view]').forEach(element => {
    const active = element.dataset.view === 'mock'
      ? view === 'mock' || view === 'exam' || (view === 'result' && result.mock)
      : view === 'home' || view === 'lesson' || view === 'drill' || (view === 'result' && !result.mock);
    if (active) element.setAttribute('aria-current', 'page');
    else element.removeAttribute('aria-current');
  });
  updateTimer();
  if (focusSelector) main.querySelector(focusSelector)?.focus({ preventScroll: true });
}

function show(next) {
  view = next;
  const url = new URL(location.href);
  if (view === 'drill') {
    url.searchParams.set('topik', drill.topic.id);
    url.searchParams.set('soal', drill.index + 1);
  } else {
    url.searchParams.delete('topik');
    url.searchParams.delete('soal');
  }
  if (url.href !== location.href) history.replaceState(null, '', url);
  render();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function beginDrill(topic, index) {
  const next = topic.items.findIndex(item => !getUnitProgress(item.id).submitted);
  drill = { topic, index: index ?? Math.max(0, next) };
  show('drill');
}

function finish(isMock, expired = false) {
  if (isMock && !data.mock) return;
  const form = data.mock?.form;
  const questions = (isMock ? forms[form] : drill.topic.items).map((question, index) => {
    const unit = isMock ? null : getUnitProgress(question.id);
    return { question, index, selected: isMock ? data.mock.answers[index] : unit.checked ? unit.selected : undefined };
  });
  const score = questions.filter(line => line.selected === line.question.answer).length;
  if (isMock) {
    data.results[form] = { score, answers: data.mock.answers, expired };
    data.mock = null;
  } else if (questions.every(line => line.selected !== undefined)) {
    const old = data.topics[drill.topic.id]?.best ?? 0;
    data.topics[drill.topic.id] = { best: Math.max(old, score) };
  }
  persist();
  result = {
    questions, mock: isMock, expired, summary: isMock,
    heading: isMock ? `Hasil Paket ${form}` : `Hasil Drill ${drill.topic.title}`,
  };
  reviewFilter = 'all';
  show('result');
}

function updateUnit(change, focusSelector, scroll = false) {
  const q = drill.topic.items[drill.index];
  const progress = getUnitProgress(q.id);
  const next = change(progress, units[q.id]);
  if (next === false) return;
  saveUnitProgress(q.id, next);
  render(focusSelector);
  if (scroll) main.querySelector(focusSelector)?.scrollIntoView({ block: 'nearest' });
}

function confirmAction(intent, title, description, label) {
  dialogIntent = intent;
  dialog.returnValue = '';
  dialog.querySelector('#dialog-title').textContent = title;
  dialog.querySelector('#dialog-description').textContent = description;
  dialog.querySelector('[value="submit"]').textContent = label;
  dialog.showModal();
}

function updateTimer() {
  if (!data.mock) return;
  const seconds = Math.max(0, Math.ceil((data.mock.deadline - Date.now()) / 1000));
  if (!seconds) {
    if (view === 'exam') {
      if (dialog.open) dialog.close('cancel');
      finish(true, true);
    } else {
      const { form, answers } = data.mock;
      const score = forms[form].filter((q, index) => answers[index] === q.answer).length;
      data.results[form] = { score, answers, expired: true };
      data.mock = null;
      persist();
      if (view === 'mock' || view === 'home') render();
    }
    return;
  }
  const timer = main.querySelector('.timer');
  if (!timer) return;
  const value = [Math.floor(seconds / 60), seconds % 60].map(piece => String(piece).padStart(2, '0')).join(':');
  if (timer.textContent !== value) timer.textContent = value;
  timer.classList.toggle('soon', seconds <= 120);
}

setInterval(updateTimer, 250);
dialog.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  const intent = dialogIntent;
  dialogIntent = null;
  const choice = event.submitter?.value ?? 'cancel';
  dialog.close(choice);
  if (choice !== 'submit') return;
  if (intent === 'reset' && view === 'drill') {
    updateUnit(() => null, '#question-heading', true);
  } else if (intent === 'practice' && view === 'drill') {
    updateUnit(progress => ({ ...progress, index: 0, submitted: true }), '#practice-heading', true);
  } else if (intent === 'finish') {
    finish(view === 'exam');
  }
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
    case 'lesson':
      lessonTopic = curriculum[Number(value) - 1];
      show('lesson');
      break;
    case 'return-drill': show('drill'); break;
    case 'drill': beginDrill(curriculum[Number(value) - 1]); break;
    case 'jump-review': beginDrill(drill.topic, Number(value)); break;
    case 'drill-choice':
      updateUnit(progress => progress.checked ? false : { ...progress, selected: Number(value) },
        `[data-action="drill-choice"][data-value="${value}"]`);
      break;
    case 'go-practice': {
      const heading = main.querySelector('#practice-heading');
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ block: 'start' });
      break;
    }
    case 'practice-choice':
      updateUnit((progress, unit) => {
        if (!progress.checked || progress.submitted) return false;
        const item = unit.questions[progress.index];
        return { ...progress, practice: { ...progress.practice, [item.id]: Number(value) } };
      }, `[data-action="practice-choice"][data-value="${value}"]`);
      break;
    case 'practice-jump':
      updateUnit((progress, unit) => {
        const index = Number(value);
        if (!progress.checked || !unit.questions[index]) return false;
        return { ...progress, index };
      }, '#practice-question', true);
      break;
    case 'practice-submit': {
      const q = drill.topic.items[drill.index];
      const progress = getUnitProgress(q.id);
      const remaining = units[q.id].questions.length - Object.keys(progress.practice).length;
      if (!progress.checked || progress.submitted) break;
      if (!remaining) {
        updateUnit(state => ({ ...state, index: 0, submitted: true }), '#practice-heading', true);
        break;
      }
      confirmAction('practice', 'Kumpulkan penguatan?', `${remaining} soal masih kosong. Setelah dikumpulkan, pembahasan akan terbuka.`, 'Kumpulkan');
      break;
    }
    case 'unit-reset':
      confirmAction('reset', 'Reset jawaban soal ini?', `Jawaban Soal ${drill.index + 1} dan soal penguatannya akan dihapus.`, 'Reset jawaban');
      break;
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
      state.answers[state.index] = Number(value);
      persist();
      render(`[data-action="choice"][data-value="${value}"]`);
      break;
    case 'check':
      updateUnit((progress, unit) => progress.checked || progress.selected === undefined ? false : {
        ...progress, checked: true, orders: newPracticeOrders(unit),
      }, '#feedback', true);
      break;
    case 'jump':
      state.index = Number(value);
      if (!isMock) {
        show('drill');
        break;
      }
      persist();
      render('#question-heading');
      main.querySelector('#question-heading')?.scrollIntoView({ block: 'nearest' });
      break;
    case 'flag':
      state.flags = state.flags.includes(state.index) ? state.flags.filter(i => i !== state.index) : [...state.flags, state.index];
      persist();
      render('[data-action="flag"]');
      break;
    case 'finish':
      if (!isMock) {
        finish(false);
        break;
      }
      {
        const num = forms[state.form].length - Object.keys(state.answers).length;
        confirmAction('finish', 'Kumpulkan jawaban?', num ? `${num} soal belum dijawab dan akan dinilai kosong.` : 'Semua soal sudah dijawab.', 'Kumpulkan');
      }
      break;
    case 'filter':
      reviewFilter = reviewFilter === 'all' ? 'incorrect' : 'all';
      render('[data-action="filter"]');
      break;
  }
});

const route = new URLSearchParams(location.search);
const savedTopic = curriculum.find(topic => topic.id === Number(route.get('topik')));
const savedIndex = Number(route.get('soal')) - 1;
if (savedTopic?.items[savedIndex]) beginDrill(savedTopic, savedIndex);
else if (data.mock) show('exam');
else render();
