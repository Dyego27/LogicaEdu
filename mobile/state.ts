import type { AnswerResult, AppState, Attachment, Filters, Profile, Resource, Role } from './models';
import { LEVELS, MODULES, XP_PER_MODULE } from './course';

export const STORAGE_KEY = 'logicaedu.native.v1';

function newProfile(role: Role): Profile {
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

export function initialState(): AppState {
  return {
    role: 'teacher',
    started: false,
    sound: true,
    motion: true,
    profiles: { teacher: newProfile('teacher'), student: newProfile('student') },
    posts: [],
  };
}

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function list<T>(value: unknown, check: (item: unknown) => item is T): value is T[] {
  return Array.isArray(value) && value.every(check);
}

function finite(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function string(value: unknown): value is string {
  return typeof value === 'string';
}

function moduleIndex(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < MODULES.length;
}

function levelIndex(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < LEVELS.length;
}

function timestamp(value: unknown): value is number {
  return finite(value) && value > 0 && Number.isFinite(new Date(value).getTime());
}

function historyEntry(value: unknown): value is Profile['history'][number] {
  return object(value) && moduleIndex(value.i) && timestamp(value.at);
}

function isProfile(value: unknown): value is Profile {
  return object(value) && string(value.name) && string(value.school) && levelIndex(value.level) &&
    typeof value.axis === 'boolean' && list(value.history, historyEntry) &&
    list(value.saved, string) && list(value.likes, string) &&
    object(value.completed) && Object.entries(value.completed).every(([i, at]) => moduleIndex(Number(i)) && timestamp(at)) &&
    object(value.attempts) && Object.entries(value.attempts).every(([i, step]) => {
      const index = Number(i);
      return moduleIndex(index) && finite(step) && Number.isInteger(step) && step >= 0 && step < MODULES[index].questions.length;
    });
}

function attachment(value: unknown): value is Attachment {
  return object(value) && string(value.uri) && string(value.name) && string(value.mime);
}

function resource(value: unknown): value is Resource {
  return object(value) && string(value.id) && string(value.title) && string(value.author) && string(value.description) &&
    levelIndex(value.level) && (value.mode === 'Plugada' || value.mode === 'Desplugada') &&
    (value.type === 'Atividade' || value.type === 'Plano de aula' || value.type === 'Vídeo' || value.type === 'Material de apoio') &&
    (value.link === undefined || string(value.link)) &&
    (value.attachment == null || attachment(value.attachment)) &&
    (value.module === undefined || moduleIndex(value.module));
}

export function readState(raw: string | null): AppState {
  if (raw === null) return initialState();
  const value: unknown = JSON.parse(raw);
  if (!object(value) || (value.role !== 'teacher' && value.role !== 'student') ||
      !object(value.profiles) || !isProfile(value.profiles.teacher) || !isProfile(value.profiles.student) ||
      !list(value.posts, resource) || typeof value.started !== 'boolean' ||
      typeof value.sound !== 'boolean' || typeof value.motion !== 'boolean') {
    throw new Error('Dados locais inválidos');
  }
  return {
    role: value.role, started: value.started, sound: value.sound, motion: value.motion,
    profiles: { teacher: value.profiles.teacher, student: value.profiles.student }, posts: value.posts,
  };
}

export function nextModule(profile: Profile) {
  return MODULES.findIndex((_, index) => !profile.completed[index]);
}

export function moduleAvailable(profile: Profile, index: number) {
  return Number.isInteger(index) && Boolean(MODULES[index]) && profile.axis &&
    (Boolean(profile.completed[index]) || nextModule(profile) === index);
}

export function xpTotal(profile: Profile) {
  return Object.keys(profile.completed).length * XP_PER_MODULE;
}

function dayKey(day: Date) {
  return [day.getFullYear(), day.getMonth(), day.getDate()].join('-');
}

export function streak(profile: Profile, now = new Date()) {
  const days = new Set(Object.values(profile.completed).filter(timestamp).map(time => dayKey(new Date(time))));
  const day = new Date(now);
  if (!days.has(dayKey(day))) day.setDate(day.getDate() - 1);
  let count = 0;
  while (days.has(dayKey(day))) {
    count += 1;
    day.setDate(day.getDate() - 1);
  }
  return count;
}

export function recordAccess(profile: Profile, index: number, time: number): Profile {
  if (!moduleAvailable(profile, index)) return profile;
  const history = profile.history.filter(item => item.i !== index);
  return { ...profile, history: [...history, { i: index, at: time }].slice(-30) };
}

export function answer(profile: Profile, index: number, step: number, option: number, time: number): AnswerResult | null {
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

export function toggleId(ids: readonly string[], id: string) {
  return ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id];
}

export function normalize(text: string) {
  return String(text).trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function httpUrl(text: string) {
  if (!text.trim()) return '';
  try {
    const url = new URL(text.trim());
    if ((url.protocol === 'http:' || url.protocol === 'https:') && url.hostname && !url.username && !url.password) {
      return url.href;
    }
  } catch {}
  return null;
}

export function filterResources(resources: readonly Resource[], { query, axis, level, type, mode }: Pick<Filters, "query"> & Partial<Filters>) {
  return resources.filter(item =>
    (!axis || axis === '0') && (!level || Number(level) === item.level) &&
    (!type || type === item.type) && (!mode || mode === item.mode) &&
    normalize(item.title + ' ' + item.description).includes(normalize(query))
  );
}

export function actionTitle(index: number) {
  return '1.' + (index + 1) + ' ' + (MODULES[index].short ?? MODULES[index].title);
}
