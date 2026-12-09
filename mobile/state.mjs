import { MODULES, XP_PER_MODULE } from './course.mjs';

export const STORAGE_KEY = 'logicaedu.native.v1';
const ROLES = ['teacher', 'student'];

function newProfile(role) {
  return {
    name: role === 'teacher' ? 'Ana Souza' : 'Estudante',
    school: role === 'teacher' ? 'Escola Municipal João XXIII' : '',
    level: 1,
    axis: false,
    completed: {},
    attempts: {},
    saved: [],
    likes: [],
    history: [],
  };
}

export function initialState() {
  return {
    role: 'teacher',
    started: false,
    sound: true,
    motion: true,
    profiles: { teacher: newProfile('teacher'), student: newProfile('student') },
    posts: [],
  };
}

export function readState(raw) {
  const initial = initialState();
  if (raw === null) return initial;
  const value = JSON.parse(raw);
  if (!value || !ROLES.includes(value.role) || !value.profiles || !Array.isArray(value.posts)) {
    throw new Error('Dados locais inválidos');
  }
  return {
    ...initial, ...value,
    profiles: Object.fromEntries(ROLES.map(role => [role, { ...initial.profiles[role], ...value.profiles[role] }])),
  };
}

export function nextModule(profile) {
  return MODULES.findIndex((_, index) => !profile.completed[index]);
}

export function moduleAvailable(profile, index) {
  return Number.isInteger(index) && Boolean(MODULES[index]) && profile.axis &&
    (Boolean(profile.completed[index]) || nextModule(profile) === index);
}

export function xpTotal(profile) {
  return Object.keys(profile.completed).length * XP_PER_MODULE;
}

function dayKey(day) {
  return [day.getFullYear(), day.getMonth(), day.getDate()].join('-');
}

export function streak(profile, now = new Date()) {
  const days = new Set(Object.values(profile.completed).map(time => dayKey(new Date(time))));
  const day = new Date(now);
  if (!days.has(dayKey(day))) day.setDate(day.getDate() - 1);
  let count = 0;
  while (days.has(dayKey(day))) {
    count += 1;
    day.setDate(day.getDate() - 1);
  }
  return count;
}

export function recordAccess(profile, index, time) {
  if (!moduleAvailable(profile, index)) return profile;
  const history = profile.history.filter(item => item.i !== index);
  return { ...profile, history: [...history, { i: index, at: time }].slice(-30) };
}

export function answer(profile, index, step, option, time) {
  const question = MODULES[index]?.questions[step];
  if (!moduleAvailable(profile, index) || !question || step !== (profile.attempts[index] ?? 0)) return null;
  if (option !== question[3]) return { profile, correct: false };
  const finished = step === MODULES[index].questions.length - 1;
  if (!finished) {
    return { profile: { ...profile, attempts: { ...profile.attempts, [index]: step + 1 } }, correct: true };
  }
  const fresh = !profile.completed[index];
  const attempts = { ...profile.attempts };
  delete attempts[index];
  return {
    profile: { ...profile, attempts, completed: fresh ? { ...profile.completed, [index]: time } : profile.completed },
    correct: true, finished, fresh,
  };
}

export function toggleId(ids, id) {
  return ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id];
}

export function normalize(text) {
  return String(text).trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function httpUrl(text) {
  if (!text.trim()) return '';
  try {
    const url = new URL(text.trim());
    if ((url.protocol === 'http:' || url.protocol === 'https:') && url.hostname && !url.username && !url.password) {
      return url.href;
    }
  } catch {}
  return null;
}

export function filterResources(resources, { query, axis, level, type, mode }) {
  return resources.filter(item =>
    (!axis || axis === '0') && (!level || Number(level) === item.level) &&
    (!type || type === item.type) && (!mode || mode === item.mode) &&
    normalize(item.title + ' ' + item.description).includes(normalize(query))
  );
}

export function actionTitle(index) {
  return '1.' + (index + 1) + ' ' + (MODULES[index].short ?? MODULES[index].title);
}
