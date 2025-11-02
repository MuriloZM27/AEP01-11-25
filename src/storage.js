const KEY = 'dev-planner-pessoal-v1';

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function uid(prefix='id'){
  return prefix + '_' + Math.random().toString(36).slice(2,9);
}