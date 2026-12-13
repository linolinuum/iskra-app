export const STORAGE_KEY = 'ideas-app:v1';
export const STATUSES = [
  { value: 'new', label: 'Новая' },
  { value: 'planned', label: 'Хочу реализовать' },
  { value: 'archived', label: 'Архив' },
];

export function validateIdeas(ideas) {
  if (!Array.isArray(ideas)) throw new Error('Ожидался список идей');
  const ids = new Set();
  for (const idea of ideas) {
    if (!idea || typeof idea.id !== 'string' || !idea.id || ids.has(idea.id)
      || typeof idea.title !== 'string' || !idea.title.trim()
      || typeof idea.description !== 'string'
      || !STATUSES.some(({ value }) => value === idea.status)
      || typeof idea.createdAt !== 'string' || !Number.isFinite(Date.parse(idea.createdAt))) {
      throw new Error('Некорректные данные идеи');
    }
    ids.add(idea.id);
  }
  return ideas;
}

export function readIdeas(storage) {
  const raw = storage.getItem(STORAGE_KEY);
  return raw === null ? [] : validateIdeas(JSON.parse(raw));
}

export function saveIdeas(storage, ideas) {
  // Check the existing record before writing so corrupt data is never overwritten.
  readIdeas(storage);
  storage.setItem(STORAGE_KEY, JSON.stringify(validateIdeas(ideas)));
}

export function pickIdea(ideas, random = Math.random) {
  return ideas.length ? ideas[Math.floor(random() * ideas.length)] : null;
}
