const STORAGE_KEY = 'server_address';

export function getServerAddress() {
  return localStorage.getItem(STORAGE_KEY) || '';
}

export function setServerAddress(address) {
  if (!address || !address.trim()) {
    throw new Error('Адрес сервера не может быть пустым');
  }
  localStorage.setItem(STORAGE_KEY, address.trim());
}

export async function fetchItems() {
  const base = getServerAddress();
  if (!base) throw new Error('Адрес сервера не задан');
  const res = await fetch(`${base}/items`);
  if (!res.ok) throw new Error(`Ошибка: ${res.status}`);
  return res.json();
}

export async function createItem(title) {
  const base = getServerAddress();
  if (!base) throw new Error('Адрес сервера не задан');
  const res = await fetch(`${base}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error(`Ошибка: ${res.status}`);
  return res.json();
}
