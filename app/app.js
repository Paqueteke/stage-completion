const byId = (id) => document.getElementById(id);
const storageKey = 'snowboard-preseason-v1';
const progressResetVersion = 2;
const dayMs = 86400000;
const slopeObservations = {
  tiredLegs: 'endurance',
  breath: 'endurance',
  turns: 'balance',
  unsure: 'balanced',
  firstTrip: 'balanced'
};
const experienceIds = ['firstTrip', 'basics', 'confident', 'advanced'];
const fitnessLevels = { inactive: 'base', occasional: 'base', regular: 'regular' };
const observationIds = ['tiredLegs', 'breath', 'turns', 'unsure'];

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
  showError('Сохранённые данные недоступны на этом устройстве.');
}

function save(next) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
    state = next;
    showError('');
    return true;
  } catch {
    showError('Не удалось сохранить данные. Разреши браузеру хранить данные для этого приложения.');
    return false;
  }
}

function show(screen) {
  for (const id of ['survey', 'plan', 'workout']) byId(id).hidden = id !== screen;
}

function schedule(profile) {
  const days = [];
  for (let day = profile.start; day < profile.end; day += training.restIntervalDays) days.push(day);
  return days;
}

function showSurvey() {
  const { profile } = state;
  byId('tripDate').min = dateKey(today() + 1);
  byId('tripDate').max = dateKey(today() + 366);
  const observations = profileObservations(profile);
  const experience = profile?.experience ?? (observations.includes('firstTrip') ? 'firstTrip' : '');
  const fitness = profile?.fitness ?? (profile?.level === 'regular' ? 'regular' : '');
  for (const id of experienceIds) byId(id).checked = id === experience;
  for (const id of Object.keys(fitnessLevels)) byId(id).checked = id === fitness;
  for (const id of observationIds) byId(id).checked = observations.includes(id);
  byId('observations').hidden = experience === 'firstTrip';
  byId('tripDate').value = profile ? dateKey(profile.end) : '';
  byId('cancel').hidden = !profile;
  show('survey');
}

const shortDate = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', timeZone: 'UTC' });

function showWeeks(profile, dates, current, focus, level) {
  const weeks = new Map();
  for (const day of dates) {
    const week = Math.floor((day - profile.start) / 7);
    if (!weeks.has(week)) weeks.set(week, []);
    weeks.get(week).push(day);
  }
  const sections = [];
  for (const [week, sessions] of weeks) {
    const section = document.createElement('div');
    section.className = 'week';
    const title = document.createElement('h4');
    const start = profile.start + week * 7;
    const end = Math.min(start + 6, profile.end - 1);
    title.textContent = 'Неделя ' + (week + 1) + ' · ' + shortDate.formatRange(start * dayMs, end * dayMs) + ' · Тренировок: ' + sessions.length;
    const list = document.createElement('ul');
    for (const day of sessions) {
      const row = document.createElement('li');
      let status = 'Запланировано';
      if (state.completed.includes(day)) status = 'Выполнено';
      else if (day === current) status = 'Сегодня';
      else if (day < current) status = 'Пропущено';
      row.textContent = shortDate.format(day * dayMs) + ' — ' + focus.title + ' · ' + level.minutes + ' мин · ' + status;
      list.append(row);
    }
    section.append(title, list);
    sections.push(section);
  }
  byId('weeks').replaceChildren(...sections);
}

function showPlan() {
  const { profile, completed } = state;
  const dates = schedule(profile);
  const numberDone = dates.filter((day) => completed.includes(day)).length;
  const focus = training.focuses[planFocus(profileObservations(profile))];
  const level = training.levels[profile.level];
  const current = today();
  byId('summary').textContent = focus.title + ' · ' + level.title + ' · выезд ' + dateFormat.format(profile.end * dayMs);
  byId('progressBar').max = dates.length;
  byId('progressBar').value = numberDone;
  byId('progressLabel').textContent = 'Выполнено ' + numberDone + ' из ' + dates.length;
  const planned = dates.includes(current);
  const done = completed.includes(current);
  byId('openWorkout').hidden = !planned || done;
  const upcoming = dates.find((day) => day > current);
  if (planned && done) {
    byId('todayText').textContent = 'Тренировка отмечена.';
  } else if (planned) {
    byId('todayText').textContent = focus.title + ' · ' + level.minutes + ' мин';
  } else {
    byId('todayText').textContent = upcoming === undefined
      ? 'До выезда больше нет запланированных тренировок.'
      : 'Сегодня отдых. Следующая тренировка — ' + dateFormat.format(upcoming * dayMs) + '.';
  }
  showWeeks(profile, dates, current, focus, level);
  show('plan');
}

let workoutDay;
let remaining;
let deadline;
let ticker;
let stages;
let stageIndex;
let preparing;

function stopTimer() {
  clearInterval(ticker);
  ticker = undefined;
}

function makeExerciseCard(id, prefix = '', duration = '') {
  const [name, instruction, source] = training.exercises[id];
  const { head, pose } = training.diagrams[id];
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><rect width="120" height="90" rx="12" fill="#10191d"/><path d="M12 72h96" stroke="#607576"/><circle cx="' + head[0] + '" cy="' + head[1] + '" r="6" fill="#c9fc94"/><path d="' + pose + '" fill="none" stroke="#c9fc94" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const picture = document.createElement('img');
  picture.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
  picture.alt = '';
  const text = document.createElement('div');
  const label = document.createElement('a');
  label.href = training.sources[source];
  label.target = '_blank';
  label.rel = 'noopener noreferrer';
  label.textContent = prefix + name + duration;
  const hint = document.createElement('small');
  hint.textContent = instruction;
  text.append(label, hint);
  return [picture, text];
}

function showStage() {
  const stage = stages[stageIndex];
  const next = stages[stageIndex + 1];
  byId('phase').textContent = preparing ? 'Приготовься к разминке' : 'Этап ' + (stageIndex + 1) + ' из ' + stages.length;
  byId('activeExercise').replaceChildren(...makeExerciseCard(stage.id));
  byId('nextExercise').replaceChildren(...(next ? makeExerciseCard(next.id, 'Дальше: ') : []));
  byId('blockHint').hidden = preparing;
  paintTimer();
}

function paintTimer() {
  const minutes = Math.floor(remaining / 60);
  const seconds = String(remaining % 60).padStart(2, '0');
  byId('timerValue').textContent = minutes + ':' + seconds;
  byId('nextExercise').hidden = preparing || stageIndex + 1 >= stages.length || remaining > training.previewSeconds || remaining === 0;
}

function tick() {
  remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  paintTimer();
  if (remaining > 0) return;
  if (!preparing) stageIndex += 1;
  preparing = false;
  const stage = stages[stageIndex];
  if (!stage) {
    stopTimer();
    byId('phase').textContent = 'Тренировка завершена';
    byId('pause').hidden = true;
    byId('complete').hidden = false;
    byId('markWorkout').hidden = true;
    byId('activeExercise').replaceChildren();
    byId('blockHint').hidden = true;
    return;
  }
  remaining = stage.seconds;
  deadline = Date.now() + remaining * 1000;
  showStage();
}

function runTimer() {
  deadline = Date.now() + remaining * 1000;
  ticker = setInterval(tick, 250);
  byId('pause').textContent = 'Пауза';
  paintTimer();
}

function showWorkout() {
  const { profile } = state;
  workoutDay = today();
  if (!schedule(profile).includes(workoutDay) || state.completed.includes(workoutDay)) {
    showPlan();
    return;
  }
  const focus = training.focuses[planFocus(profileObservations(profile))];
  const level = training.levels[profile.level];
  stopTimer();
  const sequence = focus[profile.level];
  const warmupSeconds = 5 * 60;
  const workSeconds = level.minutes * 60 - training.preparationSeconds - warmupSeconds;
  const blockSeconds = Math.floor(workSeconds / (sequence.length - 1));
  stages = sequence.map((id, index) => ({
    id,
    seconds: index === 0 ? warmupSeconds : blockSeconds + (index === sequence.length - 1 ? workSeconds % (sequence.length - 1) : 0)
  }));
  byId('workoutTitle').textContent = focus.title;
  byId('workoutMeta').textContent = level.minutes + ' мин · ' + level.title;
  const items = stages.map(({ id, seconds }) => {
    const item = document.createElement('li');
    const card = document.createElement('div');
    card.className = 'exercise-card';
    const duration = ' · ' + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    card.append(...makeExerciseCard(id, '', duration));
    item.append(card);
    return item;
  });
  byId('exercises').replaceChildren(...items);
  byId('timerPanel').hidden = true;
  byId('startTimer').hidden = false;
  byId('complete').hidden = true;
  byId('markWorkout').hidden = false;
  byId('pause').hidden = false;
  show('workout');
}

byId('edit').onclick = showSurvey;
byId('cancel').onclick = showPlan;
for (const id of experienceIds) {
  byId(id).onchange = () => {
    byId('observations').hidden = byId('firstTrip').checked;
  };
}
for (const id of observationIds) {
  byId(id).onchange = () => {
    if (!byId(id).checked) return;
    if (id === 'unsure') {
      for (const other of observationIds) {
        if (other !== id) byId(other).checked = false;
      }
    } else {
      byId('unsure').checked = false;
    }
  };
}
byId('surveyForm').onsubmit = (event) => {
  event.preventDefault();
  const experience = experienceIds.find((id) => byId(id).checked);
  const fitness = Object.keys(fitnessLevels).find((id) => byId(id).checked);
  const level = fitnessLevels[fitness];
  const observations = experience === 'firstTrip' ? ['firstTrip'] : observationIds.filter((id) => byId(id).checked);
  const end = Date.parse(byId('tripDate').value) / dayMs;
  const current = today();
  if (!experience || !level || observations.length === 0 || !(end > current && end <= current + 366)) {
    showError('Укажи опыт катания, текущие тренировки и дату выезда. Если уже катаешься, выбери хотя бы один ответ о прошлом сезоне.');
    return;
  }
  const start = state.profile?.end > current ? state.profile.start : current;
  if (save({ ...state, profile: { experience, fitness, level, observations, start, end } })) showPlan();
};
byId('openWorkout').onclick = showWorkout;
byId('startTimer').onclick = () => {
  byId('timerPanel').hidden = false;
  byId('startTimer').hidden = true;
  stageIndex = 0;
  preparing = true;
  remaining = training.preparationSeconds;
  showStage();
  runTimer();
};
byId('pause').onclick = () => {
  if (ticker === undefined) {
    runTimer();
  } else {
    tick();
    if (ticker !== undefined) {
      stopTimer();
      byId('pause').textContent = 'Продолжить';
    }
  }
};
function recordWorkout() {
  if (byId('workout').hidden || state.completed.includes(workoutDay)) return;
  const completed = [...state.completed, workoutDay];
  if (save({ ...state, completed })) {
    stopTimer();
    showPlan();
  }
}
byId('complete').onclick = () => { if (!byId('complete').hidden) recordWorkout(); };
byId('markWorkout').onclick = () => {
  if (!byId('workout').hidden && !byId('markWorkout').hidden && confirm('Отметить сегодняшнюю тренировку как выполненную?')) recordWorkout();
};
byId('back').onclick = () => {
  stopTimer();
  showPlan();
};

if (state.progressResetVersion !== progressResetVersion) {
  save({ ...state, completed: [], progressResetVersion });
}
showSurvey();
