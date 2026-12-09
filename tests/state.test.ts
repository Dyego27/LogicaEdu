import type { Profile } from '../mobile/models';
import assert from 'node:assert/strict';
import test from 'node:test';
import { EXAMPLES, MODULES } from '../mobile/course';
import { answer, filterResources, httpUrl, initialState, moduleAvailable, nextModule, readState, recordAccess, streak, toggleId, xpTotal } from '../mobile/state';

const attempt = (profile: Profile, index: number, stamp: number) => {
  for (const [step, question] of MODULES[index].questions.entries()) {
    const result = answer(profile, index, step, question[3], stamp);
    assert.ok(result?.correct);
    profile = result.profile;
  }
  return profile;
};

test('os 13 módulos desbloqueiam em sequência e cada primeira conclusão concede 50 XP', () => {
  let profile = initialState().profiles.teacher;
  assert.equal(moduleAvailable(profile, 0), false);
  profile = { ...profile, axis: true };
  assert.equal(MODULES.length, 13);
  assert.equal(MODULES.flatMap(module => module.questions).length, 39);
  for (const index of MODULES.keys()) {
    assert.equal(nextModule(profile), index);
    assert.equal(moduleAvailable(profile, index), true);
    assert.equal(moduleAvailable(profile, index + 1), false);
    profile = attempt(profile, index, 1760000000000 + index);
    assert.equal(xpTotal(profile), 50 * (index + 1));
  }
  assert.equal(nextModule(profile), -1);
  const replayed = attempt(profile, 0, 1760100000000);
  assert.deepEqual(replayed.completed, profile.completed);
  assert.equal(xpTotal(replayed), 650);
});

test('erro e eventos fora de ordem não avançam o exercício', () => {
  let profile = { ...initialState().profiles.teacher, axis: true };
  const correct = MODULES[0].questions[0][3];
  const retry = answer(profile, 0, 0, (correct + 1) % 3, 1760000000000);
  assert.ok(retry);
  assert.equal(retry.correct, false);
  assert.equal(retry.profile, profile);
  assert.equal(answer(profile, 0, 1, correct, 1760000000000), null);
  const accepted = answer(profile, 0, 0, correct, 1760000000000);
  assert.ok(accepted?.correct);
  profile = accepted.profile;
  assert.equal(profile.attempts[0], 1);
  assert.equal(answer(profile, 0, 0, correct, 1760000000000), null);
});

test('restauração mantém o progresso e as preferências no perfil certo', () => {
  const state = initialState();
  const docente = { ...state.profiles.teacher, axis: true };
  state.profiles.teacher = recordAccess(attempt(docente, 0, 1760000000000), 1, 1760000000100);
  state.role = 'student';
  state.sound = false;
  const restored = readState(JSON.stringify(state));
  assert.equal(xpTotal(restored.profiles.teacher), 50);
  assert.equal(xpTotal(restored.profiles.student), 0);
  assert.equal(restored.profiles.teacher.history[0].i, 1);
  assert.equal(restored.profiles.student.axis, false);
  assert.equal(restored.sound, false);
  assert.throws(() => readState('{"role":"admin"}'));
});

test('sequência considera dias distintos e busca ignora acentos', () => {
  const now = new Date(2026, 11, 9, 12);
  const profile = { ...initialState().profiles.teacher, completed: {
    0: new Date(2026, 11, 8, 7).getTime(), 1: new Date(2026, 11, 8, 18).getTime(),
    2: new Date(2026, 11, 9, 7).getTime(),
  } };
  assert.equal(streak(profile, now), 2);
  assert.equal(filterResources(EXAMPLES, { query: 'sequencias', mode: 'Desplugada' })[0].id, 'demo-sequencias');
  assert.equal(filterResources(EXAMPLES, { query: 'sequencias', axis: '1' }).length, 0);
  assert.deepEqual(toggleId(toggleId([], 'item'), 'item'), []);
});

test('links de publicações aceitam somente HTTP e HTTPS válidos', () => {
  assert.equal(httpUrl('  https://example.org/material  '), 'https://example.org/material');
  assert.equal(httpUrl(''), '');
  assert.equal(httpUrl('file:///dados.txt'), null);
  assert.equal(httpUrl('https://usuario:senha@example.org'), null);
  assert.equal(httpUrl('https://'), null);
});

test('dados inválidos não entram no fluxo de navegação', () => {
  const state = initialState();
  const withInvalidLevel = { ...state.profiles.teacher, level: 99 };
  const withInvalidExercise = { ...state.profiles.teacher, attempts: { 0: 3 } };
  for (const teacher of [withInvalidLevel, withInvalidExercise]) {
    assert.throws(() => readState(JSON.stringify({
      ...state, profiles: { ...state.profiles, teacher },
    })), /Dados locais inválidos/);
  }
  assert.throws(() => readState(JSON.stringify({
    ...state, posts: [{ ...EXAMPLES[0], attachment: { uri: 123 } }],
  })), /Dados locais inválidos/);
  const posts = [{ ...EXAMPLES[0], attachment: { uri: 'file:///materials/atividade.pdf', name: 'atividade.pdf', mime: 'application/pdf' } }];
  assert.deepEqual(readState(JSON.stringify({ ...state, posts })).posts, posts);
});
