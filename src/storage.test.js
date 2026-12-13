import test from 'node:test';
import assert from 'node:assert/strict';
import { STORAGE_KEY, readIdeas, saveIdeas, pickIdea } from './storage.js';
import { DEMO_LOGIN, DEMO_PASSWORD, MOCK_SESSION_KEY, endMockSession, readMockSession, startMockSession } from './auth.js';
const idea = { id: 'test-1', title: 'Фильм', description: 'Про город', status: 'new', createdAt: '2026-11-10T19:00:00.000Z' };
function memory(raw = null) {
  return { getItem(key) { assert.equal(key, STORAGE_KEY); return raw; }, setItem(key, value) { assert.equal(key, STORAGE_KEY); raw = value; } };
}
test('Пустое хранилище возвращает пустой список', () => assert.deepEqual(readIdeas(memory()), []));
test('Добавление и изменение статуса переживают повторное чтение', () => {
  const storage = memory(); saveIdeas(storage, [idea]); assert.deepEqual(readIdeas(storage), [idea]);
  const archived = { ...idea, status: 'archived' }; saveIdeas(storage, [archived]); assert.deepEqual(readIdeas(storage), [archived]);
});
test('Повреждённые данные не перезаписываются', () => {
  for (const raw of ['{broken', '{}', '[null]', JSON.stringify([{ ...idea, status: 'wrong' }]), JSON.stringify([idea, idea])]) {
    const storage = memory(raw); assert.throws(() => readIdeas(storage)); assert.throws(() => saveIdeas(storage, [idea])); assert.equal(storage.getItem(STORAGE_KEY), raw);
  }
});
test('Ошибка записи не меняет сохранённые данные', () => {
  const storage = memory(JSON.stringify([idea])); storage.setItem = () => { throw new Error('QuotaExceededError'); };
  assert.throws(() => saveIdeas(storage, [])); assert.deepEqual(readIdeas(storage), [idea]);
});
test('Случайный выбор включает архив и не меняет список', () => {
  const ideas = [idea, { ...idea, id: 'test-2', status: 'archived' }];
  const before = JSON.stringify(ideas);
  Object.freeze(ideas); ideas.forEach(Object.freeze);
  assert.equal(pickIdea([]), null); assert.equal(pickIdea([idea]), idea);
  assert.equal(pickIdea(ideas, () => 0), ideas[0]); assert.equal(pickIdea(ideas, () => 0.99), ideas[1]); assert.equal(ideas.length, 2); assert.equal(JSON.stringify(ideas), before);
});

test('Недоступное хранилище не приводит к записи', () => {
  let wrote = false;
  const storage = { getItem() { throw new Error('SecurityError'); }, setItem() { wrote = true; } };
  assert.throws(() => readIdeas(storage));
  assert.throws(() => saveIdeas(storage, [idea]));
  assert.equal(wrote, false);
});

test('Mock-вход сохраняет только несекретное состояние сессии', () => {
  const records = new Map([[STORAGE_KEY, JSON.stringify([idea])]]);
  const storage = {
    getItem(key) { return records.get(key) ?? null; },
    setItem(key, value) { records.set(key, value); },
    removeItem(key) { records.delete(key); },
  };
  assert.equal(readMockSession(storage), false);
  assert.equal(startMockSession(storage, '   ', DEMO_PASSWORD), false);
  assert.equal(startMockSession(storage, DEMO_LOGIN, '   '), false);
  assert.equal(startMockSession(storage, 'wrong', DEMO_PASSWORD), false);
  assert.equal(startMockSession(storage, DEMO_LOGIN, DEMO_PASSWORD), true);
  assert.equal(readMockSession(storage), true);
  assert.deepEqual(JSON.parse(records.get(MOCK_SESSION_KEY)), { authenticated: true, username: DEMO_LOGIN });
  assert.equal(records.get(MOCK_SESSION_KEY).includes(DEMO_PASSWORD), false);
  endMockSession(storage);
  assert.equal(readMockSession(storage), false);
  assert.deepEqual(JSON.parse(records.get(STORAGE_KEY)), [idea]);
});
