import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getServerAddress, setServerAddress, fetchItems } from '../src/api.js';

// Мок localStorage для Node-окружения
const store = {};
globalThis.localStorage = {
  getItem: (key) => store[key] ?? null,
  setItem: (key, value) => { store[key] = String(value); },
  removeItem: (key) => { delete store[key]; },
  clear: () => { Object.keys(store).forEach((k) => delete store[k]); },
};

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('server address', () => {
  it('сохраняет адрес в localStorage', () => {
    setServerAddress('http://localhost:8000');
    expect(getServerAddress()).toBe('http://localhost:8000');
  });

  it('выбрасывает ошибку при пустом адресе', () => {
    expect(() => setServerAddress('')).toThrow();
  });
});

describe('fetchItems', () => {
  it('выбрасывает ошибку, если адрес не задан', async () => {
    await expect(fetchItems()).rejects.toThrow('Адрес сервера не задан');
  });

  it('возвращает список', async () => {
    setServerAddress('http://localhost:8000');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([{ id: 1, title: 'Test' }]),
    }));
    const items = await fetchItems();
    expect(items).toEqual([{ id: 1, title: 'Test' }]);
  });
});
