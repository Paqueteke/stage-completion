const byId = (id) => document.getElementById(id);
const storageKey = 'snowboard-preseason-v1';
const progressResetVersion = 2;
const dayMs = 86400000;
const slopeObservations = {
  tiredLegs: 'endurance',
  breath: 'strength',
  turns: 'balance',
  unsure: 'balanced',
  firstTrip: 'balanced'
};
const experienceIds = ['firstTrip', 'basics', 'confident', 'advanced'];
const fitnessLevels = { inactive: 'base', occasional: 'base', regular: 'regular' };
const observationIds = ['tiredLegs', 'breath', 'turns'];
const unsure = byId('unsure');

function planFocus(observations) {
  return observations.length === 1 ? slopeObservations[observations[0]] : 'balanced';
}

function profileObservations(profile) {
  if (Array.isArray(profile?.observations)) {
    const exclusive = ['firstTrip', 'unsure'].find((id) => profile.observations.includes(id));
    return exclusive ? [exclusive] : profile.observations;
  }
  if (profile?.goal === 'endurance') return ['tiredLegs'];
  if (profile?.goal === 'balance') return ['turns'];
  return [];
}
const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function today() {
  const local = new Date();
  return Date.UTC(local.getFullYear(), local.getMonth(), local.getDate()) / dayMs;
}

function dateKey(day) {
  return new Date(day * dayMs).toISOString().slice(0, 10);
}

function showError(message) {
  byId('error').textContent = message;
  byId('error').hidden = !message;
}

let state = { profile: null, completed: [], progressResetVersion };
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored && Array.isArray(stored.completed)) state = stored;
} catch {
  byId('sessionNotice').hidden = false;
}

function save(next) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
    byId('sessionNotice').hidden = true;
  } catch {
    // Some mobile file viewers allow scripts but deny access to local storage.
    byId('sessionNotice').hidden = false;
  }
  state = next;
  showError('');
  return true;
}

const tabs = ['navToday', 'navProgram', 'navExercise', 'navProfile'];
let sessionActive = false;
function show(screen, tab = 'navToday') {
  byId('bottomNav').hidden = !state.profile || screen === 'survey';
  document.body?.classList.toggle('with-tabs', !byId('bottomNav').hidden);
  for (const id of tabs) byId(id).setAttribute('aria-current', id === tab ? 'page' : 'false');
  if (screen !== 'timerPanel') window.scrollTo(0, 0);
  byId('appTitle').hidden = screen === 'timerPanel';
  for (const id of ['survey', 'plan', 'workout', 'timerPanel', 'profile']) byId(id).hidden = id !== screen;
}

function schedule(profile) {
  const days = [];
  for (let day = profile.start; day < profile.end; day += training.restIntervalDays) days.push(day);
  return days;
}

const tripDate = byId('tripDate');

function tripDateError(end, current) {
  if (!Number.isFinite(end)) return 'Выбери месяц или день выезда';
  if (end <= current) return 'Выбери дату выезда позже сегодняшнего дня';
  if (end > current + 366) return 'Выбери дату выезда в пределах ближайших 366 дней';
  return '';
}

const tripMonth = byId('tripMonth');
const monthFormat = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric', timeZone: 'UTC' });

function dateOption(value, label) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  return option;
}

let monthOnly = false;

function monthBounds(key) {
  const [year, month] = key.split('-').map(Number);
  return [Date.UTC(year, month - 1, 1) / dayMs, Date.UTC(year, month, 1) / dayMs];
}

function monthDeadline() {
  const [, next] = monthBounds(tripMonth.value);
  return Math.min(next - 1, today() + 366);
}

function showSelection() {
  const hint = byId('tripHint');
  if (monthOnly) {
    hint.textContent = 'План по ' + shortDate.format(monthDeadline() * dayMs) + ' включительно. День можно уточнить позже.';
  } else {
    hint.textContent = tripDate.value ? countdown(Date.parse(tripDate.value) / dayMs, today(), [], []).split('.')[0] : 'Если день ещё неизвестен, выбери «Только месяц».';
  }
}

function updateTripFields(savedDay = '') {
  byId('exactMode').setAttribute('aria-pressed', String(!monthOnly));
  byId('monthOnly').setAttribute('aria-pressed', String(monthOnly));
  byId('tripFields').className = monthOnly ? 'trip-fields month-only' : 'trip-fields';
  tripDate.hidden = monthOnly;
  tripDate.disabled = monthOnly;
  tripDate.required = !monthOnly;
  const [first, next] = monthBounds(tripMonth.value);
  const current = today();
  tripDate.textContent = '';
  tripDate.append(dateOption('', 'День'));
  for (let day = Math.max(first, current + 1); day < next && day <= current + 366; day++) {
    tripDate.append(dateOption(dateKey(day), String(day - first + 1)));
  }
  tripDate.value = monthOnly ? '' : savedDay;
  showSelection();
}

function populateMonths(profile) {
  const current = today();
  const first = new Date((current + 1) * dayMs);
  const keys = [];
  let timestamp = Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), 1);
  tripMonth.textContent = '';
  while (timestamp <= (current + 366) * dayMs) {
    const date = new Date(timestamp);
    const key = date.toISOString().slice(0, 7);
    keys.push(key);
    tripMonth.append(dateOption(key, monthFormat.format(date)));
    timestamp = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1);
  }
  monthOnly = keys.includes(profile?.tripMonth);
  const saved = !monthOnly && profile && !profile.tripMonth && !tripDateError(profile.end, current) ? dateKey(profile.end) : '';
  tripMonth.value = monthOnly ? profile.tripMonth : saved.slice(0, 7) || keys[0];
  updateTripFields(saved);
}

function setTripMode(approximate) {
  if (monthOnly === approximate) return;
  monthOnly = approximate;
  showError('');
  updateTripFields();
}

tripMonth.onchange = () => { showError(''); updateTripFields(); };
tripDate.onchange = () => { showError(''); showSelection(); };
byId('monthOnly').onclick = () => setTripMode(true);
byId('exactMode').onclick = () => setTripMode(false);

function showSurvey() {
  byId('appTitle').textContent = 'Подготовка к сезону на сноуборде';
  const { profile } = state;
  populateMonths(profile);
  const observations = profileObservations(profile);
  const experience = profile?.experience ?? (observations.includes('firstTrip') ? 'firstTrip' : '');
  byId('home').checked = true;
  const fitness = profile?.fitness ?? (profile?.level === 'regular' ? 'regular' : '');
  for (const id of experienceIds) byId(id).checked = id === experience;
  for (const id of Object.keys(fitnessLevels)) byId(id).checked = id === fitness;
  unsure.setAttribute('aria-pressed', String(observations.includes('unsure')));
  for (const id of observationIds) byId(id).checked = observations.includes(id);
  byId('observations').hidden = experience === 'firstTrip';
  byId('cancel').hidden = !profile;
  show('survey');
}

const shortDate = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', timeZone: 'UTC' });

function showWeeks(profile, dates, current) {
  const weeks = new Map();
  for (let start = profile.start; start < profile.end; start += 7) {
    weeks.set(start, []);
  }
  for (const day of dates) {
    const start = profile.start + Math.floor((day - profile.start) / 7) * 7;
    weeks.get(start).push(day);
  }
  const sections = [];
  for (const [start, sessions] of weeks) {
    const section = document.createElement('details');
    const end = Math.min(start + 6, profile.end - 1);
    section.open = start <= current && current <= end;
    section.className = section.open ? 'week current' : 'week';
    const title = document.createElement('summary');
    const name = document.createElement('strong');
    name.textContent = 'Неделя ' + (sections.length + 1);
    const range = document.createElement('small');
    range.textContent = typeof shortDate.formatRange === 'function'
      ? shortDate.formatRange(start * dayMs, end * dayMs)
      : shortDate.format(start * dayMs) + ' – ' + shortDate.format(end * dayMs);
    if (section.open) {
      title.setAttribute('aria-current', 'date');
      range.textContent = 'Сейчас · ' + range.textContent;
    }
    const total = document.createElement('small');
    total.textContent = sessions.length ? 'Тренировок: ' + sessions.length : 'Отдых';
    const heading = document.createElement('span');
    heading.append(name, range);
    title.append(heading, total);
    const list = document.createElement('ul');
    for (const day of sessions) {
      const row = document.createElement('li');
      let status = 'Запланировано';
      if (state.completed.includes(day)) status = 'Выполнено';
      else if (day === current) status = 'Сегодня';
      else if (day < current) status = 'Пропущено';
      if (state.completed.includes(day)) row.className = 'done';
      const date = document.createElement('span');
      date.textContent = shortDate.format(day * dayMs) + ' · ' + training.minutes + ' мин';
      const label = document.createElement('span');
      label.textContent = status;
      row.append(date, label);
      list.append(row);
    }
    section.append(title);
    if (sessions.length) section.append(list);
    else section.append('До выезда больше нет тренировок.');
    sections.push(section);
  }
  byId('weeks').replaceChildren(...sections);
}

const plurals = new Intl.PluralRules('ru');

function countdown(end, current, dates, completed, approximate = false) {
  const days = end - current;
  if (approximate && days <= 0) return 'Период подготовки завершён.';
  if (days < 0) return 'Дата первого выезда прошла.';
  if (days === 0) return 'Сегодня первый выезд!';
  const remaining = dates.filter(day => day >= current && !completed.includes(day)).length;
  const dayWord = { one: 'день', few: 'дня', many: 'дней' }[plurals.select(days)];
  const form = plurals.select(remaining);
  const workoutWord = { one: 'тренировка', few: 'тренировки', many: 'тренировок' }[form];
  const verb = form === 'one' ? 'Осталась' : 'Осталось';
  const period = approximate
    ? 'План по ' + shortDate.format((end - 1) * dayMs) + ' включительно'
    : `До первого выезда — ${days} ${dayWord}`;
  return `${period}. ${verb} ${remaining} ${workoutWord}.`;
}

function showPlan(view = 'today') {
  const weekly = view === 'program';
  byId('todayPanel').hidden = weekly;
  byId('programPanel').hidden = !weekly;
  byId('viewProgram').hidden = weekly;
  byId('appTitle').textContent = weekly ? 'Твоя программа' : 'Подготовка к сезону';
  const { profile, completed } = state;
  const dates = schedule(profile);
  const numberDone = dates.filter((day) => completed.includes(day)).length;
  const focus = training.focuses[planFocus(profileObservations(profile))];
  const current = today();
  byId('summary').textContent = focus.title + ' · Дома';
  byId('departure').textContent = profile.tripMonth
    ? 'Выезд: ' + monthFormat.format(Date.parse(profile.tripMonth + '-01'))
    : 'Выезд ' + dateFormat.format(profile.end * dayMs);
  byId('progressBar').max = dates.length;
  byId('progressBar').value = numberDone;
  byId('progressLabel').textContent = 'Выполнено ' + numberDone + ' из ' + dates.length;
  byId('countdown').textContent = countdown(profile.end, current, dates, completed, Boolean(profile.tripMonth));
  const planned = dates.includes(current);
  const done = completed.includes(current);
  byId('openWorkout').hidden = !planned || done;
  byId('undoToday').hidden = !planned || !done;
  const upcoming = dates.find((day) => day > current);
  const title = byId('todayText');
  const hint = byId('todayHint');
  if (planned && !done) {
    title.textContent = focus.title;
    hint.textContent = training.minutes + ' мин';
  } else {
    title.textContent = planned ? 'Тренировка выполнена' : 'Сегодня отдых';
    hint.textContent = upcoming === undefined
      ? 'Все занятия по расписанию позади.'
      : 'Следующая тренировка — ' + shortDate.format(upcoming * dayMs) + '.';
  }
  showWeeks(profile, dates, current);
  byId('introToday').hidden = !planned || done || sessionActive;
  byId('navExercise').disabled = !sessionActive && (!planned || done);
  if (sessionActive) {
    byId('openWorkout').hidden = false;
    byId('todayText').textContent = segmentIndex === -1 ? 'Занятие завершено' : 'Тренировка на паузе';
    byId('todayHint').textContent = segmentIndex === -1 ? 'Осталось подтвердить отметку.' : training.exercises[timeline[segmentIndex].id][0];
  }
  byId('openWorkout').textContent = sessionActive ? 'Вернуться к тренировке' : 'Открыть задание';
  show('plan', weekly ? 'navProgram' : 'navToday');
}

let workoutDay;
let remaining;
let deadline;
let ticker;
let stages;
let timeline;
let segmentIndex;
let pausedAt;
let totalSeconds;

function stopTimer() {
  clearInterval(ticker);
  ticker = undefined;
}

function makeExerciseCard(id, prefix = '', duration = '', linkToSource = true) {
  const [name, instruction, source] = training.exercises[id];
  const { head, pose } = training.diagrams[id];
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><rect width="120" height="90" rx="12" fill="#10191d"/><path d="M12 72h96" stroke="#607576"/><circle cx="' + head[0] + '" cy="' + head[1] + '" r="6" fill="#c9fc94"/><path d="' + pose + '" fill="none" stroke="#c9fc94" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const picture = document.createElement('img');
  picture.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
  picture.alt = '';
  const text = document.createElement('div');
  const label = document.createElement(linkToSource ? 'summary' : 'strong');
  label.textContent = prefix + name + duration;
  const hint = document.createElement('small');
  hint.textContent = instruction;
  if (linkToSource) {
    const details = document.createElement('details');
    details.className = 'move-info';
    const guide = document.createElement('a');
    guide.href = training.sources[source];
    guide.target = '_blank';
    guide.rel = 'noopener noreferrer';
    guide.textContent = 'Источник упражнения ↗';
    details.append(label, hint, guide);
    return [picture, details];
  }
  text.append(label, hint);
  return [picture, text];
}

function formatTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

// The overview and the timer use the same intervals, including the last rest.
function workoutStages(focus, levelKey) {
  const level = training.levels[levelKey];
  return ['warmup', ...focus.blocks].map(key => {
    const circuit = training.circuits[key];
    const warmup = key === 'warmup';
    const ids = warmup ? circuit.moves : circuit[levelKey];
    const moves = ids.map((id, index) => {
      const transition = warmup && index === ids.length - 1;
      const rest = warmup ? (transition ? training.transitionSeconds : 0) : level.rest;
      const seconds = warmup ? training.movementSeconds - rest : level.work;
      return { id, seconds, rest, transition };
    });
    return { title: circuit.title, moves };
  });
}

function buildTimeline() {
  const segments = [];
  const preparation = state.preparationSeconds ?? 10;
  if (preparation) segments.push({ id: 'prepare', seconds: preparation, phase: 'Приготовься к разминке' });
  for (const stage of stages) {
    for (const [position, move] of stage.moves.entries()) {
      const phase = stage.title + ' · ' + (position + 1) + ' из ' + stage.moves.length;
      segments.push({ id: move.id, seconds: move.seconds, phase });
      if (move.rest) {
        segments.push({
          id: 'rest', seconds: move.rest, transition: move.transition,
          phase: move.transition ? 'Переход к первому блоку' : phase + ' · отдых'
        });
      }
    }
  }
  totalSeconds = 0;
  for (const segment of segments) {
    totalSeconds += segment.seconds;
    segment.end = totalSeconds;
  }
  return segments;
}

function showStage() {
  const stage = timeline[segmentIndex];
  const next = timeline[segmentIndex + 1];
  byId('phase').textContent = stage.phase;
  byId('activeExercise').replaceChildren(...makeExerciseCard(stage.id, '', '', false));
  const preview = byId('nextExercise');
  const hint = byId('blockHint');
  if (!next) {
    hint.hidden = true;
    preview.replaceChildren('Последний отдых. Затем отметь тренировку.');
    return;
  }
  const afterRest = next.id === 'rest';
  const upcoming = afterRest ? timeline[segmentIndex + 2] : next;
  hint.textContent = afterRest
    ? (next.transition ? 'Переход к первому блоку' : 'Затем отдых') + ' · ' + next.seconds + ' с'
    : '';
  hint.hidden = !afterRest;
  if (upcoming) {
    preview.replaceChildren(...makeExerciseCard(upcoming.id, afterRest && !next.transition ? 'После отдыха: ' : 'Дальше: ', ' · ' + formatTime(upcoming.seconds), false));
  } else {
    preview.replaceChildren('После отдыха отметь тренировку.');
  }
}

function setPaused(paused) {
  const pause = byId('pause');
  pause.className = paused ? 'paused' : '';
  pause.title = paused ? 'Продолжить' : 'Пауза';
  pause.setAttribute('aria-label', pause.title);
}

function paintTimer(elapsedMs) {
  const elapsed = Math.floor(elapsedMs / 1000);
  const index = timeline.findIndex(segment => elapsed < segment.end);
  if (index === -1) {
    stopTimer();
    segmentIndex = -1;
    byId('phase').textContent = 'Тренировка завершена';
    byId('timerValue').textContent = '0:00';
    byId('timerControls').hidden = true;
    byId('stopWorkout').textContent = 'К плану без отметки';
    byId('activeExercise').replaceChildren();
    byId('nextExercise').hidden = true;
    byId('blockHint').hidden = true;
    if (!byId('timerPanel').hidden) byId('complete').focus();
    return;
  }
  if (index !== segmentIndex) {
    segmentIndex = index;
    showStage();
  }
  const stage = timeline[index];
  remaining = stage.end - elapsed;
  byId('timerValue').textContent = formatTime(remaining);
  byId('rewind').disabled = elapsedMs <= 0;
  const preview = byId('nextExercise');
  preview.hidden = false;
  preview.className = remaining <= training.previewSeconds ? 'exercise-card' : 'exercise-card compact';
}

function elapsedTime() {
  return ticker === undefined ? pausedAt : Math.max(0, totalSeconds * 1000 - (deadline - Date.now()));
}

function tick() {
  paintTimer(elapsedTime());
}

function pauseTimer() {
  pausedAt = elapsedTime();
  stopTimer();
  setPaused(true);
  paintTimer(pausedAt);
}

function runTimer() {
  deadline = Date.now() + totalSeconds * 1000 - pausedAt;
  ticker = setInterval(tick, 250);
  setPaused(false);
  paintTimer(pausedAt);
}

function seek(seconds) {
  if (byId('timerPanel').hidden || byId('timerControls').hidden) return;
  const target = Math.max(0, Math.min(totalSeconds * 1000, elapsedTime() + seconds * 1000));
  if (ticker === undefined) pausedAt = target;
  else deadline = Date.now() + totalSeconds * 1000 - target;
  paintTimer(target);
}

function showWorkout() {
  if (sessionActive) {
    show('timerPanel', 'navExercise');
    window.scrollTo(0, 0);
    if (segmentIndex !== -1) byId('pause').focus();
    return;
  }
  byId('appTitle').textContent = 'Тренировка на сегодня';
  const { profile } = state;
  workoutDay = today();
  if (!schedule(profile).includes(workoutDay) || state.completed.includes(workoutDay)) {
    showPlan();
    return;
  }
  stopTimer();
  byId('prepNote').hidden = state.preparationSeconds !== 0;
  selectLevel(profile.level);
  byId('complete').hidden = true;
  byId('markWorkout').hidden = false;
  show('workout', 'navExercise');
}

function selectLevel(key) {
  const focus = training.focuses[planFocus(profileObservations(state.profile))];
  byId('workoutTitle').textContent = focus.title;
  byId('baseLevel').setAttribute('aria-pressed', String(key === 'base'));
  byId('regularLevel').setAttribute('aria-pressed', String(key === 'regular'));
  byId('workoutMeta').textContent = training.minutes + ' мин · Дома';
  stages = workoutStages(focus, key);
  const items = stages.map(({ title, moves }) => {
    const item = document.createElement('details');
    item.className = 'workout-block';
    const summary = document.createElement('summary');
    const label = document.createElement('strong');
    label.textContent = title;
    const duration = document.createElement('small');
    duration.textContent = moves.reduce((total, move) => total + move.seconds + move.rest, 0) / 60 + ' мин';
    summary.append(label, duration);
    item.append(summary);
    for (const move of moves) {
      const row = document.createElement('div');
      row.className = 'exercise-card circuit-move';
      const pauseLabel = move.transition ? ' на переход' : ' отдыха';
      const timing = move.rest ? move.seconds + ' с + ' + move.rest + ' с' + pauseLabel : '1 мин';
      row.append(...makeExerciseCard(move.id, '', ' · ' + timing));
      item.append(row);
    }
    return item;
  });
  byId('exercises').replaceChildren(...items);
}

byId('baseLevel').onclick = () => selectLevel('base');
byId('regularLevel').onclick = () => selectLevel('regular');

function navigate(tab) {
  if (sessionActive && ticker !== undefined && tab !== 'navExercise') pauseTimer();
  if (tab === 'navExercise') {
    if (byId('workout').hidden && byId('timerPanel').hidden) showWorkout();
    return;
  }
  if (tab === 'navProfile') {
    byId('appTitle').textContent = 'Профиль';
    byId('profileInfo').textContent = byId('summary').textContent;
    byId('profileTrip').textContent = byId('departure').textContent;
    byId('prepareToggle').checked = state.preparationSeconds !== 0;
    show('profile', 'navProfile');
    return;
  }
  showPlan(tab === 'navProgram' ? 'program' : 'today');
}

for (const tab of tabs) byId(tab).onclick = () => navigate(tab);
byId('viewProgram').onclick = () => navigate('navProgram');
byId('prepareToggle').onchange = () => {
  const enabled = byId('prepareToggle').checked;
  if (!save({ ...state, preparationSeconds: enabled ? 10 : 0 })) byId('prepareToggle').checked = !enabled;
};
byId('edit').onclick = showSurvey;
byId('cancel').onclick = showPlan;
for (const id of experienceIds) {
  byId(id).onchange = () => {
    byId('observations').hidden = byId('firstTrip').checked;
  };
}
unsure.onclick = () => {
  const selected = unsure.getAttribute('aria-pressed') !== 'true';
  unsure.setAttribute('aria-pressed', String(selected));
  if (selected) {
    for (const id of observationIds) byId(id).checked = false;
  }
};
for (const id of observationIds) {
  byId(id).onchange = () => {
    if (byId(id).checked) unsure.setAttribute('aria-pressed', 'false');
  };
}
byId('surveyForm').onsubmit = (event) => {
  event.preventDefault();
  const experience = experienceIds.find((id) => byId(id).checked);
  const fitness = Object.keys(fitnessLevels).find((id) => byId(id).checked);
  const level = fitnessLevels[fitness];
  const observations = experience === 'firstTrip' ? ['firstTrip']
    : unsure.getAttribute('aria-pressed') === 'true' ? ['unsure']
    : observationIds.filter((id) => byId(id).checked);
  const current = today();
  // The schedule excludes its upper bound. An approximate month includes its last available day.
  const end = monthOnly ? monthDeadline() + 1 : Date.parse(tripDate.value) / dayMs;
  const dateError = tripDateError(monthOnly ? end - 1 : end, current);
  if (dateError) {
    showError(dateError);
    return;
  }
  if (!experience || !level || observations.length === 0) {
    showError('Укажи опыт катания и частоту тренировок. Если уже катаешься, выбери хотя бы один ответ о прошлом сезоне.');
    return;
  }
  if (sessionActive && !confirm('Изменить план и сбросить таймер текущей тренировки?')) return;
  const start = state.profile?.end > current ? state.profile.start : current;
  if (save({ ...state, profile: { experience, fitness, level, location: 'home', observations, start, end, tripMonth: monthOnly ? tripMonth.value : null } })) {
    sessionActive = false;
    showPlan();
  }
};
byId('openWorkout').onclick = showWorkout;
byId('undoToday').onclick = () => {
  const current = today();
  if (byId('plan').hidden || byId('undoToday').hidden) return;
  if (!state.completed.includes(current) || !schedule(state.profile).includes(current)) {
    showPlan();
    return;
  }
  if (!confirm('Снять отметку за сегодня и снова открыть доступ к тренировке?')) return;
  const completed = state.completed.filter(day => day !== current);
  if (save({ ...state, completed })) showPlan();
};
byId('startTimer').onclick = () => {
  if (byId('workout').hidden) return;
  sessionActive = true;
  show('timerPanel', 'navExercise');
  byId('stopWorkout').textContent = 'Остановить и вернуться к плану';
  timeline = buildTimeline();
  segmentIndex = -1;
  pausedAt = 0;
  byId('timerControls').hidden = false;
  byId('complete').hidden = false;
  runTimer();
  byId('pause').focus();
  window.scrollTo(0, 0);
};
byId('rewind').onclick = () => seek(-10);
byId('forward').onclick = () => seek(10);
byId('pause').onclick = () => {
  if (byId('timerPanel').hidden || byId('timerControls').hidden) return;
  if (ticker === undefined) runTimer();
  else pauseTimer();
};

function recordWorkout() {
  if ((byId('workout').hidden && byId('timerPanel').hidden) || state.completed.includes(workoutDay)) return;
  const completed = [...state.completed, workoutDay];
  if (save({ ...state, completed })) {
    stopTimer();
    sessionActive = false;
    showPlan();
  }
}
byId('complete').onclick = () => {
  if (byId('timerPanel').hidden || byId('complete').hidden) return;
  if (segmentIndex !== -1) {
    const running = ticker !== undefined;
    if (running) pauseTimer();
    if (!confirm('Завершить тренировку сейчас и отметить её как выполненную?')) {
      if (running && segmentIndex !== -1) runTimer();
      return;
    }
  }
  recordWorkout();
};
byId('markWorkout').onclick = () => {
  if (!byId('workout').hidden && !byId('markWorkout').hidden && confirm('Отметить сегодняшнюю тренировку как выполненную?')) recordWorkout();
};
byId('stopWorkout').onclick = () => {
  if (byId('timerPanel').hidden) return;
  if (segmentIndex !== -1 && !confirm('Остановить тренировку? При следующем запуске таймер начнётся заново.')) return;
  stopTimer();
  sessionActive = false;
  showPlan();
};
byId('back').onclick = () => {
  stopTimer();
  sessionActive = false;
  showPlan();
};

if (state.progressResetVersion !== progressResetVersion) {
  save({ ...state, completed: [], progressResetVersion });
}
if (state.profile) showPlan();
else showSurvey();
byId('startupNotice').hidden = true;
byId('surveyForm').hidden = false;
